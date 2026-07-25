import { RemoteData, fold, map, getOrElse } from './async-data-adt';
import { AsyncDataState } from './async-data-reducer';

export const selectAsyncData = <E, A>(state: AsyncDataState<E, A>): RemoteData<E, A> =>
  state.data;

export const selectAsyncDataIsLoading = <E, A>(state: AsyncDataState<E, A>): boolean =>
  fold(
    () => false,
    () => true,
    () => false,
    () => false
  )(state.data);

export const selectAsyncDataError = <E, A>(state: AsyncDataState<E, A>): E | null =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(state.data);

export const selectAsyncDataValue = <E, A>(state: AsyncDataState<E, A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(state.data);

export const selectAsyncDataValueOrElse = <E, A>(defaultValue: A) => (
  state: AsyncDataState<E, A>
): A => getOrElse(defaultValue)(state.data);
