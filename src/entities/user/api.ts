import { HttpClient } from '../../shared/api';
import { API_BASE_URL, ENDPOINTS } from '../../shared/constants/endpoints';
import type { User } from './types';

export const http = new HttpClient({ baseUrl: API_BASE_URL });

export interface FetchUsersParams {
  page?: number;
  limit?: number;
}

export async function fetchUsers(params: FetchUsersParams = {}): Promise<User[]> {
  const search = new URLSearchParams();
  if (params.page) search.set('page', String(params.page));
  if (params.limit) search.set('limit', String(params.limit));
  const qs = search.toString();
  return http.get<User[]>(`${ENDPOINTS.USERS}${qs ? `?${qs}` : ''}`);
}

export async function fetchUserById(id: string): Promise<User> {
  return http.get<User>(ENDPOINTS.USER_BY_ID(id));
}

export async function createUser(payload: Omit<User, 'id'>): Promise<User> {
  return http.post<User, Omit<User, 'id'>>(ENDPOINTS.USERS, payload);
}

export async function updateUser(id: string, payload: Partial<Omit<User, 'id'>>): Promise<User> {
  return http.put<User, Partial<Omit<User, 'id'>>>(ENDPOINTS.USER_BY_ID(id), payload);
}

export async function deleteUser(id: string): Promise<{ id: string } | User> {
  return http.delete(ENDPOINTS.USER_BY_ID(id));
}


