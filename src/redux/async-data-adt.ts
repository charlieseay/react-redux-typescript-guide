import { Action } from 'redux';

// Algebraic Data Type for modeling async data states
export type AsyncData<T, E = string> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; payload: T }
  | { type: 'Failure'; error: E };

// Constructor functions
export const notAsked = <T, E = string>(): AsyncData<T, E> => ({
  type: 'NotAsked',
});

export const loading = <T, E = string>(): AsyncData<T, E> => ({
  type: 'Loading',
});

export const success = <T, E = string>(payload: T): AsyncData<T, E> => ({
  type: 'Success',
  payload,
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

export const isSuccess = <T, E>(data: AsyncData<T, E>): data is { type: 'Success'; payload: T } =>
  data.type === 'Success';

export const isFailure = <T, E>(data: AsyncData<T, E>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';

// Utility functions
export const getOrElse = <T, E>(defaultValue: T, data: AsyncData<T, E>): T =>
  isSuccess(data) ? data.payload : defaultValue;

export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (payload: T) => R,
  onFailure: (error: E) => R,
  data: AsyncData<T, E>
): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.payload);
    case 'Failure':
      return onFailure(data.error);
  }
};

export const map = <T, E, U>(fn: (value: T) => U, data: AsyncData<T, E>): AsyncData<U, E> =>
  isSuccess(data) ? success(fn(data.payload)) : (data as AsyncData<U, E>);

export const mapError = <T, E, F>(fn: (error: E) => F, data: AsyncData<T, E>): AsyncData<T, F> =>
  isFailure(data) ? failure(fn(data.error)) : (data as AsyncData<T, F>);

export const flatMap = <T, E, U>(
  fn: (value: T) => AsyncData<U, E>,
  data: AsyncData<T, E>
): AsyncData<U, E> => (isSuccess(data) ? fn(data.payload) : (data as AsyncData<U, E>));

export const bimap = <T, E, U, F>(
  onSuccess: (value: T) => U,
  onFailure: (error: E) => F,
  data: AsyncData<T, E>
): AsyncData<U, F> => {
  if (isSuccess(data)) {
    return success(onSuccess(data.payload));
  } else if (isFailure(data)) {
    return failure(onFailure(data.error));
  }
  return data as AsyncData<U, F>;
};
