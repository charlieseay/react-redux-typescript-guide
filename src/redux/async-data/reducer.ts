import { AsyncData } from './types';
import { FetchAction, notAsked, loading, success, failure } from './actions';

/**
 * Generic async data reducer
 * Handles the standard async operation flow:
 * NotAsked -> Loading -> Success/Failure
 */
export const createAsyncDataReducer = <E extends Error, A>(
  initialState: AsyncData<E, A> = { type: 'NotAsked' }
) => (
  state: AsyncData<E, A> = initialState,
  action: FetchAction<A>
): AsyncData<E, A> => {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return loading<E, A>();
    case 'FETCH_SUCCESS':
      return success<E, A>(action.payload);
    case 'FETCH_FAILURE':
      return failure<E, A>(action.payload as E);
    default:
      return state;
  }
};

/**
 * Example reducer for a specific domain
 */
export interface User {
  id: string;
  name: string;
  email: string;
}

export type UserAsyncData = AsyncData<Error, User>;

export const userReducer = createAsyncDataReducer<Error, User>({
  type: 'NotAsked',
});
