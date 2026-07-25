import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export type AsyncDataAction<E, A> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: A }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const createAsyncDataReducer = <E, A>(
  initialState: RemoteData<E, A> = notAsked()
) => {
  return (state: RemoteData<E, A> = initialState, action: AsyncDataAction<E, A>): RemoteData<E, A> => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return loading();
      case 'ASYNC_DATA_SUCCESS':
        return success(action.payload);
      case 'ASYNC_DATA_FAILURE':
        return failure(action.payload);
      case 'ASYNC_DATA_RESET':
        return initialState;
      default:
        return state;
    }
  };
};

export const asyncDataRequest = <E, A>(): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_REQUEST',
});

export const asyncDataSuccess = <E, A>(payload: A): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_SUCCESS',
  payload,
});

export const asyncDataFailure = <E, A>(payload: E): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_FAILURE',
  payload,
});

export const asyncDataReset = <E, A>(): AsyncDataAction<E, A> => ({
  type: 'ASYNC_DATA_RESET',
});
