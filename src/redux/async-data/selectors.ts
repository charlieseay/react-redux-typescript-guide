import { RemoteData } from './types';
import { AsyncDataState } from './reducer';

export const selectAsyncData = (
  state: AsyncDataState,
  key: string
): RemoteData<Error, any> => {
  return state[key] || RemoteData.notAsked();
};

export const selectAsyncDataValue = <T>(
  state: AsyncDataState,
  key: string,
  defaultValue: T
): T => {
  const data = selectAsyncData(state, key);
  return RemoteData.getOrElse(defaultValue, data);
};

export const selectIsLoading = (state: AsyncDataState, key: string): boolean => {
  return RemoteData.isLoading(selectAsyncData(state, key));
};

export const selectIsSuccess = (state: AsyncDataState, key: string): boolean => {
  return RemoteData.isSuccess(selectAsyncData(state, key));
};

export const selectIsFailure = (state: AsyncDataState, key: string): boolean => {
  return RemoteData.isFailure(selectAsyncData(state, key));
};

export const selectError = (
  state: AsyncDataState,
  key: string
): Error | null => {
  const data = selectAsyncData(state, key);
  return data.type === 'Failure' ? data.error : null;
};
