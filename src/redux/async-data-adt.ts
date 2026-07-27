import { Reducer } from 'redux';

// Algebraic Data Type for modeling async data
export type RemoteData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: A };

// Constructor functions
export const notAsked = <E, A>(): RemoteData<E, A> => ({
  type: 'NotAsked',
});

export const loading = <E, A>(): RemoteData<E, A> => ({
  type: 'Loading',
});

export const failure = <E, A>(error: E): RemoteData<E, A> => ({
  type: 'Failure',
  error,
});

export const success = <E, A>(data: A): RemoteData<E, A> => ({
  type: 'Success',
  data,
});

// Pattern matching / fold function
export const fold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B
) => (remoteData: RemoteData<E, A>): B => {
  switch (remoteData.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Failure':
      return onFailure(remoteData.error);
    case 'Success':
      return onSuccess(remoteData.data);
    default:
      const _exhaustive: never = remoteData;
      return _exhaustive;
  }
};

// Utility functions
export const isNotAsked = <E, A>(rd: RemoteData<E, A>): rd is { type: 'NotAsked' } =>
  rd.type === 'NotAsked';

export const isLoading = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Loading' } =>
  rd.type === 'Loading';

export const isFailure = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Failure'; error: E } =>
  rd.type === 'Failure';

export const isSuccess = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Success'; data: A } =>
  rd.type === 'Success';

export const map = <E, A, B>(f: (a: A) => B) => (rd: RemoteData<E, A>): RemoteData<E, B> =>
  fold(
    () => notAsked<E, B>(),
    () => loading<E, B>(),
    (error) => failure<E, B>(error),
    (data) => success<E, B>(f(data))
  )(rd);

export const mapError = <E, F, A>(f: (e: E) => F) => (rd: RemoteData<E, A>): RemoteData<F, A> =>
  fold(
    () => notAsked<F, A>(),
    () => loading<F, A>(),
    (error) => failure<F, A>(f(error)),
    (data) => success<F, A>(data)
  )(rd);

export const flatMap = <E, A, B>(f: (a: A) => RemoteData<E, B>) => (
  rd: RemoteData<E, A>
): RemoteData<E, B> =>
  fold(
    () => notAsked<E, B>(),
    () => loading<E, B>(),
    (error) => failure<E, B>(error),
    f
  )(rd);

export const getOrElse = <E, A>(defaultValue: A) => (rd: RemoteData<E, A>): A =>
  fold(
    () => defaultValue,
    () => defaultValue,
    () => defaultValue,
    (data) => data
  )(rd);
