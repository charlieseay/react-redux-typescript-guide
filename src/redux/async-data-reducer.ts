import { AsyncData } from './async-data-adt';

export interface AsyncDataReducerState<T, E = string> {
  data: AsyncData<T, E>;
}

export const initialAsyncDataState = <T, E = string>(): AsyncDataReducerState<T, E> => ({
  data: AsyncData.notAsked(),
});

export interface AsyncDataAction<T, E = string> {
  type: 'ASYNC_DATA_REQUEST' | 'ASYNC_DATA_SUCCESS' | 'ASYNC_DATA_FAILURE' | 'ASYNC_DATA_RESET';
  payload?: T | E;
}

export const createAsyncDataReducer = <T, E = string>() => (
  state: AsyncDataReducerState<T, E> = initialAsyncDataState<T, E>(),
  action: AsyncDataAction<T, E>
): AsyncDataReducerState<T, E> => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
      return {
        ...state,
        data: AsyncData.loading<T, E>(),
      };
    case 'ASYNC_DATA_SUCCESS':
      return {
        ...state,
        data: AsyncData.success<T, E>(action.payload as T),
      };
    case 'ASYNC_DATA_FAILURE':
      return {
        ...state,
        data: AsyncData.failure<T, E>(action.payload as E),
      };
    case 'ASYNC_DATA_RESET':
      return {
        ...state,
        data: AsyncData.notAsked<T, E>(),
      };
    default:
      return state;
  }
};
