import { RemoteData } from '../async-data-adt';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UserError {
  code: string;
  message: string;
}

export interface UserState {
  byId: Record<string, RemoteData<UserError, User>>;
  allIds: string[];
  currentUser: RemoteData<UserError, User>;
}

export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

export interface FetchUserRequestAction {
  type: typeof FETCH_USER_REQUEST;
  payload: { userId: string };
}

export interface FetchUserSuccessAction {
  type: typeof FETCH_USER_SUCCESS;
  payload: { user: User };
}

export interface FetchUserFailureAction {
  type: typeof FETCH_USER_FAILURE;
  payload: { error: UserError };
}

export type UserAction =
  | FetchUserRequestAction
  | FetchUserSuccessAction
  | FetchUserFailureAction;
