import { Action } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Factory functions for creating AsyncData instances
export const asyncData = {
  notAsked: <T, E = string>(): AsyncData<T, E> => ({
    type: 'NotAsked',
  }),

  loading: <T, E = string>(): AsyncData<T, E> => ({
    type: 'Loading',
  }),

  success: <T, E = string>(data: T): AsyncData<T, E> => ({
    type: 'Success',
    data,
  }),

  failure: <T, E = string>(error: E): AsyncData<T, E> => ({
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
export const getAsyncDataValue = <T, E>(data: AsyncData<T, E>): T | null => {
  if (isSuccess(data)) {
    return data.data;
  }
  return null;
};

export const getAsyncDataError = <T, E>(data: AsyncData<T, E>): E | null => {
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const isAsyncDataPending = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data) || isNotAsked(data);

export const mapAsyncData = <T, U, E>(
  data: AsyncData<T, E>,
  fn: (value: T) => U
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return asyncData.success(fn(data.data));
  }
  return data as AsyncData<U, E>;
};

export const flatMapAsyncData = <T, U, E>(
  data: AsyncData<T, E>,
  fn: (value: T) => AsyncData<U, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};

export const foldAsyncData = <T, E, R>(
  data: AsyncData<T, E>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (value: T) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (data.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Success':
      return handlers.success(data.data);
    case 'Failure':
      return handlers.failure(data.error);
  }
};
