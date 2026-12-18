import type { AskResult } from '../types/ask';
import { apiClient, type ApiResponse } from './apiClient';

export const ASK_MAX_LENGTH = 300;

export const askService = {
  async ask(question: string) {
    const response = await apiClient.post<ApiResponse<AskResult>>('/ask', { question });
    return response.data.data;
  }
};
