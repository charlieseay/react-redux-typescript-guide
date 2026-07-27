import { AsyncData } from './types';

/**
 * Action creators for async data operations
 */

export const notAsked = <E, A>(): AsyncData<E, A> => ({
  type: 'NotAsked',
});

export const loading = <E, A>(): AsyncData<E, A> => ({
  type: 'Loading',
});

export const success = <E, A>(value: A): AsyncData<E, A> => ({
  type: 'Success',
  value,
});

export const failure = <E, A>(error: E): AsyncData<E, A> => ({
  type: 'Failure',
  error,
});

/**
 * Redux action types for async operations
 */
export interface FetchRequestAction<T = any> {
  type: 'FETCH_REQUEST';
  payload?: T;
}

export interface FetchSuccessAction<T = any> {
  type: 'FETCH_SUCCESS';
  payload: T;
}

export interface FetchFailureAction {
  type: 'FETCH_FAILURE';
  payload: Error;
}

export type FetchAction<T = any> = FetchRequestAction<T> | FetchSuccessAction<T> | FetchFailureAction;

/**
 * Action creators for Redux
 */
export const fetchRequest = <T = any>(payload?: T): FetchRequestAction<T> => ({
  type: 'FETCH_REQUEST',
  payload,
});

export const fetchSuccess = <T = any>(payload: T): FetchSuccessAction<T> => ({
  type: 'FETCH_SUCCESS',
  payload,
});

export const fetchFailure = (payload: Error): FetchFailureAction => ({
  type: 'FETCH_FAILURE',
  payload,
});
