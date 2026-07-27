import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataThunk } from '../redux';

// Example: Multiple users list modeling
interface User {
  id: number;
  name: string;
  email: string;
}

type UsersError = { code: string; message: string };

// State
export interface UsersListState {
  users: AsyncData<User[], UsersError>;
}

export const initialUsersListState: UsersListState = {
  users: AsyncData.notAsked(),
};

// Reducer
export const usersListReducer = createAsyncDataReducer<User[], UsersError>();

// Thunk with error handling
export const fetchUsersList = (page: number = 1, limit: number = 10) =>
  createAsyncDataThunk<User[], UsersError>({
    request: async () => {
      try {
        const response = await fetch(`/api/users?page=${page}&limit=${limit}`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Invalid response format');
        }
        return data;
      } catch (error) {
        throw {
          code: 'FETCH_ERROR',
          message: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    },
    onSuccess: (users) => {
      console.log(`Fetched ${users.length} users`);
    },
    onFailure: (error) => {
      console.error(`Error fetching users: ${error.code} - ${error.message}`);
    },
  });

// Selectors
export const selectUsersList = (state: { usersList: UsersListState }): User[] | null => {
  const usersData = state.usersList.users;
  return usersData.type === 'Success' ? usersData.data : null;
};

export const selectUsersListError = (state: { usersList: UsersListState }): UsersError | null => {
  const usersData = state.usersList.users;
  return usersData.type === 'Failure' ? usersData.error : null;
};

export const selectIsUsersListLoading = (state: { usersList: UsersListState }): boolean =>
  state.usersList.users.type === 'Loading';

export const selectUsersCount = (state: { usersList: UsersListState }): number => {
  const usersData = state.usersList.users;
  return usersData.type === 'Success' ? usersData.data.length : 0;
};
