import { AsyncData, asyncData } from './async-data-adt';

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T | E;
}

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = asyncData.notAsked()
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'FETCH_START':
        return asyncData.loading();
      case 'FETCH_SUCCESS':
        return asyncData.success(action.payload as T);
      case 'FETCH_FAILURE':
        return asyncData.failure(action.payload as E);
      case 'RESET':
        return initialState;
      default:
        return state;
    }
  };
};

export const asyncDataActions = {
  fetchStart: <T, E = string>(): AsyncDataAction<T, E> => ({
    type: 'FETCH_START',
  }),

  fetchSuccess: <T, E = string>(payload: T): AsyncDataAction<T, E> => ({
    type: 'FETCH_SUCCESS',
    payload,
  }),

  fetchFailure: <T, E = string>(payload: E): AsyncDataAction<T, E> => ({
    type: 'FETCH_FAILURE',
    payload,
  }),

  reset: <T, E = string>(): AsyncDataAction<T, E> => ({
    type: 'RESET',
  }),
};
