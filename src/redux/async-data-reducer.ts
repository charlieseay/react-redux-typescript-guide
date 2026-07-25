import { AsyncData } from './async-data-adt';

export interface AsyncDataState<T, E = Error> {
  data: AsyncData<T, E>;
}

export interface AsyncDataAction<T, E = Error> {
  type: string;
  payload?: T | E;
}

// Generic async data reducer factory
export const createAsyncDataReducer = <T, E = Error>(
  initialState: AsyncData<T, E> = AsyncData.notAsked()
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case 'FETCH_REQUEST':
        return AsyncData.loading();
      case 'FETCH_SUCCESS':
        if (action.payload === undefined) {
          return AsyncData.failure(new Error('Success payload is undefined') as E);
        }
        return AsyncData.success(action.payload as T);
      case 'FETCH_FAILURE':
        if (action.payload === undefined) {
          return AsyncData.failure(new Error('Unknown error') as E);
        }
        return AsyncData.failure(action.payload as E);
      case 'RESET':
        return initialState;
      default:
        return state;
    }
  };
};

// Action creators
export const createAsyncDataActions = <T, E = Error>() => ({
  request: (): AsyncDataAction<T, E> => ({
    type: 'FETCH_REQUEST',
  }),
  success: (payload: T): AsyncDataAction<T, E> => ({
    type: 'FETCH_SUCCESS',
    payload,
  }),
  failure: (payload: E): AsyncDataAction<T, E> => ({
    type: 'FETCH_FAILURE',
    payload,
  }),
  reset: (): AsyncDataAction<T, E> => ({
    type: 'RESET',
  }),
});
