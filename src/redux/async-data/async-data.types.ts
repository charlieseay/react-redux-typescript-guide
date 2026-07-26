import { Action } from 'redux';

/**
 * Algebraic Data Type for modeling async data states
 * Represents all possible states of an async operation
 */
export type AsyncData<T, E = Error> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: T }
  | { type: 'FAILURE'; error: E };

/**
 * Type guards for AsyncData ADT
 */
export const AsyncDataGuards = {
  isNotAsked: <T, E>(ad: AsyncData<T, E>): ad is { type: 'NOT_ASKED' } =>
    ad.type === 'NOT_ASKED',

  isLoading: <T, E>(ad: AsyncData<T, E>): ad is { type: 'LOADING' } =>
    ad.type === 'LOADING',

  isSuccess: <T, E>(ad: AsyncData<T, E>): ad is { type: 'SUCCESS'; data: T } =>
    ad.type === 'SUCCESS',

  isFailure: <T, E>(ad: AsyncData<T, E>): ad is { type: 'FAILURE'; error: E } =>
    ad.type === 'FAILURE',
};

/**
 * Utility functions for AsyncData ADT
 */
export const AsyncDataUtils = {
  notAsked: <T, E = Error>(): AsyncData<T, E> => ({
    type: 'NOT_ASKED',
  }),

  loading: <T, E = Error>(): AsyncData<T, E> => ({
    type: 'LOADING',
  }),

  success: <T, E = Error>(data: T): AsyncData<T, E> => ({
    type: 'SUCCESS',
    data,
  }),

  failure: <T, E = Error>(error: E): AsyncData<T, E> => ({
    type: 'FAILURE',
    error,
  }),

  /**
   * Map over the success value
   */
  map: <T, U, E>(ad: AsyncData<T, E>, fn: (data: T) => U): AsyncData<U, E> => {
    if (ad.type === 'SUCCESS') {
      return AsyncDataUtils.success(fn(ad.data));
    }
    return ad as AsyncData<U, E>;
  },

  /**
   * FlatMap (bind) for chaining async operations
   */
  flatMap: <T, U, E>(
    ad: AsyncData<T, E>,
    fn: (data: T) => AsyncData<U, E>
  ): AsyncData<U, E> => {
    if (ad.type === 'SUCCESS') {
      return fn(ad.data);
    }
    return ad as AsyncData<U, E>;
  },

  /**
   * Fold/Match pattern for exhaustive handling
   */
  fold: <T, E, R>(
    ad: AsyncData<T, E>,
    handlers: {
      notAsked: () => R;
      loading: () => R;
      success: (data: T) => R;
      failure: (error: E) => R;
    }
  ): R => {
    switch (ad.type) {
      case 'NOT_ASKED':
        return handlers.notAsked();
      case 'LOADING':
        return handlers.loading();
      case 'SUCCESS':
        return handlers.success(ad.data);
      case 'FAILURE':
        return handlers.failure(ad.error);
    }
  },

  /**
   * Get data or return default value
   */
  getOrElse: <T, E>(ad: AsyncData<T, E>, defaultValue: T): T => {
    if (ad.type === 'SUCCESS') {
      return ad.data;
    }
    return defaultValue;
  },

  /**
   * Map error
   */
  mapError: <T, E, F>(ad: AsyncData<T, E>, fn: (error: E) => F): AsyncData<T, F> => {
    if (ad.type === 'FAILURE') {
      return AsyncDataUtils.failure(fn(ad.error));
    }
    return ad as AsyncData<T, F>;
  },
};
