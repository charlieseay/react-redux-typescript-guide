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
  initialData: RemoteData<E, A> = notAsked()
) => {
  const initialState: AsyncDataState<E, A> = {
    data: initialData,
  };

  const reducer = (
    state: AsyncDataState<E, A> = initialState,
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

  return reducer;
};

// Action creators
export const createAsyncDataActions = <E, A>() => ({
  fetchStart: (): AsyncDataAction<E, A> => ({
    type: 'FETCH_START',
  }),
  fetchSuccess: (payload: A): AsyncDataAction<E, A> => ({
    type: 'FETCH_SUCCESS',
    payload,
  }),
  fetchFailure: (payload: E): AsyncDataAction<E, A> => ({
    type: 'FETCH_FAILURE',
    payload,
  }),
  reset: (): AsyncDataAction<E, A> => ({
    type: 'RESET',
  }),
});
