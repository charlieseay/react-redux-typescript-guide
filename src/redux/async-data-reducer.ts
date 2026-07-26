import { RemoteData, notAsked, loading, failure, success } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export const initialAsyncDataState = <E, A>(): AsyncDataState<E, A> => ({
  data: notAsked(),
});

export type AsyncDataAction<E, A> =
  | { type: 'FETCH_REQUEST' }
  | { type: 'FETCH_SUCCESS'; payload: A }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <E, A>() => (
  state: AsyncDataState<E, A> = initialAsyncDataState(),
  action: AsyncDataAction<E, A>
): AsyncDataState<E, A> => {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return {
        ...state,
        data: loading(),
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        data: success(action.payload),
      };
    case 'FETCH_FAILURE':
      return {
        ...state,
        data: failure(action.payload),
      };
    case 'RESET':
      return initialAsyncDataState();
    default:
      return state;
  }
};
