import { AsyncData, AsyncDataAction, createAsyncDataReducer, createAsyncDataThunk } from '../redux';

// Example: User data modeling
interface User {
  id: number;
  name: string;
  email: string;
}

type UserError = string;

// State
export interface UserState {
  user: AsyncData<User, UserError>;
}

export const initialUserState: UserState = {
  user: AsyncData.notAsked(),
};

// Reducer
export type UserAction = AsyncDataAction<User, UserError> & { type: string };

export const userReducer = createAsyncDataReducer<User, UserError>();

// Thunk
export const fetchUser = (userId: number) =>
  createAsyncDataThunk<User, UserError>({
    request: async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      return response.json();
    },
    onSuccess: (user) => {
      console.log('User fetched successfully:', user);
    },
    onFailure: (error) => {
      console.error('Failed to fetch user:', error);
    },
  });

// Selectors
export const selectUserData = (state: { user: UserState }) => state.user.user;

export const selectUser = (state: { user: UserState }): User | null => {
  const userData = state.user.user;
  return userData.type === 'Success' ? userData.data : null;
};

export const selectUserError = (state: { user: UserState }): UserError | null => {
  const userData = state.user.user;
  return userData.type === 'Failure' ? userData.error : null;
};

export const selectIsUserLoading = (state: { user: UserState }): boolean =>
  state.user.user.type === 'Loading';
