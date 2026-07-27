import { Action } from 'redux';
import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

// Action types
export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

// Action creators
export interface AsyncDataRequestAction extends Action {
  type: typeof ASYNC_DATA_REQUEST;
}

export interface AsyncDataSuccessAction<T> extends Action {
  type: typeof ASYNC_DATA_SUCCESS;
  payload: T;
}

export interface AsyncDataFailureAction<E> extends Action {
  type: typeof ASYNC_DATA_FAILURE;
  payload: E;
}

export interface AsyncDataResetAction extends Action {
  type: typeof ASYNC_DATA_RESET;
}

export type AsyncDataAction<T, E> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction<E>
  | AsyncDataResetAction;

export const asyncDataRequest = (): AsyncDataRequestAction => ({
  type: ASYNC_DATA_REQUEST,
});

export const asyncDataSuccess = <T>(payload: T): AsyncDataSuccessAction<T> => ({
  type: ASYNC_DATA_SUCCESS,
  payload,
});

export const asyncDataFailure = <E>(payload: E): AsyncDataFailureAction<E> => ({
  type: ASYNC_DATA_FAILURE,
  payload,
});

export const asyncDataReset = (): AsyncDataResetAction => ({
  type: ASYNC_DATA_RESET,
});

// Reducer factory
export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = notAsked()
) => (
  state: AsyncData<T, E> = initialState,
  action: AsyncDataAction<T, E>
): AsyncData<T, E> => {
  switch (action.type) {
    case ASYNC_DATA_REQUEST:
      return loading();
    case ASYNC_DATA_SUCCESS:
      return success(action.payload);
    case ASYNC_DATA_FAILURE:
      return failure(action.payload);
    case ASYNC_DATA_RESET:
      return initialState;
    default:
      return state;
  }
};
