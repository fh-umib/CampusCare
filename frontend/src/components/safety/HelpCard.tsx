import { useId } from 'react';

/**
 * "Të duhet ndihmë tani?" One quiet card: no red, no alarm, no pop-up.
 * Text from Anila/TEKSTET-SHQIP.md §5.
 *
 * RULE: a contact goes in CONFIRMED_CONTACTS only after someone has phoned it and UMIB
 * has confirmed it in writing. Until then the card shows no numbers at all.
 */

type Contact = { label: string; value: string; tel?: string; hours?: string };

const CONFIRMED_CONTACTS: Contact[] = [];

export function HelpCard({ emphasized = false }: { emphasized?: boolean }) {
  // More than one card can be on a page (Ndihma shows one after sending and one at the end).
  const titleId = useId();
  return (
    <aside
      lang="sq"
      aria-labelledby={titleId}
      className={`rounded-2xl border p-4 text-[var(--cc-text)] ${
        emphasized
          ? 'border-[var(--cc-accent)] bg-[var(--cc-surface)] shadow-sm'
          : 'border-[var(--cc-border)] bg-[var(--cc-surface-soft)]'
      }`}
    >
      <h2 id={titleId} className={emphasized ? 'text-lg font-bold' : 'text-base font-bold'}>
        Të duhet ndihmë tani?
      </h2>
      <p className="mt-1 text-sm text-[var(--cc-muted)]">
        CampusCare nuk është shërbim emergjence dhe askush nuk e shikon gjatë gjithë kohës.
      </p>
      {CONFIRMED_CONTACTS.length ? (
        <ul className="mt-3 space-y-2">
          {CONFIRMED_CONTACTS.map((contact) => (
            <li key={contact.label}>
              <span className="font-semibold">{contact.label}: </span>
              {contact.tel ? (
                <a className="font-bold text-[var(--cc-accent)] underline" href={`tel:${contact.tel}`}>
                  {contact.value}
                </a>
              ) : (
                contact.value
              )}
              {contact.hours ? <span className="text-[var(--cc-muted)]"> · {contact.hours}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm">
          Nëse je në rrezik tani, mos prit: fol menjëherë me dikë pranë teje ose kërko shërbimin e emergjencës.
        </p>
      )}
    </aside>
  );
}
