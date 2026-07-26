import { RemoteData } from '../async-data-adt';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UserError {
  code: string;
  message: string;
}

export interface UserState {
  user: RemoteData<UserError, User>;
  users: RemoteData<UserError, User[]>;
}

export const initialUserState: UserState = {
  user: { type: 'NotAsked' },
  users: { type: 'NotAsked' },
};
