import { RemoteData, fold, isLoading, isSuccess, isFailure, getOrElse, getError } from './async-data-adt';
import { AsyncDataState } from './async-data-reducer';

export const selectAsyncData = <E, A>(
  state: AsyncDataState<E, A>
): RemoteData<E, A> => state.data;

export const selectAsyncDataIsLoading = <E, A>(
  state: AsyncDataState<E, A>
): boolean => isLoading(state.data);

export const selectAsyncDataIsSuccess = <E, A>(
  state: AsyncDataState<E, A>
): boolean => isSuccess(state.data);

export const selectAsyncDataIsFailure = <E, A>(
  state: AsyncDataState<E, A>
): boolean => isFailure(state.data);

export const selectAsyncDataValue = <E, A>(
  defaultValue: A
) => (state: AsyncDataState<E, A>): A =>
  getOrElse(defaultValue)(state.data);

export const selectAsyncDataError = <E, A>(
  state: AsyncDataState<E, A>
): E | undefined => getError(state.data);

export const selectAsyncDataUI = <E, A>(
  state: AsyncDataState<E, A>
): {
  isLoading: boolean;
  isSuccess: boolean;
  isFailure: boolean;
  error?: E;
} => ({
  isLoading: isLoading(state.data),
  isSuccess: isSuccess(state.data),
  isFailure: isFailure(state.data),
  error: getError(state.data),
});
