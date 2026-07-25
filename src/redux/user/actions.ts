import { UserError, User, FETCH_USER_REQUEST, FETCH_USER_SUCCESS, FETCH_USER_FAILURE, FetchUserRequestAction, FetchUserSuccessAction, FetchUserFailureAction } from './types';

export const fetchUserRequest = (userId: string): FetchUserRequestAction => ({
  type: FETCH_USER_REQUEST,
  payload: { userId },
});

export const fetchUserSuccess = (user: User): FetchUserSuccessAction => ({
  type: FETCH_USER_SUCCESS,
  payload: { user },
});

export const fetchUserFailure = (error: UserError): FetchUserFailureAction => ({
  type: FETCH_USER_FAILURE,
  payload: { error },
});
