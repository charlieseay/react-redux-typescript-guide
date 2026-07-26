import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T | E;
}

// Action type constants
export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

// Action creators
export const requestAsyncData = (): AsyncDataAction => ({
  type: ASYNC_DATA_REQUEST,
});

export const successAsyncData = <T>(payload: T): AsyncDataAction<T> => ({
  type: ASYNC_DATA_SUCCESS,
  payload,
});

export const failureAsyncData = <E>(payload: E): AsyncDataAction<any, E> => ({
  type: ASYNC_DATA_FAILURE,
  payload,
});

export const resetAsyncData = (): AsyncDataAction => ({
  type: ASYNC_DATA_RESET,
});

// Reducer factory
export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = notAsked(),
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case ASYNC_DATA_REQUEST:
        return loading();
      case ASYNC_DATA_SUCCESS:
        return success(action.payload as T);
      case ASYNC_DATA_FAILURE:
        return failure(action.payload as E);
      case ASYNC_DATA_RESET:
        return initialState;
      default:
        return state;
    }
  };
};
