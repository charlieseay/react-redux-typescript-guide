import { Action, Dispatch } from 'redux';

// Algebraic Data Type for modeling async data
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Type guards
export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'Success'; data: T } =>
  data.type === 'Success';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';

// Constructors
export const notAsked = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'NotAsked',
});

export const loading = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'Loading',
});

export const success = <T, E = Error>(data: T): AsyncData<T, E> => ({
  type: 'Success',
  data,
});

export const failure = <T, E = Error>(error: E): AsyncData<T, E> => ({
  type: 'Failure',
  error,
});

// Fold/Match function for pattern matching
export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R,
  data: AsyncData<T, E>
): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.data);
    case 'Failure':
      return onFailure(data.error);
    default:
      const _exhaustive: never = data;
      return _exhaustive;
  }
};

// Map function for transforming success value
export const map = <T, U, E>(fn: (data: T) => U, data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return success(fn(data.data));
  }
  return data as AsyncData<U, E>;
};

// FlatMap function for chaining async operations
export const flatMap = <T, U, E>(
  fn: (data: T) => AsyncData<U, E>,
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};

// MapError function for transforming error
export const mapError = <T, E, F>(fn: (error: E) => F, data: AsyncData<T, E>): AsyncData<T, F> => {
  if (isFailure(data)) {
    return failure(fn(data.error));
  }
  return data as AsyncData<T, F>;
};

// GetOrElse function for extracting value with default
export const getOrElse = <T, E>(defaultValue: T, data: AsyncData<T, E>): T => {
  if (isSuccess(data)) {
    return data.data;
  }
  return defaultValue;
};

// Utility to check if data is in a terminal state
export const isTerminal = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data) || isFailure(data);
