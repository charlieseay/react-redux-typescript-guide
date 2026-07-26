import { AsyncDataState } from './async-data-reducer';
import { AsyncData, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';

export const selectAsyncData = <T, E>(
  state: AsyncDataState<T, E>
): AsyncData<T, E> => state.data;

export const selectIsLoading = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isLoading(state.data);

export const selectIsSuccess = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isSuccess(state.data);

export const selectIsFailure = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isFailure(state.data);

export const selectIsNotAsked = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isNotAsked(state.data);

export const selectData = <T, E>(
  state: AsyncDataState<T, E>
): T | null => {
  if (isSuccess(state.data)) {
    return state.data.value;
  }
  return null;
};

export const selectError = <T, E>(
  state: AsyncDataState<T, E>
): E | null => {
  if (isFailure(state.data)) {
    return state.data.error;
  }
  return null;
};
