import { AsyncData, foldAsyncData, isSuccess, isLoading, isFailure } from './async-data-adt';

export interface RootState {
  [key: string]: any;
}

// Generic selector for async data
export const selectAsyncData = <T, E>(
  state: RootState,
  path: string
): AsyncData<T, E> => {
  const keys = path.split('.');
  let value: any = state;
  for (const key of keys) {
    value = value?.[key];
  }
  return value || AsyncData.notAsked();
};

// Selector for data or null
export const selectAsyncDataOrNull = <T, E>(
  state: RootState,
  path: string
): T | null => {
  const asyncData = selectAsyncData<T, E>(state, path);
  return foldAsyncData(asyncData, {
    notAsked: () => null,
    loading: () => null,
    success: (data) => data,
    failure: () => null,
  });
};

// Selector for loading state
export const selectAsyncDataIsLoading = <T, E>(
  state: RootState,
  path: string
): boolean => {
  const asyncData = selectAsyncData<T, E>(state, path);
  return isLoading(asyncData);
};

// Selector for error state
export const selectAsyncDataError = <T, E>(
  state: RootState,
  path: string
): E | null => {
  const asyncData = selectAsyncData<T, E>(state, path);
  return foldAsyncData(asyncData, {
    notAsked: () => null,
    loading: () => null,
    success: () => null,
    failure: (error) => error,
  });
};

// Selector for checking if data is ready
export const selectAsyncDataIsReady = <T, E>(
  state: RootState,
  path: string
): boolean => {
  const asyncData = selectAsyncData<T, E>(state, path);
  return isSuccess(asyncData);
};

// Selector for checking if there's an error
export const selectAsyncDataHasError = <T, E>(
  state: RootState,
  path: string
): boolean => {
  const asyncData = selectAsyncData<T, E>(state, path);
  return isFailure(asyncData);
};
