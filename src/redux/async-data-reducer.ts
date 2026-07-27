import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export type AsyncDataAction<T, E = string> =
  | { type: 'FETCH_REQUEST' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = notAsked<T, E>()
) => (
  state: AsyncData<T, E> = initialState,
  action: AsyncDataAction<T, E>
): AsyncData<T, E> => {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return loading<T, E>();
    case 'FETCH_SUCCESS':
      return success<T, E>(action.payload);
    case 'FETCH_FAILURE':
      return failure<T, E>(action.payload);
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const createAsyncDataActions = <T, E = string>() => ({
  fetchRequest: (): AsyncDataAction<T, E> => ({ type: 'FETCH_REQUEST' }),
  fetchSuccess: (payload: T): AsyncDataAction<T, E> => ({
    type: 'FETCH_SUCCESS',
    payload,
  }),
  fetchFailure: (payload: E): AsyncDataAction<T, E> => ({
    type: 'FETCH_FAILURE',
    payload,
  }),
  reset: (): AsyncDataAction<T, E> => ({ type: 'RESET' }),
});
