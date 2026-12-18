/**
 * Announcement shape, as agreed for T4 (Tringa). If T4 changes a field name, change it
 * here and in announcementService; the page reads only these fields.
 */
export type AnnouncementStatus = 'active' | 'changed' | 'cancelled' | 'expired';

export type AnnouncementDetails = {
  /** e.g. "10:00" or "15.01.2027, 10:00" */
  when?: string;
  /** e.g. "S105" */
  room?: string;
};

export type Announcement = {
  id: string;
  title: string;
  course: string;
  body: string;
  status: AnnouncementStatus;
  /** Current time and place. */
  details: AnnouncementDetails;
  /** Only when status is "changed": what it was before. */
  previous?: AnnouncementDetails;
  authorRole: 'mentor' | 'admin';
  publishedAt: string;
  updatedAt?: string;
  validUntil?: string;
};

export type AnnouncementSource = 'server' | 'saved' | 'sample';

export type AnnouncementList = {
  items: Announcement[];
  source: AnnouncementSource;
  /** When the list came from the phone because the internet is down. */
  savedAt?: string;
};
