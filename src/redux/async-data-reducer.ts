import { AsyncData, asyncData } from './async-data-adt';

export interface AsyncDataState<T, E = Error> {
  data: AsyncData<T, E>;
}

export const createAsyncDataReducer = <T, E = Error>(
  initialState: AsyncData<T, E> = asyncData.notAsked<T, E>()
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: any
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return asyncData.loading<T, E>();
      case 'ASYNC_DATA_SUCCESS':
        return asyncData.success<T, E>(action.payload);
      case 'ASYNC_DATA_FAILURE':
        return asyncData.failure<T, E>(action.payload);
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

// Action creators
export const createAsyncDataActions = <T, E = Error>() => ({
  request: () => ({
    type: 'ASYNC_DATA_REQUEST',
  }),

  success: (payload: T) => ({
    type: 'ASYNC_DATA_SUCCESS',
    payload,
  }),

  failure: (payload: E) => ({
    type: 'ASYNC_DATA_FAILURE',
    payload,
  }),

  reset: () => ({
    type: 'ASYNC_DATA_RESET',
  }),
});
