import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export const initialAsyncDataState = <T, E = string>(): AsyncDataState<T, E> => ({
  data: notAsked(),
});

export interface AsyncDataAction<T, E = string> {
  type: 'ASYNC_DATA_REQUEST' | 'ASYNC_DATA_SUCCESS' | 'ASYNC_DATA_FAILURE';
  payload?: T | E;
}

export const createAsyncDataReducer = <T, E = string>() => (
  state: AsyncDataState<T, E> = initialAsyncDataState<T, E>(),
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
        data: success(action.payload as T),
      };
    case 'ASYNC_DATA_FAILURE':
      return {
        ...state,
        data: failure(action.payload as E),
      };
    default:
      return state;
  }
};
