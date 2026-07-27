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
      const exhaustiveCheck: never = remoteData;
      throw new Error(`Unhandled case: ${exhaustiveCheck}`);
  }
};

// Map function for transforming success value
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
      const exhaustiveCheck: never = remoteData;
      throw new Error(`Unhandled case: ${exhaustiveCheck}`);
  }
};

// FlatMap function for chaining async operations
export const flatMap = <E, A, B>(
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
      const exhaustiveCheck: never = remoteData;
      throw new Error(`Unhandled case: ${exhaustiveCheck}`);
  }
};

// Utility to check state
export const isNotAsked = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'NotAsked';

export const isLoading = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Loading';

export const isFailure = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Failure';

export const isSuccess = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  remoteData.type === 'Success';

// Get data or default value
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
