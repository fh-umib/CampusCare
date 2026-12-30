import { apiClient } from '../services/apiClient';

export type Professor = {
  id: string;
  name: string;
  title: string;
  officeCode: string | null;
  consultationHours: string | null;
  sourceUrl: string | null;
  checkedAt: string | null;
  isSample: boolean;
};

export const PROFESSORS_SOURCE_URL = 'https://umib.net/akademik-stafi/';

export async function fetchProfessors(): Promise<Professor[]> {
  const response = await apiClient.get<{ professors: Professor[] }>('/professors');
  return response.data.professors;
}
