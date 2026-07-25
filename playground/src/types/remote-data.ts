export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; data: D }
  | { type: 'Failure'; error: E };

// Constructor functions
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

// Utility functions
export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return handlers.notAsked();
    case 'Loading':
      return handlers.loading();
    case 'Success':
      return handlers.success(remoteData.data);
    case 'Failure':
      return handlers.failure(remoteData.error);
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

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (isFailure(rd1)) return rd1;
  if (isFailure(rd2)) return rd2;
  if (isLoading(rd1) || isLoading(rd2)) return loading();
  if (isSuccess(rd1) && isSuccess(rd2)) {
    return success([rd1.data, rd2.data]);
  }
  return notAsked();
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};
