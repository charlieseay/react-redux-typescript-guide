import { AsyncData, asyncData } from './async-data-adt';

// Action types for async operations
export interface AsyncDataRequestAction<T = any> {
  type: 'ASYNC_DATA_REQUEST';
  payload?: T;
}

export interface AsyncDataSuccessAction<T = any> {
  type: 'ASYNC_DATA_SUCCESS';
  payload: T;
}

export interface AsyncDataFailureAction<E = string> {
  type: 'ASYNC_DATA_FAILURE';
  error: E;
}

export interface AsyncDataResetAction {
  type: 'ASYNC_DATA_RESET';
}

export type AsyncDataAction<T = any, E = string> =
  | AsyncDataRequestAction<T>
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction<E>
  | AsyncDataResetAction;

// Generic reducer for async data
export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = asyncData.notAsked<T, E>()
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return asyncData.loading<T, E>();
      case 'ASYNC_DATA_SUCCESS':
        return asyncData.success<T, E>(action.payload);
      case 'ASYNC_DATA_FAILURE':
        return asyncData.failure<T, E>(action.error);
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

// Action creators
export const createAsyncDataActions = <T, E = string>() => ({
  request: (payload?: T): AsyncDataRequestAction<T> => ({
    type: 'ASYNC_DATA_REQUEST',
    payload,
  }),
  success: (payload: T): AsyncDataSuccessAction<T> => ({
    type: 'ASYNC_DATA_SUCCESS',
    payload,
  }),
  failure: (error: E): AsyncDataFailureAction<E> => ({
    type: 'ASYNC_DATA_FAILURE',
    error,
  }),
  reset: (): AsyncDataResetAction => ({
    type: 'ASYNC_DATA_RESET',
  }),
});
