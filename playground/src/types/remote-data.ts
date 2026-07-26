// RemoteData ADT for modelling async data states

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
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NOT_ASKED' } =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'LOADING' } =>
  rd.type === 'LOADING';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'SUCCESS'; data: D } =>
  rd.type === 'SUCCESS';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'FAILURE'; error: E } =>
  rd.type === 'FAILURE';

// Utility functions
export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D =>
  isSuccess(rd) ? rd.data : defaultValue;

export const map = <E, D, R>(rd: RemoteData<E, D>, fn: (data: D) => R): RemoteData<E, R> => {
  if (isSuccess(rd)) {
    return success(fn(rd.data));
  }
  return rd as RemoteData<E, R>;
};

export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    success: (data: D) => R;
    failure: (error: E) => R;
  }
): R => {
  switch (rd.type) {
    case 'NOT_ASKED':
      return patterns.notAsked();
    case 'LOADING':
      return patterns.loading();
    case 'SUCCESS':
      return patterns.success(rd.data);
    case 'FAILURE':
      return patterns.failure(rd.error);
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
