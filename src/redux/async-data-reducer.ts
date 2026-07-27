import { AsyncData } from './async-data-adt';

export interface AsyncDataState<T, E = string> {
  data: AsyncData<T, E>;
}

export const initialAsyncDataState = <T, E = string>(): AsyncDataState<T, E> => ({
  data: AsyncData.notAsked<T, E>(),
});

export type AsyncDataAction<T, E = string> =
  | { type: 'FETCH_REQUEST' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_FAILURE'; payload: E }
  | { type: 'RESET' };

export const createAsyncDataReducer = <T, E = string>() => (
  state: AsyncDataState<T, E> = initialAsyncDataState<T, E>(),
  action: AsyncDataAction<T, E>
): AsyncDataState<T, E> => {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return {
        ...state,
        data: AsyncData.loading<T, E>(),
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        data: AsyncData.success<T, E>(action.payload),
      };
    case 'FETCH_FAILURE':
      return {
        ...state,
        data: AsyncData.failure<T, E>(action.payload),
      };
    case 'RESET':
      return {
        ...state,
        data: AsyncData.notAsked<T, E>(),
      };
    default:
      return state;
  }
};
