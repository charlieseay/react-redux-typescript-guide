import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataAction<T, E = Error> {
  type: string;
  payload?: T | E;
}

export const createAsyncDataReducer = <T, E = Error>(
  initialState: AsyncData<T, E> = notAsked()
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return loading();
      case 'ASYNC_DATA_SUCCESS':
        if (action.payload === undefined) {
          return failure(new Error('No payload provided') as E);
        }
        return success(action.payload as T);
      case 'ASYNC_DATA_FAILURE':
        if (action.payload === undefined) {
          return failure(new Error('Unknown error') as E);
        }
        return failure(action.payload as E);
      case 'ASYNC_DATA_RESET':
        return notAsked();
      default:
        return state;
    }
  };
};

export const createAsyncDataActions = <T, E = Error>(
  prefix: string
) => {
  const REQUEST = `${prefix}_REQUEST`;
  const SUCCESS = `${prefix}_SUCCESS`;
  const FAILURE = `${prefix}_FAILURE`;
  const RESET = `${prefix}_RESET`;

  return {
    request: (): AsyncDataAction<T, E> => ({ type: REQUEST }),
    success: (data: T): AsyncDataAction<T, E> => ({
      type: SUCCESS,
      payload: data,
    }),
    failure: (error: E): AsyncDataAction<T, E> => ({
      type: FAILURE,
      payload: error,
    }),
    reset: (): AsyncDataAction<T, E> => ({ type: RESET }),
  };
};
