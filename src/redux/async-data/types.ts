import { Either } from 'fp-ts/lib/Either';

/**
 * Algebraic Data Type for modeling async data states
 * Represents the four possible states of an async operation:
 * - NotAsked: Initial state, no request has been made
 * - Loading: Request is in progress
 * - Failure: Request failed with an error
 * - Success: Request succeeded with data
 */
export type AsyncData<E, A> =
  | { readonly type: 'NotAsked' }
  | { readonly type: 'Loading' }
  | { readonly type: 'Failure'; readonly error: E }
  | { readonly type: 'Success'; readonly data: A };

/**
 * Type guards for AsyncData
 */
export const isNotAsked = <E, A>(ad: AsyncData<E, A>): ad is { type: 'NotAsked' } =>
  ad.type === 'NotAsked';

export const isLoading = <E, A>(ad: AsyncData<E, A>): ad is { type: 'Loading' } =>
  ad.type === 'Loading';

export const isFailure = <E, A>(ad: AsyncData<E, A>): ad is { type: 'Failure'; error: E } =>
  ad.type === 'Failure';

export const isSuccess = <E, A>(ad: AsyncData<E, A>): ad is { type: 'Success'; data: A } =>
  ad.type === 'Success';

/**
 * Constructors for AsyncData
 */
export const notAsked = <E, A>(): AsyncData<E, A> => ({ type: 'NotAsked' });

export const loading = <E, A>(): AsyncData<E, A> => ({ type: 'Loading' });

export const failure = <E, A>(error: E): AsyncData<E, A> => ({
  type: 'Failure',
  error,
});

export const success = <E, A>(data: A): AsyncData<E, A> => ({
  type: 'Success',
  data,
});

/**
 * Fold/Pattern matching for AsyncData
 */
export const fold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B
) => (ad: AsyncData<E, A>): B => {
  switch (ad.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Failure':
      return onFailure(ad.error);
    case 'Success':
      return onSuccess(ad.data);
  }
};

/**
 * Map over the success value
 */
export const map = <E, A, B>(f: (a: A) => B) => (ad: AsyncData<E, A>): AsyncData<E, B> =>
  fold(
    () => notAsked<E, B>(),
    () => loading<E, B>(),
    (e) => failure<E, B>(e),
    (a) => success<E, B>(f(a))
  )(ad);

/**
 * FlatMap/Chain for AsyncData
 */
export const chain = <E, A, B>(f: (a: A) => AsyncData<E, B>) => (
  ad: AsyncData<E, A>
): AsyncData<E, B> =>
  fold(
    () => notAsked<E, B>(),
    () => loading<E, B>(),
    (e) => failure<E, B>(e),
    f
  )(ad);

/**
 * Get the data if in Success state, otherwise return default
 */
export const getOrElse = <E, A>(defaultValue: A) => (ad: AsyncData<E, A>): A =>
  fold(
    () => defaultValue,
    () => defaultValue,
    () => defaultValue,
    (a) => a
  )(ad);

/**
 * Convert AsyncData to Either for compatibility
 */
export const toEither = <E, A>(ad: AsyncData<E, A>): Either<E, A> => {
  switch (ad.type) {
    case 'Success':
      return { _tag: 'Right', right: ad.data };
    case 'Failure':
      return { _tag: 'Left', left: ad.error };
    default:
      throw new Error(`Cannot convert ${ad.type} state to Either`);
  }
};
