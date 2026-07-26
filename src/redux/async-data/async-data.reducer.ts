import {
  AsyncData,
  createInitial,
  createPending,
  createSuccess,
  createFailure,
} from './async-data.types';
import {
  AsyncDataAction,
  ASYNC_DATA_REQUEST,
  ASYNC_DATA_SUCCESS,
  ASYNC_DATA_FAILURE,
  ASYNC_DATA_RESET,
} from './async-data.actions';

/**
 * Generic async data reducer
 * Manages state transitions for async operations
 */
export const createAsyncDataReducer = <T,>(
  initialState: AsyncData<T> = createInitial()
) => {
  return (state: AsyncData<T> = initialState, action: AsyncDataAction<T>): AsyncData<T> => {
    switch (action.type) {
      case ASYNC_DATA_REQUEST:
        return createPending();

      case ASYNC_DATA_SUCCESS:
        return createSuccess(action.payload.data);

      case ASYNC_DATA_FAILURE:
        return createFailure(action.payload.error);

      case ASYNC_DATA_RESET:
        return createInitial();

      default:
        return state;
    }
  };
};

/**
 * Reducer for managing multiple async data requests
 */
export interface AsyncDataState<T> {
  [key: string]: AsyncData<T>;
}

export const createMultiAsyncDataReducer = <T,>() => {
  return (
    state: AsyncDataState<T> = {},
    action: AsyncDataAction<T>
  ): AsyncDataState<T> => {
    const { requestId } = action.payload;

    switch (action.type) {
      case ASYNC_DATA_REQUEST:
        return {
          ...state,
          [requestId]: createPending(),
        };

      case ASYNC_DATA_SUCCESS:
        return {
          ...state,
          [requestId]: createSuccess(action.payload.data),
        };

      case ASYNC_DATA_FAILURE:
        return {
          ...state,
          [requestId]: createFailure(action.payload.error),
        };

      case ASYNC_DATA_RESET:
        return {
          ...state,
          [requestId]: createInitial(),
        };

      default:
        return state;
    }
  };
};
