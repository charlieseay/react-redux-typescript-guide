/**
 * RemoteData ADT for modelling async data states
 * Inspired by Elm's RemoteData pattern
 */

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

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
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

// Utility functions
export const map = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => R
): RemoteData<E, R> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, R>;
};

export const mapError = <E, D, R>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => R
): RemoteData<R, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<R, D>;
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
  patterns: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(remoteData.error);
    case 'Success':
      return patterns.success(remoteData.data);
  }
};

export const combine2 = <E, A, B>(
  a: RemoteData<E, A>,
  b: RemoteData<E, B>
): RemoteData<E, [A, B]> => {
  if (isFailure(a)) return a;
  if (isFailure(b)) return b;
  if (isLoading(a) || isLoading(b)) return loading();
  if (isSuccess(a) && isSuccess(b)) {
    return success([a.data, b.data]);
  }
  return notAsked();
};

export const combineAll = <E, D>(
  remoteDataArray: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const failureItem = remoteDataArray.find(isFailure);
  if (failureItem && isFailure(failureItem)) {
    return failure(failureItem.error);
  }

  const hasLoading = remoteDataArray.some(isLoading);
  if (hasLoading) return loading();

  const allSuccess = remoteDataArray.every(isSuccess);
  if (allSuccess) {
    return success(
      remoteDataArray.map((rd) => (rd as { type: 'Success'; data: D }).data)
    );
  }

  return notAsked();
};
