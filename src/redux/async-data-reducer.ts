import { Action } from 'redux';
import { RemoteData, notAsked, loading, success, failure } from './async-data-adt';

// Action types
export interface FetchRequestAction extends Action<'FETCH_REQUEST'> {
  type: 'FETCH_REQUEST';
}

export interface FetchSuccessAction<T> extends Action<'FETCH_SUCCESS'> {
  type: 'FETCH_SUCCESS';
  payload: T;
}

export interface FetchFailureAction extends Action<'FETCH_FAILURE'> {
  type: 'FETCH_FAILURE';
  payload: Error;
}

export type AsyncAction<T> = FetchRequestAction | FetchSuccessAction<T> | FetchFailureAction;

// Generic async reducer factory
export const createAsyncReducer = <T>(
  initialState: RemoteData<Error, T> = notAsked()
) => (
  state: RemoteData<Error, T> = initialState,
  action: AsyncAction<T>
): RemoteData<Error, T> => {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return loading();
    case 'FETCH_SUCCESS':
      return success(action.payload);
    case 'FETCH_FAILURE':
      return failure(action.payload);
    default:
      return state;
  }
};

// Action creators
export const fetchRequest = (): FetchRequestAction => ({
  type: 'FETCH_REQUEST',
});

export const fetchSuccess = <T>(payload: T): FetchSuccessAction<T> => ({
  type: 'FETCH_SUCCESS',
  payload,
});

export const fetchFailure = (error: Error): FetchFailureAction => ({
  type: 'FETCH_FAILURE',
  payload: error,
});
