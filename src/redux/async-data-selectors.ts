import { AsyncDataState } from './async-data-reducer';
import { RemoteData, fold, isLoading, isSuccess, isFailure } from './async-data-adt';

export const selectAsyncData = <E, A>(state: { asyncData: AsyncDataState<E, A> }) =>
  state.asyncData.data;

export const selectIsLoading = <E, A>(state: { asyncData: AsyncDataState<E, A> }) =>
  isLoading(state.asyncData.data);

export const selectIsSuccess = <E, A>(state: { asyncData: AsyncDataState<E, A> }) =>
  isSuccess(state.asyncData.data);

export const selectIsFailure = <E, A>(state: { asyncData: AsyncDataState<E, A> }) =>
  isFailure(state.asyncData.data);

export const selectData = <E, A>(state: { asyncData: AsyncDataState<E, A> }): A | null => {
  const data = state.asyncData.data;
  return isSuccess(data) ? data.data : null;
};

export const selectError = <E, A>(state: { asyncData: AsyncDataState<E, A> }): E | null => {
  const data = state.asyncData.data;
  return isFailure(data) ? data.error : null;
};

export const selectAsyncDataFold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B
) => (state: { asyncData: AsyncDataState<E, A> }): B =>
  fold(onNotAsked, onLoading, onFailure, onSuccess)(state.asyncData.data);
