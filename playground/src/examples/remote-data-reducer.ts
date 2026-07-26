import { RemoteData, notAsked, loading, success, failure } from '../types/remote-data';

// Example types
interface User {
  id: string;
  name: string;
  email: string;
}

interface UsersState {
  data: RemoteData<string, User[]>;
}

// Action types
type UsersAction =
  | { type: 'FETCH_USERS_REQUEST' }
  | { type: 'FETCH_USERS_SUCCESS'; payload: User[] }
  | { type: 'FETCH_USERS_FAILURE'; payload: string }
  | { type: 'RESET_USERS' };

// Initial state
const initialState: UsersState = {
  data: notAsked(),
};

// Reducer
export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return {
        ...state,
        data: loading(),
      };

    case 'FETCH_USERS_SUCCESS':
      return {
        ...state,
        data: success(action.payload),
      };

    case 'FETCH_USERS_FAILURE':
      return {
        ...state,
        data: failure(action.payload),
      };

    case 'RESET_USERS':
      return {
        ...state,
        data: notAsked(),
      };

    default:
      return state;
  }
};

// Action creators
export const fetchUsersRequest = (): UsersAction => ({
  type: 'FETCH_USERS_REQUEST',
});

export const fetchUsersSuccess = (users: User[]): UsersAction => ({
  type: 'FETCH_USERS_SUCCESS',
  payload: users,
});

export const fetchUsersFailure = (error: string): UsersAction => ({
  type: 'FETCH_USERS_FAILURE',
  payload: error,
});

export const resetUsers = (): UsersAction => ({
  type: 'RESET_USERS',
});

// Thunk action creator example
export const fetchUsers = () => {
  return async (dispatch: (action: UsersAction) => void) => {
    dispatch(fetchUsersRequest());

    try {
      const response = await fetch('/api/users');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const users: User[] = await response.json();
      dispatch(fetchUsersSuccess(users));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      dispatch(fetchUsersFailure(errorMessage));
    }
  };
};
