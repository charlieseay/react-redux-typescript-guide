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

// Fold/Pattern matching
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
  }
};

// Map
export const map = <E, A, B>(
  f: (a: A) => B
) => (remoteData: RemoteData<E, A>): RemoteData<E, B> => {
  switch (remoteData.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(remoteData.error);
    case 'Success':
      return success(f(remoteData.data));
  }
};

// FlatMap/Bind
export const flatMap = <E, A, B>(
  f: (a: A) => RemoteData<E, B>
) => (remoteData: RemoteData<E, A>): RemoteData<E, B> => {
  switch (remoteData.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(remoteData.error);
    case 'Success':
      return f(remoteData.data);
  }
};

// MapError
export const mapError = <E, F, A>(
  f: (e: E) => F
) => (remoteData: RemoteData<E, A>): RemoteData<F, A> => {
  switch (remoteData.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Failure':
      return failure(f(remoteData.error));
    case 'Success':
      return success(remoteData.data);
  }
};

// Predicates
export const isNotAsked = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'NotAsked';

export const isLoading = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Loading';

export const isFailure = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Failure';

export const isSuccess = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Success';

// Get value or default
export const getOrElse = <E, A>(defaultValue: A) => (
  remoteData: RemoteData<E, A>
): A => {
  switch (remoteData.type) {
    case 'Success':
      return remoteData.data;
    default:
      return defaultValue;
  }
};

// Get error or undefined
export const getError = <E, A>(remoteData: RemoteData<E, A>): E | undefined =>
  remoteData.type === 'Failure' ? remoteData.error : undefined;
