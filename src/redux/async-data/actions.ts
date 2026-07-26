import { RemoteData } from './types';

export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

export interface AsyncDataRequestAction {
  type: typeof ASYNC_DATA_REQUEST;
  payload: { key: string };
}

export interface AsyncDataSuccessAction<T> {
  type: typeof ASYNC_DATA_SUCCESS;
  payload: { key: string; data: T };
}

export interface AsyncDataFailureAction {
  type: typeof ASYNC_DATA_FAILURE;
  payload: { key: string; error: Error };
}

export interface AsyncDataResetAction {
  type: typeof ASYNC_DATA_RESET;
  payload: { key: string };
}

export type AsyncDataAction<T> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction
  | AsyncDataResetAction;

export const asyncDataActions = {
  request: (key: string): AsyncDataRequestAction => ({
    type: ASYNC_DATA_REQUEST,
    payload: { key },
  }),

  success: <T>(key: string, data: T): AsyncDataSuccessAction<T> => ({
    type: ASYNC_DATA_SUCCESS,
    payload: { key, data },
  }),

  failure: (key: string, error: Error): AsyncDataFailureAction => ({
    type: ASYNC_DATA_FAILURE,
    payload: { key, error },
  }),

  reset: (key: string): AsyncDataResetAction => ({
    type: ASYNC_DATA_RESET,
    payload: { key },
  }),
};
