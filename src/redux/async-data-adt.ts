import { Action } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Constructor functions for AsyncData ADT
export const AsyncData = {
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

// Pattern matching / fold function
export const foldAsyncData = <T, E, R>(
  asyncData: AsyncData<T, E>,
  {
    notAsked,
    loading,
    success,
    failure,
  }: {
    notAsked: () => R;
    loading: () => R;
    success: (data: T) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (asyncData.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Success':
      return success(asyncData.data);
    case 'Failure':
      return failure(asyncData.error);
  }
};

// Helper predicates
export const isNotAsked = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'NotAsked' } =>
  asyncData.type === 'NotAsked';

export const isLoading = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Loading' } =>
  asyncData.type === 'Loading';

export const isSuccess = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Success'; data: T } =>
  asyncData.type === 'Success';

export const isFailure = <T, E>(asyncData: AsyncData<T, E>): asyncData is { type: 'Failure'; error: E } =>
  asyncData.type === 'Failure';

// Map function for transforming success data
export const mapAsyncData = <T, U, E>(f: (data: T) => U, asyncData: AsyncData<T, E>): AsyncData<U, E> => {
  if (isSuccess(asyncData)) {
    return AsyncData.success(f(asyncData.data));
  }
  return asyncData as AsyncData<U, E>;
};

// Bind/flatMap function for chaining async operations
export const bindAsyncData = <T, U, E>(
  f: (data: T) => AsyncData<U, E>,
  asyncData: AsyncData<T, E>
): AsyncData<U, E> => {
  if (isSuccess(asyncData)) {
    return f(asyncData.data);
  }
  return asyncData as AsyncData<U, E>;
};

// Get data or default value
export const getAsyncDataOrElse = <T, E>(defaultValue: T, asyncData: AsyncData<T, E>): T => {
  if (isSuccess(asyncData)) {
    return asyncData.data;
  }
  return defaultValue;
};
