import { Reducer } from 'redux';
import { UsersState } from './types';
import { UsersAction } from './actions';
import * as RemoteData from '../../types/remote-data';

const initialState: UsersState = {
  users: RemoteData.notAsked(),
};

export const usersReducer: Reducer<UsersState, UsersAction> = (
  state = initialState,
  action
) => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return {
        ...state,
        users: RemoteData.loading(),
      };
    case 'FETCH_USERS_SUCCESS':
      return {
        ...state,
        users: RemoteData.success(action.payload),
      };
    case 'FETCH_USERS_FAILURE':
      return {
        ...state,
        users: RemoteData.failure(action.payload),
      };
    default:
      return state;
  }
};
