import { AsyncData, isSuccess, isLoading, isFailure, isNotAsked } from './async-data-adt';

export interface AsyncDataSelectors<T, E = string> {
  selectIsLoading: (state: AsyncData<T, E>) => boolean;
  selectIsSuccess: (state: AsyncData<T, E>) => boolean;
  selectIsFailure: (state: AsyncData<T, E>) => boolean;
  selectIsNotAsked: (state: AsyncData<T, E>) => boolean;
  selectData: (state: AsyncData<T, E>) => T | null;
  selectError: (state: AsyncData<T, E>) => E | null;
}

export const createAsyncDataSelectors = <T, E = string>(): AsyncDataSelectors<T, E> => ({
  selectIsLoading: (state: AsyncData<T, E>) => isLoading(state),
  selectIsSuccess: (state: AsyncData<T, E>) => isSuccess(state),
  selectIsFailure: (state: AsyncData<T, E>) => isFailure(state),
  selectIsNotAsked: (state: AsyncData<T, E>) => isNotAsked(state),
  selectData: (state: AsyncData<T, E>) => (isSuccess(state) ? state.data : null),
  selectError: (state: AsyncData<T, E>) => (isFailure(state) ? state.error : null),
});
