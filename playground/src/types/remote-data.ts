export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };

// Helper constructors
export const RemoteData = {
  notAsked: <E, D>(): RemoteData<E, D> => ({ type: 'NOT_ASKED' }),
  loading: <E, D>(): RemoteData<E, D> => ({ type: 'LOADING' }),
  failure: <E, D>(error: E): RemoteData<E, D> => ({ type: 'FAILURE', error }),
  success: <E, D>(data: D): RemoteData<E, D> => ({ type: 'SUCCESS', data }),
};

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NOT_ASKED' } =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'LOADING' } =>
  rd.type === 'LOADING';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'FAILURE'; error: E } =>
  rd.type === 'FAILURE';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'SUCCESS'; data: D } =>
  rd.type === 'SUCCESS';

// Utility functions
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

export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (rd.type === 'SUCCESS') {
    return RemoteData.success(fn(rd.data));
  }
  return rd as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  rd: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (rd.type === 'FAILURE') {
    return RemoteData.failure(fn(rd.error));
  }
  return rd as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D => {
  return rd.type === 'SUCCESS' ? rd.data : defaultValue;
};

export const getOrNull = <E, D>(rd: RemoteData<E, D>): D | null => {
  return rd.type === 'SUCCESS' ? rd.data : null;
};

export const chain = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, D2>
): RemoteData<E, D2> => {
  if (rd.type === 'SUCCESS') {
    return fn(rd.data);
  }
  return rd as RemoteData<E, D2>;
};

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): RemoteData<E, [D1, D2]> => {
  if (rd1.type === 'FAILURE') return rd1;
  if (rd2.type === 'FAILURE') return rd2;
  if (rd1.type === 'LOADING' || rd2.type === 'LOADING') {
    return RemoteData.loading();
  }
  if (rd1.type === 'SUCCESS' && rd2.type === 'SUCCESS') {
    return RemoteData.success([rd1.data, rd2.data]);
  }
  return RemoteData.notAsked();
};
