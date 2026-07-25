import { RemoteData, fold, getOrElse, isLoading, isSuccess, isFailure } from './async-data-adt';

export const selectAsyncDataLoading = <E, A>(data: RemoteData<E, A>): boolean =>
  isLoading(data);

export const selectAsyncDataSuccess = <E, A>(data: RemoteData<E, A>): boolean =>
  isSuccess(data);

export const selectAsyncDataFailure = <E, A>(data: RemoteData<E, A>): boolean =>
  isFailure(data);

export const selectAsyncDataValue = <E, A>(defaultValue: A) => (data: RemoteData<E, A>): A =>
  getOrElse(defaultValue)(data);

export const selectAsyncDataError = <E, A>(data: RemoteData<E, A>): E | null => {
  if (isFailure(data)) {
    return data.error;
  }
  return null;
};

export const selectAsyncDataStatus = <E, A>(
  data: RemoteData<E, A>
): 'notAsked' | 'loading' | 'failure' | 'success' => {
  return fold(
    () => 'notAsked',
    () => 'loading',
    () => 'failure',
    () => 'success'
  )(data);
};
