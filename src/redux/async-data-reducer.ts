import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export type AsyncDataAction<T, E = string> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: T }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = notAsked()
) => (
  state: AsyncDataState<T, E> = { data: initialState },
  action: AsyncDataAction<T, E>
): AsyncDataState<T, E> => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
      return {
        ...state,
        data: loading(),
      };
    case 'ASYNC_DATA_SUCCESS':
      return {
        ...state,
        data: success(action.payload),
      };
    case 'ASYNC_DATA_FAILURE':
      return {
        ...state,
        data: failure(action.payload),
      };
    case 'ASYNC_DATA_RESET':
      return {
        ...state,
        data: notAsked(),
      };
    default:
      return state;
  }
};
