import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T | E;
}

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = notAsked()
) => {
  return (state: AsyncData<T, E> = initialState, action: AsyncDataAction<T, E>): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return loading();
      case 'ASYNC_DATA_SUCCESS':
        return success(action.payload as T);
      case 'ASYNC_DATA_FAILURE':
        return failure(action.payload as E);
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

export const createAsyncDataActions = <T, E = string>(prefix: string) => ({
  request: (): AsyncDataAction<T, E> => ({
    type: `${prefix}_REQUEST`,
  }),
  success: (data: T): AsyncDataAction<T, E> => ({
    type: `${prefix}_SUCCESS`,
    payload: data,
  }),
  failure: (error: E): AsyncDataAction<T, E> => ({
    type: `${prefix}_FAILURE`,
    payload: error,
  }),
  reset: (): AsyncDataAction<T, E> => ({
    type: `${prefix}_RESET`,
  }),
});
