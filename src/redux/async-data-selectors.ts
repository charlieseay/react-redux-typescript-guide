import { RemoteData, fold, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';
import { AsyncDataState } from './async-data-reducer';

export const selectAsyncData = <E, A>(state: AsyncDataState<E, A>): RemoteData<E, A> => state.data;

export const selectIsLoading = <E, A>(state: AsyncDataState<E, A>): boolean => isLoading(state.data);

export const selectIsSuccess = <E, A>(state: AsyncDataState<E, A>): boolean => isSuccess(state.data);

export const selectIsFailure = <E, A>(state: AsyncDataState<E, A>): boolean => isFailure(state.data);

export const selectIsNotAsked = <E, A>(state: AsyncDataState<E, A>): boolean => isNotAsked(state.data);

export const selectData = <E, A>(state: AsyncDataState<E, A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(state.data);

export const selectError = <E, A>(state: AsyncDataState<E, A>): E | null =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(state.data);
