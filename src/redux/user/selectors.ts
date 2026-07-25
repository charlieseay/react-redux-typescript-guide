import { RootState } from '../store';
import { RemoteData, fold, getOrElse } from '../async-data-adt';
import { User, UserError } from './types';

export const selectCurrentUser = (state: RootState): RemoteData<UserError, User> =>
  state.user.currentUser;

export const selectUserById = (userId: string) => (state: RootState): RemoteData<UserError, User> => {
  return state.user.byId[userId] || { type: 'NotAsked' };
};

export const selectAllUsers = (state: RootState): RemoteData<UserError, User[]> => {
  const userIds = state.user.allIds;
  const allLoaded = userIds.every(
    (id) => state.user.byId[id]?.type === 'Success'
  );

  if (userIds.length === 0) {
    return { type: 'NotAsked' };
  }

  if (!allLoaded) {
    return { type: 'Loading' };
  }

  const users = userIds
    .map((id) => state.user.byId[id])
    .filter((rd) => rd.type === 'Success')
    .map((rd) => (rd as any).data);

  return { type: 'Success', data: users };
};

export const selectCurrentUserName = (state: RootState): string =>
  fold(
    () => 'Unknown',
    () => 'Loading...',
    (error) => `Error: ${error.message}`,
    (user) => user.name
  )(selectCurrentUser(state));
