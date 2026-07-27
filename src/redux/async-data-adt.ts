import { Reducer } from 'redux';

// Algebraic Data Type for modeling async data
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Constructor functions
export const AsyncData = {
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

export const isAsyncDataLoading = <T, E>(data: AsyncData<T, E>): boolean =>
  isLoading(data);

export const hasAsyncDataFailed = <T, E>(data: AsyncData<T, E>): boolean =>
  isFailure(data);

// Fold/Match pattern for exhaustive handling
export const foldAsyncData = <T, E, R>(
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

// Map function for transforming success values
export const mapAsyncData = <T, U, E>(
  fn: (data: T) => U,
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return AsyncData.success(fn(data.data));
  }
  return data as AsyncData<U, E>;
};

// FlatMap function for chaining async operations
export const flatMapAsyncData = <T, U, E>(
  fn: (data: T) => AsyncData<U, E>,
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as AsyncData<U, E>;
};
