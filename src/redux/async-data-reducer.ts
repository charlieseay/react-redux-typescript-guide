import { RemoteData, notAsked, loading, failure, success } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export type AsyncDataAction<E, A> =
  | { type: 'ASYNC_DATA_REQUEST' }
  | { type: 'ASYNC_DATA_SUCCESS'; payload: A }
  | { type: 'ASYNC_DATA_FAILURE'; payload: E }
  | { type: 'ASYNC_DATA_RESET' };

export const createAsyncDataReducer = <E, A>(
  initialState: RemoteData<E, A> = notAsked(),
): ((state: AsyncDataState<E, A> | undefined, action: AsyncDataAction<E, A>) => AsyncDataState<E, A>) => {
  return (state = { data: initialState }, action) => {
    switch (action.type) {
      case 'ASYNC_DATA_REQUEST':
        return {
          ...state,
          data: loading(),
        };
      case 'ASYNC_DATA_SUCCESS':
        return {
          ...state,
          data: success(action.payload),
        };
      case 'ASYNC_DATA_FAILURE':
        return {
          ...state,
          data: failure(action.payload),
        };
      case 'ASYNC_DATA_RESET':
        return {
          ...state,
          data: notAsked(),
        };
      default:
        return state;
    }
  };
};
