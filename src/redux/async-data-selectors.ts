import { RemoteData, fold, isSuccess, isLoading, isFailure, isNotAsked } from './async-data-adt';

export const selectAsyncDataLoading = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isLoading(remoteData);

export const selectAsyncDataError = <E, A>(remoteData: RemoteData<E, A>): E | null =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(remoteData);

export const selectAsyncDataValue = <E, A>(remoteData: RemoteData<E, A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(remoteData);

export const selectAsyncDataNotAsked = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isNotAsked(remoteData);

export const selectAsyncDataSuccess = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isSuccess(remoteData);

export const selectAsyncDataFailure = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isFailure(remoteData);
