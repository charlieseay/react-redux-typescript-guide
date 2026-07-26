import { AsyncData } from './async-data-adt';

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T | E;
}

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = { type: 'NotAsked' }
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'FETCH_REQUEST':
        return { type: 'Loading' };
      case 'FETCH_SUCCESS':
        return {
          type: 'Success',
          data: action.payload as T,
        };
      case 'FETCH_FAILURE':
        return {
          type: 'Failure',
          error: action.payload as E,
        };
      case 'RESET':
        return initialState;
      default:
        return state;
    }
  };
};

export const createAsyncDataActions = <T, E = string>(prefix: string) => ({
  request: () => ({
    type: `${prefix}_FETCH_REQUEST`,
  }),
  success: (payload: T) => ({
    type: `${prefix}_FETCH_SUCCESS`,
    payload,
  }),
  failure: (payload: E) => ({
    type: `${prefix}_FETCH_FAILURE`,
    payload,
  }),
  reset: () => ({
    type: `${prefix}_RESET`,
  }),
});
