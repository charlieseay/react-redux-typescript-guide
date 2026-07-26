import { AsyncData } from './async-data-adt';

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T;
  error?: E;
}

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = { type: 'NotAsked' }
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case 'FETCH_REQUEST':
        return { type: 'Loading' };
      case 'FETCH_SUCCESS':
        if (action.payload === undefined) {
          return { type: 'Failure', error: 'No payload provided' as E };
        }
        return { type: 'Success', payload: action.payload };
      case 'FETCH_FAILURE':
        if (action.error === undefined) {
          return { type: 'Failure', error: 'Unknown error' as E };
        }
        return { type: 'Failure', error: action.error };
      case 'RESET':
        return initialState;
      default:
        return state;
    }
  };
};
