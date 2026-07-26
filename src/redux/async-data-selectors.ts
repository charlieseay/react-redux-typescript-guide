import { AsyncDataState } from './async-data-reducer';
import {
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  toUndefined,
  getOrElse,
} from './async-data-adt';

export const selectAsyncDataIsNotAsked = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isNotAsked(state.data);

export const selectAsyncDataIsLoading = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isLoading(state.data);

export const selectAsyncDataIsSuccess = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isSuccess(state.data);

export const selectAsyncDataIsFailure = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isFailure(state.data);

export const selectAsyncData = <T, E>(
  state: AsyncDataState<T, E>
): T | undefined => toUndefined(state.data);

export const selectAsyncDataOrElse = <T, E>(
  defaultValue: T,
  state: AsyncDataState<T, E>
): T => getOrElse(defaultValue, state.data);

export const selectAsyncDataError = <T, E>(
  state: AsyncDataState<T, E>
): E | undefined => {
  if (isFailure(state.data)) {
    return state.data.error;
  }
  return undefined;
};
