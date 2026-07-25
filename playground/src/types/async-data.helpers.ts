import { AsyncData } from './async-data.types';

/**
 * Type guard for NOT_ASKED state
 */
export const isNotAsked = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'NOT_ASKED' } => data.type === 'NOT_ASKED';

/**
 * Type guard for LOADING state
 */
export const isLoading = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'LOADING' } => data.type === 'LOADING';

/**
 * Type guard for SUCCESS state
 */
export const isSuccess = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'SUCCESS'; data: T } => data.type === 'SUCCESS';

/**
 * Type guard for FAILURE state
 */
export const isFailure = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'FAILURE'; error: E } => data.type === 'FAILURE';

/**
 * Extract data from SUCCESS state, returns undefined otherwise
 */
export const getData = <T, E>(data: AsyncData<T, E>): T | undefined =>
  isSuccess(data) ? data.data : undefined;

/**
 * Extract error from FAILURE state, returns undefined otherwise
 */
export const getError = <T, E>(data: AsyncData<T, E>): E | undefined =>
  isFailure(data) ? data.error : undefined;

/**
 * Map over the data in SUCCESS state
 */
export const map = <T, U, E>(
  data: AsyncData<T, E>,
  fn: (value: T) => U
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return { type: 'SUCCESS', data: fn(data.data) };
  }
  return data as AsyncData<U, E>;
};

/**
 * Chain async data transformations
 */
export const chain = <T, U, E>(
  data: AsyncData<T, E>,
  fn: (value: T) => AsyncData<U, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};

/**
 * Fold/match on all possible states
 */
export const fold = <T, E, R>(
  data: AsyncData<T, E>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onSuccess: (data: T) => R;
    onFailure: (error: E) => R;
  }
): R => {
  switch (data.type) {
    case 'NOT_ASKED':
      return handlers.onNotAsked();
    case 'LOADING':
      return handlers.onLoading();
    case 'SUCCESS':
      return handlers.onSuccess(data.data);
    case 'FAILURE':
      return handlers.onFailure(data.error);
  }
};

/**
 * Get data with a default value
 */
export const getOrElse = <T, E>(data: AsyncData<T, E>, defaultValue: T): T =>
  isSuccess(data) ? data.data : defaultValue;

/**
 * Check if async data is in a loading state (initial or refreshing)
 */
export const isPending = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data);

/**
 * Check if async data has been resolved (success or failure)
 */
export const isResolved = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data) || isFailure(data);
