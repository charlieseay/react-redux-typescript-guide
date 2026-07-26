import * as RD from '../async-data-adt';
import { UserState, initialUserState, UserError, User } from './types';
import { UserAction } from './actions';
import {
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
} from './actions';

export const userReducer = (
  state: UserState = initialUserState,
  action: UserAction
): UserState => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        user: RD.loading<UserError, User>(),
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        user: RD.success<UserError, User>(action.payload),
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        user: RD.failure<UserError, User>(action.payload),
      };
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        users: RD.loading<UserError, User[]>(),
      };
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        users: RD.success<UserError, User[]>(action.payload),
      };
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        users: RD.failure<UserError, User[]>(action.payload),
      };
    default:
      return state;
  }
};
