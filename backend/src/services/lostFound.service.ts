import { lostFoundRepository } from '../repositories/lostFound.repository.js';
import { notificationService } from './notification.service.js';
import type { LostFoundItemType, LostFoundStatus } from '../types/lostFound.js';
import type { PublicUser } from '../types/user.js';
import { AppError } from '../utils/httpError.js';
import { auditService } from '../modules/security/audit.service.js';
import {
  optionalEnum,
  optionalString,
  requireCurrentUser,
  requireEnum,
  requireObject,
  requireString,
  requireUuid
} from '../utils/moduleValidation.js';

const itemTypes = ['lost', 'found'] as const satisfies readonly LostFoundItemType[];
const itemStatuses = ['open', 'claimed', 'resolved'] as const satisfies readonly LostFoundStatus[];

function optionalDateString(value: unknown) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
    throw new AppError(400, 'item_date must be a valid date string');
  }

  return value;
}

type LostFoundItem = NonNullable<Awaited<ReturnType<typeof lostFoundRepository.findById>>>;

/**
 * T8: the same privacy rule as the other modules. The person who reported an item, and
 * an admin, see who reported it. Everyone else sees the item, but no ID and no name.
 */
export const OTHER_REPORTER = 'Student i CampusCare';
export function presentLostFoundItem(item: LostFoundItem, viewer: PublicUser) {
  const isMine = item.userId === viewer.id;
  if (isMine || viewer.role === 'admin') return { ...item, isMine };
  return { ...item, userId: null, reporterName: OTHER_REPORTER, isMine: false };
}

export const lostFoundService = {
  list: async (query: Record<string, unknown>, currentUser?: PublicUser) => {
    const user = requireCurrentUser(currentUser);
    const items = await lostFoundRepository.findAll({
      itemType: optionalEnum(query.item_type ?? query.itemType, itemTypes, 'item_type'),
      status: optionalEnum(query.status, itemStatuses, 'status')
    });
    return items.map((item) => presentLostFoundItem(item, user));
  },

  view: async (id: string, currentUser?: PublicUser) => {
    const user = requireCurrentUser(currentUser);
    return presentLostFoundItem(await lostFoundService.getById(id), user);
  },

  getById: async (id: string) => {
    requireUuid(id);
    const item = await lostFoundRepository.findById(id);

    if (!item) {
      throw new AppError(404, 'Lost or found item not found');
    }

    return item;
  },

  create: async (payload: unknown, currentUser: PublicUser | undefined) => {
    const user = requireCurrentUser(currentUser);
    const data = requireObject(payload);

    const created = await lostFoundRepository.create({
      userId: user.id,
      title: requireString(data.title, 'title', 120),
      description: requireString(data.description, 'description'),
      location: optionalString(data.location, 'location', 120),
      itemType: requireEnum(data.item_type ?? data.itemType, itemTypes, 'item_type'),
      itemDate: optionalDateString(data.item_date ?? data.itemDate)
    });
    await Promise.all([
      notificationService.create({
        userId: user.id,
        type: 'lost_found',
        title: 'Item report created',
        message: `Your ${created.itemType} item report “${created.title}” is now open.`,
        link: '/lost-found'
      }),
      notificationService.create({
        role: 'admin',
        type: 'lost_found',
        title: 'New Lost & Found report',
        message: `A new ${created.itemType} item report was submitted.`,
        link: '/lost-found'
      })
    ]);
    await auditService.record({ actor: user, action: 'lost_found_created', entityType: 'lost_found_item', entityId: created.id, metadata: { itemType: created.itemType } });
    return presentLostFoundItem(created, user);
  },

  updateStatus: async (id: string, payload: unknown, currentUser: PublicUser | undefined) => {
    const user = requireCurrentUser(currentUser);
    const item = await lostFoundService.getById(id);

    if (user.role !== 'admin' && item.userId !== user.id) {
      throw new AppError(403, 'You do not have permission to perform this action.');
    }

    const status = requireEnum(requireObject(payload).status, itemStatuses, 'status');
    const updated = await lostFoundRepository.updateStatus(id, status);

    if (!updated) {
      throw new AppError(404, 'Lost or found item not found');
    }
    if (item.userId && item.userId !== user.id) {
      await notificationService.create({
        userId: item.userId,
        type: 'lost_found',
        title: 'Item report status updated',
        message: `“${item.title}” is now ${status}.`,
        link: '/lost-found'
      });
    }
    await auditService.record({ actor: user, action: 'lost_found_status_changed', entityType: 'lost_found_item', entityId: id, metadata: { status } });
    return presentLostFoundItem(updated, user);
  }
};
