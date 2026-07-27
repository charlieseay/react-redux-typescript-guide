import { RemoteData, notAsked, loading, failure, success } from '../../types/remote-data';

// Types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  users: RemoteData<string, User[]>;
}

const initialState: UsersState = {
  users: notAsked(),
};

// Action types
export const FETCH_USERS_REQUEST = 'users/FETCH_USERS_REQUEST' as const;
export const FETCH_USERS_SUCCESS = 'users/FETCH_USERS_SUCCESS' as const;
export const FETCH_USERS_FAILURE = 'users/FETCH_USERS_FAILURE' as const;

// Actions
export type UsersAction =
  | { type: typeof FETCH_USERS_REQUEST }
  | { type: typeof FETCH_USERS_SUCCESS; payload: User[] }
  | { type: typeof FETCH_USERS_FAILURE; payload: string };

// Action creators
export const fetchUsersRequest = (): UsersAction => ({
  type: FETCH_USERS_REQUEST,
});

export const fetchUsersSuccess = (users: User[]): UsersAction => ({
  type: FETCH_USERS_SUCCESS,
  payload: users,
});

export const fetchUsersFailure = (error: string): UsersAction => ({
  type: FETCH_USERS_FAILURE,
  payload: error,
});

// Reducer
export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return { ...state, users: loading() };
    case FETCH_USERS_SUCCESS:
      return { ...state, users: success(action.payload) };
    case FETCH_USERS_FAILURE:
      return { ...state, users: failure(action.payload) };
    default:
      return state;
  }
};

// Thunk action
export const fetchUsers = () => async (dispatch: any) => {
  dispatch(fetchUsersRequest());
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    dispatch(fetchUsersSuccess(users));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    dispatch(fetchUsersFailure(errorMessage));
  }
};
