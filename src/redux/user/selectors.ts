import { RootState } from '../store';
import { RemoteData } from '../async-data-adt';
import { User, UserError } from './types';

export const selectUserRemoteData = (
  state: RootState
): RemoteData<UserError, User> => state.user.user;

export const selectUsersRemoteData = (
  state: RootState
): RemoteData<UserError, User[]> => state.user.users;

export const selectUser = (state: RootState): User | null => {
  const remoteData = selectUserRemoteData(state);
  return remoteData.type === 'Success' ? remoteData.data : null;
};

export const selectUsers = (state: RootState): User[] => {
  const remoteData = selectUsersRemoteData(state);
  return remoteData.type === 'Success' ? remoteData.data : [];
};

export const selectUserLoading = (state: RootState): boolean => {
  return selectUserRemoteData(state).type === 'Loading';
};

export const selectUsersLoading = (state: RootState): boolean => {
  return selectUsersRemoteData(state).type === 'Loading';
};

export const selectUserError = (state: RootState): UserError | null => {
  const remoteData = selectUserRemoteData(state);
  return remoteData.type === 'Failure' ? remoteData.error : null;
};

export const selectUsersError = (state: RootState): UserError | null => {
  const remoteData = selectUsersRemoteData(state);
  return remoteData.type === 'Failure' ? remoteData.error : null;
};
