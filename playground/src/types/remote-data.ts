/**
 * RemoteData - A type for modeling asynchronous data
 * 
 * This ADT (Algebraic Data Type) represents the four possible states of async data:
 * - NotAsked: Initial state, no request has been made
 * - Loading: Request is in progress
 * - Failure: Request failed with an error
 * - Success: Request succeeded with data
 */

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({ type: 'NotAsked' });

export const loading = <E, D>(): RemoteData<E, D> => ({ type: 'Loading' });

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'NotAsked' } => rd.type === 'NotAsked';

export const isLoading = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'Loading' } => rd.type === 'Loading';

export const isFailure = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'Failure'; error: E } => rd.type === 'Failure';

export const isSuccess = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'Success'; data: D } => rd.type === 'Success';

// Utility functions
export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D =>
  isSuccess(rd) ? rd.data : defaultValue;

export const map = <E, D, R>(
  rd: RemoteData<E, D>,
  fn: (data: D) => R
): RemoteData<E, R> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, R>;
};

export const mapError = <E, D, R>(
  rd: RemoteData<E, D>,
  fn: (error: E) => R
): RemoteData<R, D> => {
  if (isFailure(rd)) {
    return failure(fn(rd.error));
  }
  return rd as RemoteData<R, D>;
};

export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (rd.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Failure':
      return handlers.failure(rd.error);
    case 'Success':
      return handlers.success(rd.data);
  }
};

export const chain = <E, D, R>(
  rd: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, R>
): RemoteData<E, R> => {
  if (isSuccess(rd)) {
    return fn(rd.data);
  }
  return rd as RemoteData<E, R>;
};

export const combineRemoteData = <E, D1, D2, R>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>,
  fn: (d1: D1, d2: D2) => R
): RemoteData<E, R> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success(fn(rd1.data, rd2.data));
  }
  if (isFailure(rd1)) return rd1 as RemoteData<E, R>;
  if (isFailure(rd2)) return rd2 as RemoteData<E, R>;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  return notAsked();
};

// Refreshable data variant that keeps previous data during refresh
export type RefreshableData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading'; previous?: D }
  | { type: 'Failure'; error: E; previous?: D }
  | { type: 'Success'; data: D };

export const refreshing = <E, D>(previous?: D): RefreshableData<E, D> => ({
  type: 'Loading',
  previous,
});

export const refreshFailure = <E, D>(
  error: E,
  previous?: D
): RefreshableData<E, D> => ({
  type: 'Failure',
  error,
  previous,
});
