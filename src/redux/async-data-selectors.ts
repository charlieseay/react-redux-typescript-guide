import { RemoteData, fold, map, getOrElse } from './async-data-adt';
import { AsyncDataState } from './async-data-reducer';

export const selectAsyncData = <E, A>(state: AsyncDataState<E, A>): RemoteData<E, A> =>
  state.data;

export const selectAsyncDataOrNull = <E, A>(state: AsyncDataState<E, A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(state.data);

export const selectAsyncDataOrElse = <E, A>(defaultValue: A) => (
  state: AsyncDataState<E, A>
): A => getOrElse(defaultValue)(state.data);

export const selectAsyncDataIsLoading = <E, A>(state: AsyncDataState<E, A>): boolean =>
  state.data.type === 'Loading';

export const selectAsyncDataError = <E, A>(state: AsyncDataState<E, A>): E | null =>
  state.data.type === 'Failure' ? state.data.error : null;

export const selectAsyncDataHasError = <E, A>(state: AsyncDataState<E, A>): boolean =>
  state.data.type === 'Failure';
