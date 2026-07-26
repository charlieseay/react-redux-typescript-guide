import { RemoteData, fold, isLoading, isSuccess, isFailure, toNullable } from './async-data-adt';
import { AsyncDataState } from './async-data-reducer';

export const selectAsyncData = <E, A>(state: AsyncDataState<E, A>): RemoteData<E, A> =>
  state.data;

export const selectAsyncDataIsLoading = <E, A>(state: AsyncDataState<E, A>): boolean =>
  isLoading(state.data);

export const selectAsyncDataIsSuccess = <E, A>(state: AsyncDataState<E, A>): boolean =>
  isSuccess(state.data);

export const selectAsyncDataIsFailure = <E, A>(state: AsyncDataState<E, A>): boolean =>
  isFailure(state.data);

export const selectAsyncDataValue = <E, A>(state: AsyncDataState<E, A>): A | null =>
  toNullable(state.data);

export const selectAsyncDataError = <E, A>(state: AsyncDataState<E, A>): E | null => {
  const { data } = state;
  return isFailure(data) ? data.error : null;
};

export const selectAsyncDataFold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onFailure: (error: E) => B,
  onSuccess: (data: A) => B,
) => (state: AsyncDataState<E, A>): B =>
  fold(onNotAsked, onLoading, onFailure, onSuccess)(state.data);
