import { apiFetch } from './client';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
  };
  address: {
    city: string;
    street: string;
  };
}

export const fetchUserById = (id: number): Promise<User> =>
  apiFetch<User>(`/users/${id}`);
