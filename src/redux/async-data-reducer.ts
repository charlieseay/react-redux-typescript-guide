import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export interface AsyncDataAction<E, A> {
  type: 'ASYNC_DATA_REQUEST' | 'ASYNC_DATA_SUCCESS' | 'ASYNC_DATA_FAILURE' | 'ASYNC_DATA_RESET';
  payload?: A | E;
}

export const createAsyncDataReducer = <E, A>(
  initialState: RemoteData<E, A> = notAsked()
) => (
  state: RemoteData<E, A> = initialState,
  action: AsyncDataAction<E, A>
): RemoteData<E, A> => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
      return loading();
    case 'ASYNC_DATA_SUCCESS':
      return success(action.payload as A);
    case 'ASYNC_DATA_FAILURE':
      return failure(action.payload as E);
    case 'ASYNC_DATA_RESET':
      return initialState;
    default:
      return state;
  }
};

export const asyncDataRequest = <E, A>(): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_REQUEST',
});

export const asyncDataSuccess = <E, A>(data: A): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_SUCCESS',
  payload: data,
});

export const asyncDataFailure = <E, A>(error: E): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_FAILURE',
  payload: error,
});

export const asyncDataReset = <E, A>(): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_RESET',
});
