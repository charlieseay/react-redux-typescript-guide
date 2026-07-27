// Remote Data ADT for modeling async operations
// Based on Elm's RemoteData pattern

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

// Utility functions for working with RemoteData

/**
 * Pattern matching for RemoteData
 * Ensures all cases are handled
 */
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

/**
 * Map over the success value
 */
export const map = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, D2>;
};

/**
 * Map over the error value
 */
export const mapError = <E, E2, D>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<E2, D>;
};

/**
 * Chain/flatMap for RemoteData
 */
export const chain = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, D2>
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return fn(remoteData.data);
  }
  return remoteData as RemoteData<E, D2>;
};

/**
 * Get the data or return a default value
 */
export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

/**
 * Get the data or return undefined
 */
export const toUndefined = <E, D>(
  remoteData: RemoteData<E, D>
): D | undefined => {
  return isSuccess(remoteData) ? remoteData.data : undefined;
};

/**
 * Get the data or return null
 */
export const toNull = <E, D>(remoteData: RemoteData<E, D>): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};

/**
 * Combine two RemoteData values
 */
export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }

  if (isFailure(rd1)) return rd1 as RemoteData<E, [D1, D2]>;
  if (isFailure(rd2)) return rd2 as RemoteData<E, [D1, D2]>;

  if (isLoading(rd1) || isLoading(rd2)) {
    return loading();
  }

  return notAsked();
};

/**
 * Check if RemoteData has been loaded (success or failure)
 */
export const isLoaded = <E, D>(remoteData: RemoteData<E, D>): boolean => {
  return isSuccess(remoteData) || isFailure(remoteData);
};

/**
 * Refresh: convert success/failure back to loading
 */
export const refresh = <E, D>(remoteData: RemoteData<E, D>): RemoteData<E, D> => {
  if (isLoaded(remoteData)) {
    return loading();
  }
  return remoteData;
};
