import { User, UserError } from './types';

export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE';

export interface FetchUserRequestAction {
  type: typeof FETCH_USER_REQUEST;
  payload: string;
}

export interface FetchUserSuccessAction {
  type: typeof FETCH_USER_SUCCESS;
  payload: User;
}

export interface FetchUserFailureAction {
  type: typeof FETCH_USER_FAILURE;
  payload: UserError;
}

export interface FetchUsersRequestAction {
  type: typeof FETCH_USERS_REQUEST;
}

export interface FetchUsersSuccessAction {
  type: typeof FETCH_USERS_SUCCESS;
  payload: User[];
}

export interface FetchUsersFailureAction {
  type: typeof FETCH_USERS_FAILURE;
  payload: UserError;
}

export type UserAction =
  | FetchUserRequestAction
  | FetchUserSuccessAction
  | FetchUserFailureAction
  | FetchUsersRequestAction
  | FetchUsersSuccessAction
  | FetchUsersFailureAction;

export const fetchUserRequest = (userId: string): FetchUserRequestAction => ({
  type: FETCH_USER_REQUEST,
  payload: userId,
});

export const fetchUserSuccess = (user: User): FetchUserSuccessAction => ({
  type: FETCH_USER_SUCCESS,
  payload: user,
});

export const fetchUserFailure = (error: UserError): FetchUserFailureAction => ({
  type: FETCH_USER_FAILURE,
  payload: error,
});

export const fetchUsersRequest = (): FetchUsersRequestAction => ({
  type: FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]): FetchUsersSuccessAction => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: UserError): FetchUsersFailureAction => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});
