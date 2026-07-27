import { RemoteData, notAsked, loading, failure, success } from './async-data-adt';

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
): ((state: AsyncDataState<E, A> | undefined, action: AsyncDataAction<E, A>) => AsyncDataState<E, A>) => {
  const initialRemoteData: RemoteData<E, A> = initialState !== null
    ? success(initialState)
    : notAsked();

  return (state = { data: initialRemoteData }, action) => {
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
        return {
          ...state,
          data: notAsked<E, A>(),
        };
      default:
        return state;
    }
  };
};
