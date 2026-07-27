import { Reducer } from 'redux';

// Algebraic Data Type for modeling async data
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

// Pattern matching / fold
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
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
  }
};

// Map over success value
export const map = <E, A, B>(
  f: (a: A) => B
) => (remoteData: RemoteData<E, A>): RemoteData<E, B> => {
  switch (remoteData.type) {
    case 'Success':
      return success(f(remoteData.data));
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(remoteData.error);
    default:
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
  }
};

// Map over error value
export const mapError = <E, F, A>(
  f: (e: E) => F
) => (remoteData: RemoteData<E, A>): RemoteData<F, A> => {
  switch (remoteData.type) {
    case 'Failure':
      return failure(f(remoteData.error));
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Success':
      return success(remoteData.data);
    default:
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
  }
};

// FlatMap / Chain
export const chain = <E, A, B>(
  f: (a: A) => RemoteData<E, B>
) => (remoteData: RemoteData<E, A>): RemoteData<E, B> => {
  switch (remoteData.type) {
    case 'Success':
      return f(remoteData.data);
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(remoteData.error);
    default:
      const _exhaustiveCheck: never = remoteData;
      return _exhaustiveCheck;
  }
};

// Predicates
export const isNotAsked = <E, A>(remoteData: RemoteData<E, A>): remoteData is { type: 'NotAsked' } =>
  remoteData.type === 'NotAsked';

export const isLoading = <E, A>(remoteData: RemoteData<E, A>): remoteData is { type: 'Loading' } =>
  remoteData.type === 'Loading';

export const isFailure = <E, A>(remoteData: RemoteData<E, A>): remoteData is { type: 'Failure'; error: E } =>
  remoteData.type === 'Failure';

export const isSuccess = <E, A>(remoteData: RemoteData<E, A>): remoteData is { type: 'Success'; data: A } =>
  remoteData.type === 'Success';

// Get or else
export const getOrElse = <E, A>(defaultValue: A) => (remoteData: RemoteData<E, A>): A => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

// Get error or else
export const getErrorOrElse = <E, A>(defaultError: E) => (remoteData: RemoteData<E, A>): E | null => {
  return isFailure(remoteData) ? remoteData.error : null;
};
