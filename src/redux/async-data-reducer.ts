import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export type AsyncDataAction<E, A> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: A }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <E, A>(
  initialState: A | null = null
) => {
  const initialRemoteData: RemoteData<E, A> =
    initialState !== null ? success(initialState) : notAsked();

  return (
    state: AsyncDataState<E, A> = { data: initialRemoteData },
    action: AsyncDataAction<E, A>
  ): AsyncDataState<E, A> => {
    switch (action.type) {
      case 'FETCH_START':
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
        return {
          ...state,
          data: notAsked(),
        };
      default:
        return state;
    }
  };
};
