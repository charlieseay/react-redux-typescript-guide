import { AsyncData } from './async-data-adt';

// Action types for async operations
export interface AsyncDataAction<T, E = string> {
  type: 'ASYNC_DATA_REQUEST' | 'ASYNC_DATA_SUCCESS' | 'ASYNC_DATA_FAILURE' | 'ASYNC_DATA_RESET';
  payload?: T | E;
}

// Generic async data reducer factory
export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = { type: 'NotAsked' }
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return { type: 'Loading' };
      case 'ASYNC_DATA_SUCCESS':
        return { type: 'Success', data: action.payload as T };
      case 'ASYNC_DATA_FAILURE':
        return { type: 'Failure', error: action.payload as E };
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

// Action creators
export const createAsyncDataActions = <T, E = string>() => ({
  request: (): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_REQUEST',
  }),
  success: (data: T): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_SUCCESS',
    payload: data,
  }),
  failure: (error: E): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_FAILURE',
    payload: error,
  }),
  reset: (): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_RESET',
  }),
});
