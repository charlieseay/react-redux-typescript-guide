import { AsyncData } from './types';

/**
 * Generic async action creators following Redux conventions
 */

export interface AsyncActionPayload<E, A> {
  readonly type: string;
  readonly payload?: AsyncData<E, A>;
}

export const createAsyncAction = <E, A>(actionType: string) => ({
  request: () => ({
    type: `${actionType}_REQUEST`,
  }),
  success: (payload: A) => ({
    type: `${actionType}_SUCCESS`,
    payload,
  }),
  failure: (error: E) => ({
    type: `${actionType}_FAILURE`,
    payload: error,
  }),
});

/**
 * Example usage for fetching users
 */
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: string;
  message: string;
}

export const fetchUsersActions = createAsyncAction<ApiError, User[]>('FETCH_USERS');
