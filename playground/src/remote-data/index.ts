// RemoteData ADT Implementation

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: D }
  | { type: 'FAILURE'; error: E };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NOT_ASKED',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'LOADING',
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'SUCCESS',
  data,
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'FAILURE',
  error,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NOT_ASKED' } => remoteData.type === 'NOT_ASKED';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'LOADING' } => remoteData.type === 'LOADING';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'SUCCESS'; data: D } => remoteData.type === 'SUCCESS';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'FAILURE'; error: E } => remoteData.type === 'FAILURE';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'SUCCESS':
      return patterns.success(remoteData.data);
    case 'FAILURE':
      return patterns.failure(remoteData.error);
  }
};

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
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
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

export const sequence = <E, D>(
  remoteDataList: RemoteData<E, D>[]
): RemoteData<E, D[]> => {
  const results: D[] = [];

  for (const rd of remoteDataList) {
    if (isNotAsked(rd)) {
      return notAsked();
    }
    if (isLoading(rd)) {
      return loading();
    }
    if (isFailure(rd)) {
      return failure(rd.error);
    }
    if (isSuccess(rd)) {
      results.push(rd.data);
    }
  }

  return success(results);
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};

export const fromNullable = <E, D>(
  value: D | null | undefined,
  error: E
): RemoteData<E, D> => {
  return value != null ? success(value) : failure(error);
};
