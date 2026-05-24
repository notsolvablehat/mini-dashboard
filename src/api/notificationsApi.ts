import { apiFetch } from './client';

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

// We use comments as notification items — a realistic stand-in
// for a real notification feed endpoint.
export const fetchNotifications = (): Promise<Comment[]> =>
  apiFetch<Comment[]>('/comments?_limit=20');
