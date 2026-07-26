import { AsyncData, notAsked } from './types';
import { AsyncDataAction, handleAsyncDataAction } from './actions';

/**
 * Generic reducer for async data
 * Usage: const myDataReducer = createAsyncDataReducer<Error, MyData>();
 */
export const createAsyncDataReducer = <E, A>(
  initialState: AsyncData<E, A> = notAsked()
) => {
  return (state: AsyncData<E, A> = initialState, action: AsyncDataAction<E, A>): AsyncData<E, A> => {
    try {
      return handleAsyncDataAction(action);
    } catch (error) {
      console.error('Error in async data reducer:', error);
      return state;
    }
  };
};

/**
 * Example usage in a Redux store
 */
export interface RootState {
  users: AsyncData<Error, User[]>;
  currentUser: AsyncData<Error, User>;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export const initialRootState: RootState = {
  users: notAsked(),
  currentUser: notAsked(),
};

export const usersReducer = createAsyncDataReducer<Error, User[]>(notAsked());
export const currentUserReducer = createAsyncDataReducer<Error, User>(notAsked());
