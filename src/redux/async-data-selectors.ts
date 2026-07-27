import { RemoteData, fold, isLoading, isSuccess, isFailure, isNotAsked } from './async-data-adt';

export const selectAsyncDataIsLoading = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isLoading(remoteData);

export const selectAsyncDataIsSuccess = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isSuccess(remoteData);

export const selectAsyncDataIsFailure = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isFailure(remoteData);

export const selectAsyncDataIsNotAsked = <E, A>(remoteData: RemoteData<E, A>): boolean =>
  isNotAsked(remoteData);

export const selectAsyncDataValue = <E, A>(remoteData: RemoteData<E, A>): A | null =>
  fold(
    () => null,
    () => null,
    () => null,
    (data) => data
  )(remoteData);

export const selectAsyncDataError = <E, A>(remoteData: RemoteData<E, A>): E | null =>
  fold(
    () => null,
    () => null,
    (error) => error,
    () => null
  )(remoteData);
