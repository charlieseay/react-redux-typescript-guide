import { Action, Dispatch } from 'redux';

// Algebraic Data Type for modelling async data
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Constructor functions
export const asyncData = {
  notAsked: <T, E = Error>(): AsyncData<T, E> => ({
    type: 'NotAsked',
  }),
  loading: <T, E = Error>(): AsyncData<T, E> => ({
    type: 'Loading',
  }),
  success: <T, E = Error>(data: T): AsyncData<T, E> => ({
    type: 'Success',
    data,
  }),
  failure: <T, E = Error>(error: E): AsyncData<T, E> => ({
    type: 'Failure',
    error,
  }),
};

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
  onFailure: (error: E) => R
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

export const map = <T, E, U>(f: (data: T) => U) => (data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return asyncData.success(f(data.data));
  }
  return data as AsyncData<U, E>;
};

export const flatMap = <T, E, U>(
  f: (data: T) => AsyncData<U, E>
) => (data: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return f(data.data);
  }
  return data as AsyncData<U, E>;
};

export const getOrElse = <T, E>(defaultValue: T) => (data: AsyncData<T, E>): T => {
  if (isSuccess(data)) {
    return data.data;
  }
  return defaultValue;
};

export const mapError = <T, E, F>(f: (error: E) => F) => (data: AsyncData<T, E>): AsyncData<T, F> => {
  if (isFailure(data)) {
    return asyncData.failure(f(data.error));
  }
  return data as AsyncData<T, F>;
};
