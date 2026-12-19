import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { getApiErrorMessage } from '../../services/apiClient';
import { realtimeService } from '../../services/realtime';
import { supportService } from '../../services/supportService';
import type { SupportConversation, SupportMessage } from '../../types/support';
import type { UserRole } from '../../types/roles';
import { sq } from '../../i18n/sq';
import { HelpCard } from '../safety/HelpCard';

/**
 * The one place to reply to a help request (A5). For mentors, "U zgjidh" closes the chat
 * and, through onResolved, the request itself, so there is only one button.
 */
export function SupportChat({ helpRequestId, role, onResolved }: { helpRequestId: string; role: UserRole; onResolved?: () => void }) {
  const [conversation, setConversation] = useState<SupportConversation | null>(null);
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [typing, setTyping] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [showHelpCard, setShowHelpCard] = useState(false);
  const typingTimer = useRef<number | undefined>(undefined);
  const messageList = useRef<HTMLDivElement | null>(null);
  const conversationId = conversation?.id;

  // Load the conversation for this help request and join it.
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadFailed(false);
    setError('');
    supportService
      .list()
      .then((list) => {
        const found = list.find((item) => item.helpRequestId === helpRequestId) ?? null;
        if (!active) return;
        setConversation(found);
        if (!found) return;
        return supportService
          .join(found.id)
          .then(() => supportService.get(found.id))
          .then((data) => {
            if (!active) return;
            setConversation(data.conversation);
            setMessages(data.messages);
            void supportService.read(found.id);
            realtimeService.emit('support:join', { conversationId: found.id });
          });
      })
      .catch((e) => {
        if (active) {
          setError(getApiErrorMessage(e));
          setLoadFailed(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [helpRequestId, retryKey]);

  // Live updates: new messages, typing, status changes.
  useEffect(() => {
    if (!conversationId) return;
    const removeMessage = realtimeService.on<SupportMessage>('support:message:new', (message) => {
      if (message.conversationId !== conversationId) return;
      setMessages((current) => (current.some((item) => item.id === message.id) ? current : [...current, message]));
      void supportService.read(conversationId);
    });
    const removeTyping = realtimeService.on<{ conversationId: string; displayName: string }>('support:typing', (payload) => {
      if (payload.conversationId !== conversationId) return;
      setTyping(`${payload.displayName} po shkruan…`);
      window.clearTimeout(typingTimer.current);
      typingTimer.current = window.setTimeout(() => setTyping(''), 3000);
    });
    const removeStop = realtimeService.on<{ conversationId: string }>('support:typing:stop', (payload) => {
      if (payload.conversationId === conversationId) setTyping('');
    });
    const removeStatus = realtimeService.on<{ conversationId: string; status: 'closed' }>('support:status-changed', (payload) => {
      if (payload.conversationId === conversationId) {
        setConversation((current) => (current ? { ...current, status: payload.status } : current));
      }
    });
    return () => {
      removeMessage();
      removeTyping();
      removeStop();
      removeStatus();
      realtimeService.emit('support:leave', { conversationId });
      window.clearTimeout(typingTimer.current);
    };
  }, [conversationId]);

  // Keep the newest message in view. Only the message box scrolls, never the whole page.
  // The braces matter: an effect may only return a cleanup function. Returning what a
  // browser API returns (scrollIntoView gives a Promise in new Chrome) crashed React
  // with "destroy is not a function" and left a white page.
  useEffect(() => {
    const list = messageList.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!conversation || !text || conversation.status === 'closed') return;
    try {
      setError('');
      setInput('');
      realtimeService.emit('support:typing', { conversationId: conversation.id, active: false });
      const saved = await supportService.send(conversation.id, text, crypto.randomUUID());
      setMessages((current) => (current.some((item) => item.id === saved.id) ? current : [...current, saved]));
      if (role === 'student' && saved.showHelpCard) setShowHelpCard(true);
    } catch (e) {
      setInput(text);
      setError(getApiErrorMessage(e));
    }
  };

  const change = (value: string) => {
    setInput(value);
    if (conversation) {
      realtimeService.emit('support:typing', { conversationId: conversation.id, active: Boolean(value.trim()) });
    }
  };

  const key = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send();
    }
  };

  const resolve = () => {
    if (!conversation) return;
    supportService
      .close(conversation.id)
      .then(() => {
        setConversation({ ...conversation, status: 'closed' });
        onResolved?.();
      })
      .catch((e) => setError(getApiErrorMessage(e)));
  };

  if (loading) {
    return (
      <div className="sh-card sh-card-padding mt-4" aria-busy="true">
        {sq.chat.loading}
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="sh-card sh-card-padding mt-4">
        <strong>Biseda nuk u hap</strong>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
        <button className="sh-secondary-button mt-3" onClick={() => setRetryKey((value) => value + 1)}>
          {sq.common.tryAgain}
        </button>
      </div>
    );
  }

  if (!conversation) {
    return (
      <div className="sh-card sh-card-padding mt-4">
        <strong>Biseda nuk është gati</strong>
        <p className="mt-2 text-sm text-slate-500">Kjo kërkesë ende nuk ka bisedë. Provo përsëri pas pak.</p>
      </div>
    );
  }

  const closed = conversation.status === 'closed';

  return (
    <section className="sh-card sh-card-padding mt-4" aria-label={sq.chat.title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2>{sq.chat.title}</h2>
          <p className="text-xs text-slate-500">
            {conversation.participantLabel} · {conversation.status === 'closed' ? 'e mbyllur' : 'e hapur'}
          </p>
        </div>
        {role === 'mentor' && conversation.status === 'open' ? (
          <button className="sh-secondary-button" onClick={resolve}>
            U zgjidh
          </button>
        ) : null}
      </div>

      {conversation.isAnonymous ? (
        <p className="mt-3 rounded-xl bg-teal-50 p-3 text-xs text-teal-800">
          {role === 'student'
            ? 'Mentori nuk e sheh kush je.'
            : 'Studenti është anonim. Mos e pyet për emrin ose numrin.'}
        </p>
      ) : null}

      <div ref={messageList} className="my-4 max-h-80 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3">
        {messages.length ? (
          messages.map((message) => (
            <article
              key={message.id}
              className={`max-w-[88%] rounded-xl p-3 text-sm ${
                message.sender.role === role ? 'ml-auto bg-[#0b1d35] text-white' : 'bg-white text-slate-700'
              }`}
            >
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs opacity-90">
                <strong>{message.sender.displayName}</strong>
                <time dateTime={message.createdAt}>{new Date(message.createdAt).toLocaleString('sq-AL')}</time>
              </div>
              <p className="whitespace-pre-wrap break-words">{message.message}</p>
            </article>
          ))
        ) : (
          <p className="py-8 text-center text-sm text-slate-500">{sq.chat.empty}</p>
        )}
      </div>

      <p className="h-5 text-xs text-teal-700" aria-live="polite">
        {typing}
      </p>
      {error ? <div className="alert-error my-2">{error}</div> : null}

      <textarea
        aria-label={sq.chat.title}
        className="textarea min-h-20 w-full"
        maxLength={2000}
        value={input}
        disabled={closed}
        onChange={(event) => change(event.target.value)}
        onKeyDown={key}
        placeholder={closed ? sq.chat.closed : role === 'student' ? sq.chat.placeholderStudent : sq.chat.placeholderMentor}
      />
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{input.length}/2000</span>
        <button className="sh-primary-button" disabled={!input.trim() || closed} onClick={() => void send()}>
          {sq.chat.send}
        </button>
      </div>
      {showHelpCard ? (
        <div className="mt-3" role="status">
          <HelpCard emphasized />
        </div>
      ) : null}
    </section>
  );
}
