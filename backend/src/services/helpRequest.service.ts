import { helpRequestRepository } from '../repositories/helpRequest.repository.js';
import { notificationService } from './notification.service.js';
import type { HelpRequestCategory, HelpRequestStatus } from '../types/helpRequest.js';
import type { PublicUser } from '../types/user.js';
import { AppError } from '../utils/httpError.js';
import { optionalBoolean, optionalEnum, requireCurrentUser, requireEnum, requireObject, requireString, requireUuid } from '../utils/moduleValidation.js';
import { supportService } from '../modules/support/support.service.js';
import { auditService } from '../modules/security/audit.service.js';
import { isCrisis } from '../modules/safety/crisis.js';
import { supportRepository } from '../modules/support/support.repository.js';
import { presentHelpRequest, type HelpRequestRecord } from './helpRequest.presenter.js';

const helpCategories = [
  'subject',
  'project',
  'github',
  'programming',
  'academic_stress',
  'teamwork',
  'other'
] as const satisfies readonly HelpRequestCategory[];

const helpStatuses = ['open', 'answered', 'closed'] as const satisfies readonly HelpRequestStatus[];

async function authorizedRequest(id:string,user:PublicUser){requireUuid(id);const request=await helpRequestRepository.findById(id);if(!request)throw new AppError(404,'Help request not found');if(user.role==='student'&&request.userId!==user.id)throw new AppError(404,'Help request not found');return request}

export const helpRequestService = {
  list: async (query: Record<string, unknown>, currentUser: PublicUser | undefined) => {
    const user=requireCurrentUser(currentUser);
    const requests=await helpRequestRepository.findAll({
      status: optionalEnum(query.status, helpStatuses, 'status'),
      category: optionalEnum(query.category, helpCategories, 'category')
    });
    const visible=user.role==='student'?requests.filter(request=>request.userId===user.id):requests;
    return visible.map(request=>presentHelpRequest(request as HelpRequestRecord,user));
  },

  getById: async (id: string, currentUser: PublicUser | undefined) => {
    const user=requireCurrentUser(currentUser);
    const helpRequest = await authorizedRequest(id,user);
    return presentHelpRequest(helpRequest as HelpRequestRecord,user);
  },

  create: async (payload: unknown, currentUser: PublicUser | undefined) => {
    const user = requireCurrentUser(currentUser);
    const data = requireObject(payload);

    const created = await helpRequestRepository.create({
      userId: user.id,
      title: requireString(data.title, 'title', 150),
      category: requireEnum(data.category, helpCategories, 'category'),
      description: requireString(data.description, 'description'),
      isAnonymous: optionalBoolean(data.isAnonymous, 'isAnonymous', true)
    });
    await Promise.all([
      notificationService.create({
        role: 'mentor',
        type: 'help_request',
        title: 'New support request',
        message: `${created.title} is waiting in the Silent Help queue.`,
        link: `/silent-help?request=${created.id}`
      }),
      notificationService.create({
        role: 'admin',
        type: 'help_request',
        title: 'New support activity',
        message: `A new ${created.category.replace(/_/g, ' ')} request was added to Silent Help.`,
        link: `/silent-help?request=${created.id}`
      })
    ]);
    await auditService.record({actor:user,action:'support_request_created',entityType:'help_request',entityId:created.id,metadata:{anonymous:created.isAnonymous,category:created.category}});
    // T2: the request is always saved. Only the student who wrote it gets the flag.
    return isCrisis(`${created.title} ${created.description}`)?{...created,showHelpCard:true as const}:created;
  },

  reply: async (id: string, payload: unknown, currentUser: PublicUser | undefined) => {
    const user = requireCurrentUser(currentUser);
    if(user.role==='admin')throw new AppError(403,'Admin accounts cannot participate in private support conversations.');
    const helpRequest = await authorizedRequest(id,user);
    void helpRequest;
    return supportService.sendByHelpRequest(id,{message:requireString(requireObject(payload).message,'message',2000)},user);
  },

  updateStatus: async (id: string, payload: unknown, currentUser?:PublicUser) => {
    const user=requireCurrentUser(currentUser);
    const helpRequest = await authorizedRequest(id,user);
    const status = requireEnum(requireObject(payload).status, helpStatuses, 'status');
    // T1: only the mentor who took this request changes its status.
    const conversation=user.role==='mentor'?await supportRepository.findByHelpRequest(id,{id:user.id,role:user.role,fullName:user.fullName}):null;
    if(!conversation||conversation.mentorUserId!==user.id)throw new AppError(403,'Only the mentor assigned to this request can change its status.',[],'HELP_REQUEST_STATUS_FORBIDDEN');
    // T3: closing the request closes the chat too (one transaction), so both always agree.
    if(status==='closed')await supportRepository.close(conversation.id,user.id);
    const updated = status==='closed' ? await helpRequestRepository.findById(id) : await helpRequestRepository.updateStatus(id, status);

    if (!updated) {
      throw new AppError(404, 'Help request not found');
    }

    if (helpRequest.userId && helpRequest.status !== status) {
      await notificationService.create({
        userId: helpRequest.userId,
        type: 'help_request',
        title: 'Help request status updated',
        message: `“${helpRequest.title}” is now ${status}.`,
        link: `/silent-help?request=${helpRequest.id}`
      });
    }
    await auditService.record({actor:user,action:status==='closed'?'support_request_resolved':'support_request_status_changed',entityType:'help_request',entityId:id,metadata:{status}});
    return presentHelpRequest(updated as HelpRequestRecord,user);
  }
};
