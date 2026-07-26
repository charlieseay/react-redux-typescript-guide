import { Action, Dispatch } from 'redux';

// Algebraic Data Type for modeling async data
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
export const getOrElse = <T, E>(defaultValue: T, ad: AsyncData<T, E>): T =>
  isSuccess(ad) ? ad.data : defaultValue;

export const map = <T, U, E>(fn: (data: T) => U, ad: AsyncData<T, E>): AsyncData<U, E> =>
  isSuccess(ad) ? success(fn(ad.data)) : (ad as any);

export const flatMap = <T, U, E>(
  fn: (data: T) => AsyncData<U, E>,
  ad: AsyncData<T, E>
): AsyncData<U, E> => (isSuccess(ad) ? fn(ad.data) : (ad as any));

export const mapError = <T, E, F>(fn: (error: E) => F, ad: AsyncData<T, E>): AsyncData<T, F> =>
  isFailure(ad) ? failure(fn(ad.error)) : (ad as any);

export const fold = <T, E, R>(
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (data: T) => R,
  onFailure: (error: E) => R,
  ad: AsyncData<T, E>
): R => {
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

export const isLoaded = <T, E>(ad: AsyncData<T, E>): boolean =>
  isSuccess(ad) || isFailure(ad);

export const isPending = <T, E>(ad: AsyncData<T, E>): boolean =>
  isLoading(ad);
