import { AsyncData, success, failure, loading, notAsked } from './types';

/**
 * Action types for async data operations
 */
export enum AsyncDataActionType {
  REQUEST = 'ASYNC_DATA_REQUEST',
  SUCCESS = 'ASYNC_DATA_SUCCESS',
  FAILURE = 'ASYNC_DATA_FAILURE',
  RESET = 'ASYNC_DATA_RESET',
}

/**
 * Action creators for async data
 */
export const asyncDataActions = {
  request: () => ({
    type: AsyncDataActionType.REQUEST,
  }),

  success: <A>(payload: A) => ({
    type: AsyncDataActionType.SUCCESS,
    payload,
  }),

  failure: <E>(error: E) => ({
    type: AsyncDataActionType.FAILURE,
    error,
  }),

  reset: () => ({
    type: AsyncDataActionType.RESET,
  }),
};

/**
 * Union type for all async data actions
 */
export type AsyncDataAction<E, A> =
  | { type: AsyncDataActionType.REQUEST }
  | { type: AsyncDataActionType.SUCCESS; payload: A }
  | { type: AsyncDataActionType.FAILURE; error: E }
  | { type: AsyncDataActionType.RESET };

/**
 * Helper to handle async data actions in reducers
 */
export const handleAsyncDataAction = <E, A>(
  action: AsyncDataAction<E, A>
): AsyncData<E, A> => {
  switch (action.type) {
    case AsyncDataActionType.REQUEST:
      return loading();
    case AsyncDataActionType.SUCCESS:
      return success(action.payload);
    case AsyncDataActionType.FAILURE:
      return failure(action.error);
    case AsyncDataActionType.RESET:
      return notAsked();
    default:
      const _exhaustive: never = action;
      return _exhaustive;
  }
};
