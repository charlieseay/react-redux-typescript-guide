import { RemoteData, fold, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';

export interface AsyncDataSelectors<E, A> {
  selectIsLoading: (state: { data: RemoteData<E, A> }) => boolean;
  selectIsSuccess: (state: { data: RemoteData<E, A> }) => boolean;
  selectIsFailure: (state: { data: RemoteData<E, A> }) => boolean;
  selectIsNotAsked: (state: { data: RemoteData<E, A> }) => boolean;
  selectData: (state: { data: RemoteData<E, A> }) => A | null;
  selectError: (state: { data: RemoteData<E, A> }) => E | null;
  selectDataOrDefault: (defaultValue: A) => (state: { data: RemoteData<E, A> }) => A;
}

// Selector factory
export const createAsyncDataSelectors = <E, A>(): AsyncDataSelectors<E, A> => ({
  selectIsLoading: (state) => isLoading(state.data),
  selectIsSuccess: (state) => isSuccess(state.data),
  selectIsFailure: (state) => isFailure(state.data),
  selectIsNotAsked: (state) => isNotAsked(state.data),
  selectData: (state) =>
    fold(
      () => null,
      () => null,
      () => null,
      (data) => data
    )(state.data),
  selectError: (state) =>
    fold(
      () => null,
      () => null,
      (error) => error,
      () => null
    )(state.data),
  selectDataOrDefault: (defaultValue) => (state) =>
    fold(
      () => defaultValue,
      () => defaultValue,
      () => defaultValue,
      (data) => data
    )(state.data),
});
