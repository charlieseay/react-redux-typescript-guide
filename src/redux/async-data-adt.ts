import { Action } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Constructor functions
export const notAsked = <T, E = string>(): AsyncData<T, E> => ({
  type: 'NotAsked',
});

export const loading = <T, E = string>(): AsyncData<T, E> => ({
  type: 'Loading',
});

export const success = <T, E = string>(data: T): AsyncData<T, E> => ({
  type: 'Success',
  data,
});

export const failure = <T, E = string>(error: E): AsyncData<T, E> => ({
  type: 'Failure',
  error,
});

// Type guards
export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'Success'; data: T } =>
  data.type === 'Success';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';

// Utility functions
export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R,
) => (data: AsyncData<T, E>): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.data);
    case 'Failure':
      return onFailure(data.error);
  }
};

export const map = <T, E, U>(fn: (data: T) => U) => (data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return success(fn(data.data));
  }
  return data as AsyncData<U, E>;
};

export const flatMap = <T, E, U>(
  fn: (data: T) => AsyncData<U, E>,
) => (data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};

export const mapError = <T, E, F>(fn: (error: E) => F) => (
  data: AsyncData<T, E>,
): AsyncData<T, F> => {
  if (isFailure(data)) {
    return failure(fn(data.error));
  }
  return data as AsyncData<T, F>;
};

export const getOrElse = <T, E>(defaultValue: T) => (data: AsyncData<T, E>): T => {
  if (isSuccess(data)) {
    return data.data;
  }
  return defaultValue;
};

export const toNullable = <T, E>(data: AsyncData<T, E>): T | null => {
  if (isSuccess(data)) {
    return data.data;
  }
  return null;
};
