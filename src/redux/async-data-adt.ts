import { Reducer } from 'redux';

// Algebraic Data Type for async data modeling
export type RemoteData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: A };

// Constructors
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

// Utility functions
export const isNotAsked = <E, A>(rd: RemoteData<E, A>): rd is { type: 'NotAsked' } =>
  rd.type === 'NotAsked';

export const isLoading = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Loading' } =>
  rd.type === 'Loading';

export const isFailure = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Failure'; error: E } =>
  rd.type === 'Failure';

export const isSuccess = <E, A>(rd: RemoteData<E, A>): rd is { type: 'Success'; data: A } =>
  rd.type === 'Success';

// Fold/Pattern matching
export const fold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B
) => (rd: RemoteData<E, A>): B => {
  switch (rd.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Failure':
      return onFailure(rd.error);
    case 'Success':
      return onSuccess(rd.data);
  }
};

// Map
export const map = <E, A, B>(f: (a: A) => B) => (rd: RemoteData<E, A>): RemoteData<E, B> => {
  if (isSuccess(rd)) {
    return success(f(rd.data));
  }
  return rd as RemoteData<E, B>;
};

// Bind/FlatMap
export const bind = <E, A, B>(f: (a: A) => RemoteData<E, B>) => (
  rd: RemoteData<E, A>
): RemoteData<E, B> => {
  if (isSuccess(rd)) {
    return f(rd.data);
  }
  return rd as RemoteData<E, B>;
};

// GetOrElse
export const getOrElse = <E, A>(defaultValue: A) => (rd: RemoteData<E, A>): A => {
  if (isSuccess(rd)) {
    return rd.data;
  }
  return defaultValue;
};

// MapError
export const mapError = <E, F, A>(f: (e: E) => F) => (rd: RemoteData<E, A>): RemoteData<F, A> => {
  if (isFailure(rd)) {
    return failure(f(rd.error));
  }
  return rd as RemoteData<F, A>;
};
