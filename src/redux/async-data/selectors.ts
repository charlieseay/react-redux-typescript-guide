import { AsyncData, fold, getOrElse } from './types';

/**
 * Generic selectors for AsyncData
 */

export const selectAsyncData = <E, A>(state: AsyncData<E, A>) => state;

export const selectAsyncDataValue = <E, A>(state: AsyncData<E, A>): A | null =>
  fold<E, A, A | null>({
    onNotAsked: () => null,
    onLoading: () => null,
    onSuccess: (value) => value,
    onFailure: () => null,
  })(state);

export const selectAsyncDataError = <E, A>(state: AsyncData<E, A>): E | null =>
  fold<E, A, E | null>({
    onNotAsked: () => null,
    onLoading: () => null,
    onSuccess: () => null,
    onFailure: (error) => error,
  })(state);

export const selectIsLoading = <E, A>(state: AsyncData<E, A>): boolean =>
  fold<E, A, boolean>({
    onNotAsked: () => false,
    onLoading: () => true,
    onSuccess: () => false,
    onFailure: () => false,
  })(state);

export const selectIsError = <E, A>(state: AsyncData<E, A>): boolean =>
  fold<E, A, boolean>({
    onNotAsked: () => false,
    onLoading: () => false,
    onSuccess: () => false,
    onFailure: () => true,
  })(state);

export const selectIsSuccess = <E, A>(state: AsyncData<E, A>): boolean =>
  fold<E, A, boolean>({
    onNotAsked: () => false,
    onLoading: () => false,
    onSuccess: () => true,
    onFailure: () => false,
  })(state);
