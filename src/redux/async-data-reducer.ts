import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export const initialAsyncDataState = <E, A>(): AsyncDataState<E, A> => ({
  data: notAsked<E, A>(),
});

export type AsyncDataAction<E, A> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: A }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <E, A>() => (
  state: AsyncDataState<E, A> = initialAsyncDataState<E, A>(),
  action: AsyncDataAction<E, A>
): AsyncDataState<E, A> => {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        data: loading<E, A>(),
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        data: success<E, A>(action.payload),
      };
    case 'FETCH_FAILURE':
      return {
        ...state,
        data: failure<E, A>(action.payload),
      };
    case 'RESET':
      return initialAsyncDataState<E, A>();
    default:
      return state;
  }
};
