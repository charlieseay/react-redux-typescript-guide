import { Action } from 'redux';

// Algebraic Data Type for async data modeling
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

// Pattern matching helper
export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R
) => (asyncData: AsyncData<T, E>): R => {
  switch (asyncData.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(asyncData.data);
    case 'Failure':
      return onFailure(asyncData.error);
  }
};

// Utility functions
export const isNotAsked = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'NotAsked' } =>
  asyncData.type === 'NotAsked';

export const isLoading = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Loading' } =>
  asyncData.type === 'Loading';

export const isSuccess = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Success'; data: T } =>
  asyncData.type === 'Success';

export const isFailure = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Failure'; error: E } =>
  asyncData.type === 'Failure';

export const getData = <T, E>(asyncData: AsyncData<T, E>): T | null =>
  isSuccess(asyncData) ? asyncData.data : null;

export const getError = <T, E>(asyncData: AsyncData<T, E>): E | null =>
  isFailure(asyncData) ? asyncData.error : null;

export const map = <T, U, E>(f: (data: T) => U) => (asyncData: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(asyncData)) {
    return success(f(asyncData.data));
  }
  return asyncData as AsyncData<U, E>;
};

export const chain = <T, U, E>(f: (data: T) => AsyncData<U, E>) => (asyncData: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(asyncData)) {
    return f(asyncData.data);
  }
  return asyncData as AsyncData<U, E>;
};

export const mapError = <T, E, F>(f: (error: E) => F) => (asyncData: AsyncData<T, E>): AsyncData<T, F> => {
  if (isFailure(asyncData)) {
    return failure(f(asyncData.error));
  }
  return asyncData as AsyncData<T, F>;
};
