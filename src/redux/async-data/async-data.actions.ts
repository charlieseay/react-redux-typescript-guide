import { Action } from 'redux';
import {
  AsyncData,
  createInitial,
  createPending,
  createSuccess,
  createFailure,
} from './async-data.types';

/**
 * Action types for async data operations
 */
export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

/**
 * Action creators for async data operations
 */
export interface AsyncDataRequestAction extends Action {
  type: typeof ASYNC_DATA_REQUEST;
  payload: { requestId: string };
}

export interface AsyncDataSuccessAction<T> extends Action {
  type: typeof ASYNC_DATA_SUCCESS;
  payload: { requestId: string; data: T };
}

export interface AsyncDataFailureAction extends Action {
  type: typeof ASYNC_DATA_FAILURE;
  payload: { requestId: string; error: Error | string };
}

export interface AsyncDataResetAction extends Action {
  type: typeof ASYNC_DATA_RESET;
  payload: { requestId: string };
}

export type AsyncDataAction<T> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction
  | AsyncDataResetAction;

/**
 * Action creator for request
 */
export const asyncDataRequest = (requestId: string): AsyncDataRequestAction => ({
  type: ASYNC_DATA_REQUEST,
  payload: { requestId },
});

/**
 * Action creator for success
 */
export const asyncDataSuccess = <T,>(
  requestId: string,
  data: T
): AsyncDataSuccessAction<T> => ({
  type: ASYNC_DATA_SUCCESS,
  payload: { requestId, data },
});

/**
 * Action creator for failure
 */
export const asyncDataFailure = (
  requestId: string,
  error: Error | string
): AsyncDataFailureAction => ({
  type: ASYNC_DATA_FAILURE,
  payload: { requestId, error },
});

/**
 * Action creator for reset
 */
export const asyncDataReset = (requestId: string): AsyncDataResetAction => ({
  type: ASYNC_DATA_RESET,
  payload: { requestId },
});
