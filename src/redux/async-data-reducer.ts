import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = Error> {
  data: AsyncData<T, E>;
}

export const createAsyncDataReducer = <T, E = Error>(
  initialState: AsyncData<T, E> = notAsked()
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return loading();
      case 'ASYNC_DATA_SUCCESS':
        return success(action.payload);
      case 'ASYNC_DATA_FAILURE':
        return failure(action.payload);
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

export type AsyncDataAction<T, E = Error> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: T }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const asyncDataRequest = <T, E = Error>(): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_REQUEST',
});

export const asyncDataSuccess = <T, E = Error>(payload: T): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_SUCCESS',
  payload,
});

export const asyncDataFailure = <T, E = Error>(payload: E): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_FAILURE',
  payload,
});

export const asyncDataReset = <T, E = Error>(): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_RESET',
});
