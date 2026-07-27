import { AsyncData, success, failure, loading, notAsked } from './types';

/**
 * Action types for async data operations
 */
export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

/**
 * Action creators for async data
 */
export interface AsyncDataRequestAction {
  type: typeof ASYNC_DATA_REQUEST;
  payload: { key: string };
}

export interface AsyncDataSuccessAction<A> {
  type: typeof ASYNC_DATA_SUCCESS;
  payload: { key: string; data: A };
}

export interface AsyncDataFailureAction {
  type: typeof ASYNC_DATA_FAILURE;
  payload: { key: string; error: Error };
}

export interface AsyncDataResetAction {
  type: typeof ASYNC_DATA_RESET;
  payload: { key: string };
}

export type AsyncDataAction<A> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<A>
  | AsyncDataFailureAction
  | AsyncDataResetAction;

export const asyncDataRequest = (key: string): AsyncDataRequestAction => ({
  type: ASYNC_DATA_REQUEST,
  payload: { key },
});

export const asyncDataSuccess = <A>(key: string, data: A): AsyncDataSuccessAction<A> => ({
  type: ASYNC_DATA_SUCCESS,
  payload: { key, data },
});

export const asyncDataFailure = (key: string, error: Error): AsyncDataFailureAction => ({
  type: ASYNC_DATA_FAILURE,
  payload: { key, error },
});

export const asyncDataReset = (key: string): AsyncDataResetAction => ({
  type: ASYNC_DATA_RESET,
  payload: { key },
});
