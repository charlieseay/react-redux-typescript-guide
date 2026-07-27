import { AsyncDataState } from './async-data-reducer';
import {
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getAsyncDataValue,
  getAsyncDataError,
  foldAsyncData,
} from './async-data-adt';

export const selectAsyncData = <T, E>(
  state: AsyncDataState<T, E>
) => state.data;

export const selectAsyncDataValue = <T, E>(
  state: AsyncDataState<T, E>
): T | null => getAsyncDataValue(state.data);

export const selectAsyncDataError = <T, E>(
  state: AsyncDataState<T, E>
): E | null => getAsyncDataError(state.data);

export const selectIsAsyncDataNotAsked = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isNotAsked(state.data);

export const selectIsAsyncDataLoading = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isLoading(state.data);

export const selectIsAsyncDataSuccess = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isSuccess(state.data);

export const selectIsAsyncDataFailure = <T, E>(
  state: AsyncDataState<T, E>
): boolean => isFailure(state.data);

export const selectAsyncDataFold = <T, E, R>(
  state: AsyncDataState<T, E>,
  onNotAsked: () => R,
  onLoading: () => R,
  onSuccess: (value: T) => R,
  onFailure: (error: E) => R
): R => foldAsyncData(state.data, onNotAsked, onLoading, onSuccess, onFailure);
