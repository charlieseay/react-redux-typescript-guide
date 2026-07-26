import { Action } from 'redux';

// Algebraic Data Type for modeling async data
export type AsyncData<T, E = Error> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: T }
  | { type: 'Failure'; error: E };

// Constructor functions
export const notAsked = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'NotAsked',
});

export const loading = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'Loading',
});

export const success = <T, E = Error>(data: T): AsyncData<T, E> => ({
  type: 'Success',
  data,
});

export const failure = <T, E = Error>(error: E): AsyncData<T, E> => ({
  type: 'Failure',
  error,
});

// Pattern matching utilities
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

// Map over success value
export const map = <T, U, E>(
  fn: (data: T) => U
) => (asyncData: AsyncData<T, E>): AsyncData<U, E> => {
  switch (asyncData.type) {
    case 'Success':
      return success(fn(asyncData.data));
    default:
      return asyncData as AsyncData<U, E>;
  }
};

// FlatMap for chaining async operations
export const flatMap = <T, U, E>(
  fn: (data: T) => AsyncData<U, E>
) => (asyncData: AsyncData<T, E>): AsyncData<U, E> => {
  switch (asyncData.type) {
    case 'Success':
      return fn(asyncData.data);
    default:
      return asyncData as AsyncData<U, E>;
  }
};

// Get data or default value
export const getOrElse = <T, E>(
  defaultValue: T
) => (asyncData: AsyncData<T, E>): T => {
  switch (asyncData.type) {
    case 'Success':
      return asyncData.data;
    default:
      return defaultValue;
  }
};

// Check if in a specific state
export const isNotAsked = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  asyncData.type === 'NotAsked';

export const isLoading = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  asyncData.type === 'Loading';

export const isSuccess = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  asyncData.type === 'Success';

export const isFailure = <T, E>(asyncData: AsyncData<T, E>): boolean =>
  asyncData.type === 'Failure';
