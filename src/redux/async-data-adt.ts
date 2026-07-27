import { Action } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; payload: T }
  | { type: 'Failure'; error: E };

// Factory functions for creating AsyncData instances
export const asyncData = {
  notAsked: <T, E = string>(): AsyncData<T, E> => ({
    type: 'NotAsked',
  }),

  loading: <T, E = string>(): AsyncData<T, E> => ({
    type: 'Loading',
  }),

  success: <T, E = string>(payload: T): AsyncData<T, E> => ({
    type: 'Success',
    payload,
  }),

  failure: <T, E = string>(error: E): AsyncData<T, E> => ({
    type: 'Failure',
    error,
  }),
};

// Type guards for pattern matching
export const isNotAsked = <T, E>(data: AsyncData<T, E>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <T, E>(data: AsyncData<T, E>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'Success'; payload: T } => data.type === 'Success';

export const isFailure = <T, E>(
  data: AsyncData<T, E>
): data is { type: 'Failure'; error: E } => data.type === 'Failure';

// Utility functions for working with AsyncData
export const getAsyncDataValue = <T, E>(data: AsyncData<T, E>): T | null => {
  if (isSuccess(data)) {
    return data.payload;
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

export const isAsyncDataSettled = <T, E>(data: AsyncData<T, E>): boolean =>
  isSuccess(data) || isFailure(data);

// Fold/Match function for exhaustive pattern matching
export const foldAsyncData = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (payload: T) => R,
  onFailure: (error: E) => R
) => (data: AsyncData<T, E>): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.payload);
    case 'Failure':
      return onFailure(data.error);
    default:
      const _exhaustive: never = data;
      return _exhaustive;
  }
};

// Map function for transforming success values
export const mapAsyncData = <T, U, E>(f: (value: T) => U) => (
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return asyncData.success(f(data.payload));
  }
  return data as AsyncData<U, E>;
};

// Chain/FlatMap function for composing async operations
export const chainAsyncData = <T, U, E>(f: (value: T) => AsyncData<U, E>) => (
  data: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(data)) {
    return f(data.payload);
  }
  return data as AsyncData<U, E>;
};
