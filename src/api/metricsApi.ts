import { apiFetch } from './client';

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export const fetchTodos = (): Promise<Todo[]> =>
  apiFetch<Todo[]>('/todos');

export const fetchPosts = (): Promise<Post[]> =>
  apiFetch<Post[]>('/posts');
