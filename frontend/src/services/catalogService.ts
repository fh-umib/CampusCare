import { apiClient, type ApiResponse } from './apiClient';

// Reading of the shared course tables. Types: backend/src/modules/catalog/catalog.repository.ts
export type Faculty = { id: string; code: string; name: string };
export type Program = { id: string; name: string; level: 'bachelor' | 'master'; studyPlan: string; facultyId: string };
export type ProgramCourse = { id: string; name: string; studySemester: number };

const read = async <T>(path: string, params?: Record<string, string>, signal?: AbortSignal) =>
  (await apiClient.get<ApiResponse<T>>(`/catalog${path}`, { params, signal })).data.data;

export const catalogService = {
  faculties: (signal?: AbortSignal) => read<Faculty[]>('/faculties', undefined, signal),
  programs: (facultyId: string, signal?: AbortSignal) => read<Program[]>('/programs', { facultyId }, signal),
  courses: async (programId: string, signal?: AbortSignal) =>
    (await read<{ courses: ProgramCourse[] }>(`/programs/${programId}/courses`, undefined, signal)).courses
};
