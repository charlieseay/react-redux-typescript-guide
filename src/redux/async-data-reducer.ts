import { AsyncData, asyncData } from './async-data-adt';

// Action types for async data operations
export interface AsyncDataRequestAction {
  type: 'ASYNC_DATA_REQUEST';
}

export interface AsyncDataSuccessAction<T> {
  type: 'ASYNC_DATA_SUCCESS';
  payload: T;
}

export interface AsyncDataFailureAction {
  type: 'ASYNC_DATA_FAILURE';
  error: string;
}

export type AsyncDataAction<T> =
  | AsyncDataRequestAction
  | AsyncDataSuccessAction<T>
  | AsyncDataFailureAction;

// Generic reducer for async data
export const createAsyncDataReducer = <T>(
  initialState: AsyncData<T, string> = asyncData.notAsked()
) => {
  return (state: AsyncData<T, string> = initialState, action: AsyncDataAction<T>): AsyncData<T, string> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return asyncData.loading<T>();
      case 'ASYNC_DATA_SUCCESS':
        return asyncData.success<T>(action.payload);
      case 'ASYNC_DATA_FAILURE':
        return asyncData.failure<T>(action.error);
      default:
        return state;
    }
  };
};

// Action creators
export const createAsyncDataActions = <T>() => ({
  request: (): AsyncDataRequestAction => ({
    type: 'ASYNC_DATA_REQUEST',
  }),

  success: (payload: T): AsyncDataSuccessAction<T> => ({
    type: 'ASYNC_DATA_SUCCESS',
    payload,
  }),

  failure: (error: string): AsyncDataFailureAction => ({
    type: 'ASYNC_DATA_FAILURE',
    error,
  }),
});
