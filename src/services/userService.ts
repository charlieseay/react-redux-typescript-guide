import { AppError, createAppError, isAppError } from '../types/errors';

export interface User {
  id: number;
  name: string;
  email: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.example.com';

export const userService = {
  async getUser(id: number): Promise<User> {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`);

      if (!response.ok) {
        throw createAppError(
          `Failed to fetch user: ${response.statusText}`,
          response.status
        );
      }

      const data = await response.json();
      return data as User;
    } catch (error) {
      if (isAppError(error)) {
        throw error;
      }
      throw createAppError(
        error instanceof Error ? error.message : 'Unknown error occurred',
        500
      );
    }
  },

  async getUsers(): Promise<User[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);

      if (!response.ok) {
        throw createAppError(
          `Failed to fetch users: ${response.statusText}`,
          response.status
        );
      }

      const data = await response.json();
      return data as User[];
    } catch (error) {
      if (isAppError(error)) {
        throw error;
      }
      throw createAppError(
        error instanceof Error ? error.message : 'Unknown error occurred',
        500
      );
    }
  },
};
