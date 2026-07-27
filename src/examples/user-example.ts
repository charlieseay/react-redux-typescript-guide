import { RemoteData, success, failure, loading, notAsked, fold, map, chain } from '../redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../redux/async-data-reducer';

// Domain types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiError {
  code: string;
  message: string;
}

// Example: Modeling user data
export type UserRemoteData = RemoteData<ApiError, User>;

// Example: Reducer setup
export const userReducer = createAsyncDataReducer<ApiError, User>(notAsked());
export const userActions = createAsyncDataActions<ApiError, User>();

// Example: Using fold for rendering
export const renderUserData = (remoteData: UserRemoteData): string =>
  fold(
    () => 'User data not requested',
    () => 'Loading user...',
    (error) => `Error loading user: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`
  )(remoteData);

// Example: Mapping over user data
export const getUserEmail = (remoteData: UserRemoteData): RemoteData<ApiError, string> =>
  map((user) => user.email)(remoteData);

// Example: Chaining operations
export const validateAndTransformUser = (
  remoteData: UserRemoteData
): RemoteData<ApiError, { id: number; displayName: string }> =>
  chain((user) => {
    if (user.name.length === 0) {
      return failure({ code: 'INVALID_NAME', message: 'User name is empty' });
    }
    return success({
      id: user.id,
      displayName: user.name.toUpperCase(),
    });
  })(remoteData);

// Example: State shape
export interface AppState {
  user: UserRemoteData;
}

// Example: Initial state
export const initialAppState: AppState = {
  user: notAsked(),
};
