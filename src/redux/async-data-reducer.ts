import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export const initialAsyncDataState = <T, E = string>(): AsyncDataState<T, E> => ({
  data: notAsked(),
});

export enum AsyncDataActionType {
  REQUEST = 'ASYNC_DATA_REQUEST',
  SUCCESS = 'ASYNC_DATA_SUCCESS',
  FAILURE = 'ASYNC_DATA_FAILURE',
  RESET = 'ASYNC_DATA_RESET',
}

export interface AsyncDataRequestAction {
  type: AsyncDataActionType.REQUEST;
}

export interface AsyncDataSuccessAction<T> {
  type: AsyncDataActionType.SUCCESS;
  payload: T;
}

export interface AsyncDataFailureAction<E> {
  type: AsyncDataActionType.FAILURE;
  payload: E;
}

export interface AsyncDataResetAction {
  type: AsyncDataActionType.RESET;
}

export type AsyncDataAction<T, E = string> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction<E>
  | AsyncDataResetAction;

export const createAsyncDataReducer = <T, E = string>() => (
  state: AsyncDataState<T, E> = initialAsyncDataState(),
  action: AsyncDataAction<T, E>
): AsyncDataState<T, E> => {
  switch (action.type) {
    case AsyncDataActionType.REQUEST:
      return {
        ...state,
        data: loading(),
      };
    case AsyncDataActionType.SUCCESS:
      return {
        ...state,
        data: success(action.payload),
      };
    case AsyncDataActionType.FAILURE:
      return {
        ...state,
        data: failure(action.payload),
      };
    case AsyncDataActionType.RESET:
      return {
        ...state,
        data: notAsked(),
      };
    default:
      return state;
  }
};
