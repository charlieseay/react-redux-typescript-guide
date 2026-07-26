import { Action, Dispatch } from 'redux';

// Algebraic Data Type for modeling async data
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; value: T }
  | { type: 'Failure'; error: E };

// Type guards
export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'Success'; value: T } =>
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

export const success = <T, E = Error>(value: T): AsyncData<T, E> => ({
  type: 'Success',
  value,
});

export const failure = <T, E = Error>(error: E): AsyncData<T, E> => ({
  type: 'Failure',
  error,
});

// Utility functions
export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (value: T) => R,
  onFailure: (error: E) => R,
  data: AsyncData<T, E>
): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.value);
    case 'Failure':
      return onFailure(data.error);
  }
};

export const map = <T, E, U>(fn: (value: T) => U, data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return success(fn(data.value));
  }
  return data as AsyncData<U, E>;
};

export const mapError = <T, E, F>(fn: (error: E) => F, data: AsyncData<T, E>): AsyncData<T, F> => {
  if (isFailure(data)) {
    return failure(fn(data.error));
  }
  return data as AsyncData<T, F>;
};

export const flatMap = <T, E, U>(
  fn: (value: T) => AsyncData<U, E>,
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.value);
  }
  return data as AsyncData<U, E>;
};

export const getOrElse = <T, E>(defaultValue: T, data: AsyncData<T, E>): T => {
  if (isSuccess(data)) {
    return data.value;
  }
  return defaultValue;
};

export const toMaybe = <T, E>(data: AsyncData<T, E>): T | null => {
  if (isSuccess(data)) {
    return data.value;
  }
  return null;
};
