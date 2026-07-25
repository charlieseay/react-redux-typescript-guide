/**
 * RemoteData ADT for modelling async data states
 * Inspired by Elm's RemoteData pattern
 */

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NOT_ASKED',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'LOADING',
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'FAILURE',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'SUCCESS',
  data,
});

// Type guards
export const isNotAsked = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'NOT_ASKED' } => rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'LOADING' } => rd.type === 'LOADING';

export const isFailure = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'FAILURE'; error: E } => rd.type === 'FAILURE';

export const isSuccess = <E, D>(
  rd: RemoteData<E, D>
): rd is { type: 'SUCCESS'; data: D } => rd.type === 'SUCCESS';

// Utility functions
export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  rd: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(rd)) {
    return failure(fn(rd.error));
  }
  return rd as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D => {
  if (isSuccess(rd)) {
    return rd.data;
  }
  return defaultValue;
};

export const getOrNull = <E, D>(rd: RemoteData<E, D>): D | null => {
  if (isSuccess(rd)) {
    return rd.data;
  }
  return null;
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
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'FAILURE':
      return handlers.failure(rd.error);
    case 'SUCCESS':
      return handlers.success(rd.data);
  }
};

export const chain = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, D2>
): RemoteData<E, D2> => {
  if (isSuccess(rd)) {
    return fn(rd.data);
  }
  return rd as RemoteData<E, D2>;
};

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];

  for (const rd of remoteDataList) {
    if (rd.type === 'NOT_ASKED') {
      return notAsked();
    }
    if (rd.type === 'LOADING') {
      return loading();
    }
    if (rd.type === 'FAILURE') {
      return failure(rd.error);
    }
    results.push(rd.data);
  }

  return success(results);
};

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isNotAsked(rd1) || isNotAsked(rd2)) {
    return notAsked();
  }
  if (isLoading(rd1) || isLoading(rd2)) {
    return loading();
  }
  if (isFailure(rd1)) {
    return failure(rd1.error);
  }
  if (isFailure(rd2)) {
    return failure(rd2.error);
  }
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return notAsked();
};
