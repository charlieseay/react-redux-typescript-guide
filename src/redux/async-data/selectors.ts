import { AsyncData, fold, isLoading, isSuccess, isFailure } from './types';
import { AsyncDataState } from './reducer';

/**
 * Selector to get async data by key
 */
export const selectAsyncData = <A>(key: string) => (state: AsyncDataState<A>): AsyncData<Error, A> =>
  state[key] || { type: 'NotAsked' };

/**
 * Selector to check if data is loading
 */
export const selectIsLoading = <A>(key: string) => (state: AsyncDataState<A>): boolean =>
  isLoading(selectAsyncData(key)(state));

/**
 * Selector to check if data has loaded successfully
 */
export const selectIsSuccess = <A>(key: string) => (state: AsyncDataState<A>): boolean =>
  isSuccess(selectAsyncData(key)(state));

/**
 * Selector to check if data has failed
 */
export const selectIsFailure = <A>(key: string) => (state: AsyncDataState<A>): boolean =>
  isFailure(selectAsyncData(key)(state));

/**
 * Selector to get the data value
 */
export const selectData = <A>(key: string) => (state: AsyncDataState<A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(selectAsyncData(key)(state));

/**
 * Selector to get the error
 */
export const selectError = <A>(key: string) => (state: AsyncDataState<A>): Error | null =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(selectAsyncData(key)(state));
