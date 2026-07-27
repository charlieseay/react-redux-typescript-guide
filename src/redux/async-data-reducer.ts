import { AsyncData, asyncData } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export type AsyncDataAction<T, E = string> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: T }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = asyncData.notAsked<T, E>()
) => (
  state: AsyncData<T, E> = initialState,
  action: AsyncDataAction<T, E>
): AsyncData<T, E> => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
      return asyncData.loading<T, E>();
    case 'ASYNC_DATA_SUCCESS':
      return asyncData.success<T, E>(action.payload);
    case 'ASYNC_DATA_FAILURE':
      return asyncData.failure<T, E>(action.payload);
    case 'ASYNC_DATA_RESET':
      return initialState;
    default:
      return state;
  }
};

export const asyncDataRequest = <T, E = string>(): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_REQUEST',
});

export const asyncDataSuccess = <T, E = string>(payload: T): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_SUCCESS',
  payload,
});

export const asyncDataFailure = <T, E = string>(payload: E): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_FAILURE',
  payload,
});

export const asyncDataReset = <T, E = string>(): AsyncDataAction<T, E> => ({
  type: 'ASYNC_DATA_RESET',
});
