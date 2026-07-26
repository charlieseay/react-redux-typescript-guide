import { AsyncData, asyncData } from './async-data-adt';

export interface AsyncDataState<T, E = Error> {
  data: AsyncData<T, E>;
}

export type AsyncDataAction<T, E = Error> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: T }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const createAsyncDataReducer = <T, E = Error>(
  initialState: AsyncData<T, E> = asyncData.notAsked()
) => (
  state: AsyncData<T, E> = initialState,
  action: AsyncDataAction<T, E>
): AsyncData<T, E> => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
      return asyncData.loading();
    case 'ASYNC_DATA_SUCCESS':
      return asyncData.success(action.payload);
    case 'ASYNC_DATA_FAILURE':
      return asyncData.failure(action.payload);
    case 'ASYNC_DATA_RESET':
      return initialState;
    default:
      return state;
  }
};

export const createAsyncDataActions = <T, E = Error>() => ({
  request: (): AsyncDataAction<T, E> => ({ type: 'ASYNC_DATA_REQUEST' }),
  success: (payload: T): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_SUCCESS',
    payload,
  }),
  failure: (payload: E): AsyncDataAction<T, E> => ({
    type: 'ASYNC_DATA_FAILURE',
    payload,
  }),
  reset: (): AsyncDataAction<T, E> => ({ type: 'ASYNC_DATA_RESET' }),
});
