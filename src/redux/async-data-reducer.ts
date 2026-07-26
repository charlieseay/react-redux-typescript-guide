import { AnyAction, Reducer } from 'redux';
import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export interface AsyncDataAction<E, A> {
  type: string;
  payload?: A | E;
}

// Action type constants
export const ASYNC_DATA_REQUEST = 'ASYNC_DATA_REQUEST';
export const ASYNC_DATA_SUCCESS = 'ASYNC_DATA_SUCCESS';
export const ASYNC_DATA_FAILURE = 'ASYNC_DATA_FAILURE';
export const ASYNC_DATA_RESET = 'ASYNC_DATA_RESET';

// Action creators
export const asyncDataRequest = (): AsyncDataAction<never, never> => ({
  type: ASYNC_DATA_REQUEST,
});

export const asyncDataSuccess = <A>(payload: A): AsyncDataAction<never, A> => ({
  type: ASYNC_DATA_SUCCESS,
  payload,
});

export const asyncDataFailure = <E>(payload: E): AsyncDataAction<E, never> => ({
  type: ASYNC_DATA_FAILURE,
  payload,
});

export const asyncDataReset = (): AsyncDataAction<never, never> => ({
  type: ASYNC_DATA_RESET,
});

// Generic reducer factory
export const createAsyncDataReducer = <E, A>(
  initialState: RemoteData<E, A> = notAsked()
): Reducer<AsyncDataState<E, A>, AnyAction> => {
  const initialAsyncDataState: AsyncDataState<E, A> = {
    data: initialState,
  };

  return (state = initialAsyncDataState, action: AnyAction): AsyncDataState<E, A> => {
    switch (action.type) {
      case ASYNC_DATA_REQUEST:
        return {
          ...state,
          data: loading(),
        };
      case ASYNC_DATA_SUCCESS:
        return {
          ...state,
          data: success(action.payload as A),
        };
      case ASYNC_DATA_FAILURE:
        return {
          ...state,
          data: failure(action.payload as E),
        };
      case ASYNC_DATA_RESET:
        return {
          ...state,
          data: notAsked(),
        };
      default:
        return state;
    }
  };
};
