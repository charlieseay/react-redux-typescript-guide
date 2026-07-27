import { AsyncData, loading, success, failure, notAsked } from './types';
import {
  AsyncDataAction,
  ASYNC_DATA_REQUEST,
  ASYNC_DATA_SUCCESS,
  ASYNC_DATA_FAILURE,
  ASYNC_DATA_RESET,
} from './actions';

/**
 * State shape for async data
 */
export interface AsyncDataState<A> {
  [key: string]: AsyncData<Error, A>;
}

/**
 * Initial state
 */
export const initialState: AsyncDataState<any> = {};

/**
 * Reducer for async data
 */
export const asyncDataReducer = <A>(
  state: AsyncDataState<A> = initialState,
  action: AsyncDataAction<A>
): AsyncDataState<A> => {
  switch (action.type) {
    case ASYNC_DATA_REQUEST:
      return {
        ...state,
        [action.payload.key]: loading<Error, A>(),
      };

    case ASYNC_DATA_SUCCESS:
      return {
        ...state,
        [action.payload.key]: success<Error, A>(action.payload.data),
      };

    case ASYNC_DATA_FAILURE:
      return {
        ...state,
        [action.payload.key]: failure<Error, A>(action.payload.error),
      };

    case ASYNC_DATA_RESET:
      return {
        ...state,
        [action.payload.key]: notAsked<Error, A>(),
      };

    default:
      return state;
  }
};
