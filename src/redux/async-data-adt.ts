import { Action, Dispatch } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Type guards
export const isNotAsked = <T, E>(ad: AsyncData<T, E>): ad is { type: 'NotAsked' } =>
  ad.type === 'NotAsked';

export const isLoading = <T, E>(ad: AsyncData<T, E>): ad is { type: 'Loading' } =>
  ad.type === 'Loading';

export const isSuccess = <T, E>(ad: AsyncData<T, E>): ad is { type: 'Success'; data: T } =>
  ad.type === 'Success';

export const isFailure = <T, E>(ad: AsyncData<T, E>): ad is { type: 'Failure'; error: E } =>
  ad.type === 'Failure';

// Constructors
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

// Utility functions
export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R
) => (ad: AsyncData<T, E>): R => {
  switch (ad.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(ad.data);
    case 'Failure':
      return onFailure(ad.error);
  }
};

export const map = <T, E, U>(f: (data: T) => U) => (ad: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(ad)) {
    return success(f(ad.data));
  }
  return ad as AsyncData<U, E>;
};

export const mapError = <T, E, F>(f: (error: E) => F) => (ad: AsyncData<T, E>): AsyncData<T, F> => {
  if (isFailure(ad)) {
    return failure(f(ad.error));
  }
  return ad as AsyncData<T, F>;
};

export const flatMap = <T, E, U>(f: (data: T) => AsyncData<U, E>) => (
  ad: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(ad)) {
    return f(ad.data);
  }
  return ad as AsyncData<U, E>;
};

export const getOrElse = <T, E>(defaultValue: T) => (ad: AsyncData<T, E>): T => {
  if (isSuccess(ad)) {
    return ad.data;
  }
  return defaultValue;
};

export const toMaybe = <T, E>(ad: AsyncData<T, E>): T | null => {
  if (isSuccess(ad)) {
    return ad.data;
  }
  return null;
};
