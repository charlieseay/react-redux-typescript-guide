import { AsyncData, isNotAsked, isLoading, isSuccess, isFailure } from './async-data-adt';

// Selector factories
export const selectAsyncData = <T, E>(state: AsyncData<T, E>) => state;

export const selectIsNotAsked = <T, E>(state: AsyncData<T, E>): boolean => isNotAsked(state);

export const selectIsLoading = <T, E>(state: AsyncData<T, E>): boolean => isLoading(state);

export const selectIsSuccess = <T, E>(state: AsyncData<T, E>): boolean => isSuccess(state);

export const selectIsFailure = <T, E>(state: AsyncData<T, E>): boolean => isFailure(state);

export const selectData = <T, E>(state: AsyncData<T, E>): T | null => {
  if (isSuccess(state)) {
    return state.data;
  }
  return null;
};

export const selectError = <T, E>(state: AsyncData<T, E>): E | null => {
  if (isFailure(state)) {
    return state.error;
  }
  return null;
};

export const selectIsLoaded = <T, E>(state: AsyncData<T, E>): boolean =>
  isSuccess(state) || isFailure(state);

export const selectIsPending = <T, E>(state: AsyncData<T, E>): boolean =>
  isLoading(state);
