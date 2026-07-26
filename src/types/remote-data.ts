/**
 * Remote Data ADT for modeling async data states
 * Based on the RemoteData pattern from Elm
 */

export type RemoteData<E, D> =
  | NotAsked
  | Loading
  | Failure<E>
  | Success<D>;

export interface NotAsked {
  readonly type: 'NotAsked';
}

export interface Loading {
  readonly type: 'Loading';
}

export interface Failure<E> {
  readonly type: 'Failure';
  readonly error: E;
}

export interface Success<D> {
  readonly type: 'Success';
  readonly data: D;
}

// Constructors
export const notAsked = (): NotAsked => ({
  type: 'NotAsked',
});

export const loading = (): Loading => ({
  type: 'Loading',
});

export const failure = <E>(error: E): Failure<E> => ({
  type: 'Failure',
  error,
});

export const success = <D>(data: D): Success<D> => ({
  type: 'Success',
  data,
});

// Type Guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is NotAsked => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Loading => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Failure<E> => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is Success<D> => remoteData.type === 'Success';

// Utility Functions
export const map = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return defaultValue;
};

export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    onNotAsked: () => R;
    onLoading: () => R;
    onFailure: (error: E) => R;
    onSuccess: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.onNotAsked();
    case 'Loading':
      return handlers.onLoading();
    case 'Failure':
      return handlers.onFailure(remoteData.error);
    case 'Success':
      return handlers.onSuccess(remoteData.data);
  }
};

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isFailure(rd1)) return rd1;
  if (isFailure(rd2)) return rd2;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  if (isNotAsked(rd1) || isNotAsked(rd2)) return notAsked();
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return notAsked();
};

export const chain = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, D2>
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return fn(remoteData.data);
  }
  return remoteData as RemoteData<E, D2>;
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  if (isSuccess(remoteData)) {
    return remoteData.data;
  }
  return null;
};

export const fromNullable = <D>(
  data: D | null | undefined
): RemoteData<never, D> => {
  if (data === null || data === undefined) {
    return notAsked();
  }
  return success(data);
};
