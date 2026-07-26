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
  onSuccess: (data: A) => B,
  remoteData: RemoteData<E, A>
): B => {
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
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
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

// Map function for transforming success data
export const map = <E, A, B>(
  f: (a: A) => B,
  remoteData: RemoteData<E, A>
): RemoteData<E, B> => {
  if (isSuccess(remoteData)) {
    return success(f(remoteData.data));
  }
  return remoteData as RemoteData<E, B>;
};

// FlatMap function for chaining async operations
export const flatMap = <E, A, B>(
  f: (a: A) => RemoteData<E, B>,
  remoteData: RemoteData<E, A>
): RemoteData<E, B> => {
  if (isSuccess(remoteData)) {
    return f(remoteData.data);
  }
  return remoteData as RemoteData<E, B>;
};

// Get data or return default
export const getOrElse = <E, A>(defaultValue: A, remoteData: RemoteData<E, A>): A => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return defaultValue;
};

// Extract error or return default
export const getErrorOrElse = <E, A>(defaultError: E, remoteData: RemoteData<E, A>): E | null => {
  if (isFailure(remoteData)) {
    return remoteData.error;
  }
  return null;
};
