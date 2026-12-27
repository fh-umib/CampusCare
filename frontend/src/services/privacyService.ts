import { apiClient, type ApiResponse } from './apiClient';

// Kept in this browser about the person's own account. The theme and text size stay.
const ACCOUNT_KEYS = ['campuscare_my_courses_v1', 'campuscare-skill-check-results', 'campuscare_talk_offer_dismissed'];

export const privacyService = {
  async exportMine() {
    return (await apiClient.get<ApiResponse<Record<string, unknown>>>('/privacy/export')).data.data;
  },

  async deleteAccount(password: string) {
    await apiClient.post('/privacy/delete-account', { password });
    for (const key of ACCOUNT_KEYS) {
      try { localStorage.removeItem(key); } catch { /* Storage is blocked, so nothing was kept. */ }
    }
  }
};
