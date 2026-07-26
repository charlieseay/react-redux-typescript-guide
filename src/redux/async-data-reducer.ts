import { AsyncData } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export type AsyncDataAction<T, E = string> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = AsyncData.notAsked()
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case 'FETCH_START':
        return AsyncData.loading();
      case 'FETCH_SUCCESS':
        return AsyncData.success(action.payload);
      case 'FETCH_FAILURE':
        return AsyncData.failure(action.payload);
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
