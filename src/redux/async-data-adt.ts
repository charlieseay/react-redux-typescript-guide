import { Action, Reducer } from 'redux';

// Algebraic Data Type for modeling async data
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

// Pattern matching / fold function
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

export const getOrElse = <T, E>(defaultValue: T) => (asyncData: AsyncData<T, E>): T =>
  isSuccess(asyncData) ? asyncData.data : defaultValue;

export const map = <T, E, U>(f: (data: T) => U) => (asyncData: AsyncData<T, E>): AsyncData<U, E> =>
  isSuccess(asyncData) ? success(f(asyncData.data)) : (asyncData as any);

export const chain = <T, E, U>(f: (data: T) => AsyncData<U, E>) => (asyncData: AsyncData<T, E>): AsyncData<U, E> =>
  isSuccess(asyncData) ? f(asyncData.data) : (asyncData as any);

export const mapError = <T, E, F>(f: (error: E) => F) => (asyncData: AsyncData<T, E>): AsyncData<T, F> =>
  isFailure(asyncData) ? failure(f(asyncData.error)) : (asyncData as any);
