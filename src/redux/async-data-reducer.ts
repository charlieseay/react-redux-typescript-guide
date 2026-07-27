import { RemoteData, notAsked, loading, failure, success } from './async-data-adt';

export interface AsyncDataState<E, A> {
  data: RemoteData<E, A>;
}

export enum AsyncDataActionType {
  FETCH_REQUEST = 'FETCH_REQUEST',
  FETCH_SUCCESS = 'FETCH_SUCCESS',
  FETCH_FAILURE = 'FETCH_FAILURE',
  RESET = 'RESET',
}

export type AsyncDataAction<E, A> =
  | { type: AsyncDataActionType.FETCH_REQUEST }
  | { type: AsyncDataActionType.FETCH_SUCCESS; payload: A }
  | { type: AsyncDataActionType.FETCH_FAILURE; payload: E }
  | { type: AsyncDataActionType.RESET };

export const createAsyncDataReducer = <E, A>(
  initialState: RemoteData<E, A> = notAsked()
) => (
  state: AsyncDataState<E, A> = { data: initialState },
  action: AsyncDataAction<E, A>
): AsyncDataState<E, A> => {
  switch (action.type) {
    case AsyncDataActionType.FETCH_REQUEST:
      return {
        ...state,
        data: loading(),
      };
    case AsyncDataActionType.FETCH_SUCCESS:
      return {
        ...state,
        data: success(action.payload),
      };
    case AsyncDataActionType.FETCH_FAILURE:
      return {
        ...state,
        data: failure(action.payload),
      };
    case AsyncDataActionType.RESET:
      return {
        ...state,
        data: initialState,
      };
    default:
      return state;
  }
};

// Action creators
export const createAsyncDataActions = <E, A>() => ({
  fetchRequest: (): AsyncDataAction<E, A> => ({
    type: AsyncDataActionType.FETCH_REQUEST,
  }),
  fetchSuccess: (payload: A): AsyncDataAction<E, A> => ({
    type: AsyncDataActionType.FETCH_SUCCESS,
    payload,
  }),
  fetchFailure: (payload: E): AsyncDataAction<E, A> => ({
    type: AsyncDataActionType.FETCH_FAILURE,
    payload,
  }),
  reset: (): AsyncDataAction<E, A> => ({
    type: AsyncDataActionType.RESET,
  }),
});
