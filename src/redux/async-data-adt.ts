import { Reducer } from 'redux';

// Algebraic Data Type for async data modeling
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

// Type guards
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
    default:
      const _exhaustive: never = rd;
      return _exhaustive;
  }
};

// Map operations
export const map = <E, A, B>(f: (a: A) => B) => (rd: RemoteData<E, A>): RemoteData<E, B> => {
  switch (rd.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(rd.error);
    case 'Success':
      return success(f(rd.data));
    default:
      const _exhaustive: never = rd;
      return _exhaustive;
  }
};

export const mapError = <E, A, F>(f: (e: E) => F) => (rd: RemoteData<E, A>): RemoteData<F, A> => {
  switch (rd.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(f(rd.error));
    case 'Success':
      return success(rd.data);
    default:
      const _exhaustive: never = rd;
      return _exhaustive;
  }
};

// FlatMap/Chain
export const chain = <E, A, B>(f: (a: A) => RemoteData<E, B>) => (
  rd: RemoteData<E, A>
): RemoteData<E, B> => {
  switch (rd.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(rd.error);
    case 'Success':
      return f(rd.data);
    default:
      const _exhaustive: never = rd;
      return _exhaustive;
  }
};

// Get or else
export const getOrElse = <E, A>(defaultValue: A) => (rd: RemoteData<E, A>): A => {
  switch (rd.type) {
    case 'Success':
      return rd.data;
    default:
      return defaultValue;
  }
};

// Get error or else
export const getErrorOrElse = <E, A>(defaultError: E) => (rd: RemoteData<E, A>): E | null => {
  switch (rd.type) {
    case 'Failure':
      return rd.error;
    default:
      return null;
  }
};
