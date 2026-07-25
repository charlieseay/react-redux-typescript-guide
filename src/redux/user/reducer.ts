import { Reducer } from 'redux';
import {
  UserState,
  UserAction,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
} from './types';
import {
  notAsked,
  loading,
  failure,
  success,
} from '../async-data-adt';

const initialState: UserState = {
  byId: {},
  allIds: [],
  currentUser: notAsked(),
};

export const userReducer: Reducer<UserState, UserAction> = (
  state = initialState,
  action
): UserState => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        currentUser: loading(),
      };

    case FETCH_USER_SUCCESS: {
      const { user } = action.payload;
      const isNewUser = !state.byId[user.id];

      return {
        ...state,
        byId: {
          ...state.byId,
          [user.id]: success(user),
        },
        allIds: isNewUser ? [...state.allIds, user.id] : state.allIds,
        currentUser: success(user),
      };
    }

    case FETCH_USER_FAILURE: {
      const { error } = action.payload;
      return {
        ...state,
        currentUser: failure(error),
      };
    }

    default:
      return state;
  }
};
