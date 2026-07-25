import { RemoteData, fold, isLoading, isSuccess, isFailure, isNotAsked, getOrElse, getError } from './async-data-adt';

export interface AsyncDataSelectors<E, A> {
  selectIsLoading: (state: RemoteData<E, A>) => boolean;
  selectIsSuccess: (state: RemoteData<E, A>) => boolean;
  selectIsFailure: (state: RemoteData<E, A>) => boolean;
  selectIsNotAsked: (state: RemoteData<E, A>) => boolean;
  selectData: (state: RemoteData<E, A>) => A | undefined;
  selectError: (state: RemoteData<E, A>) => E | undefined;
  selectDataOrElse: (defaultValue: A) => (state: RemoteData<E, A>) => A;
  selectStatus: (state: RemoteData<E, A>) => 'notAsked' | 'loading' | 'success' | 'failure';
}

export const createAsyncDataSelectors = <E, A>(): AsyncDataSelectors<E, A> => ({
  selectIsLoading: (state) => isLoading(state),
  selectIsSuccess: (state) => isSuccess(state),
  selectIsFailure: (state) => isFailure(state),
  selectIsNotAsked: (state) => isNotAsked(state),
  selectData: (state) => (isSuccess(state) ? state.data : undefined),
  selectError: (state) => getError(state),
  selectDataOrElse: (defaultValue) => (state) => getOrElse(defaultValue)(state),
  selectStatus: (state) =>
    fold(
      () => 'notAsked' as const,
      () => 'loading' as const,
      () => 'failure' as const,
      () => 'success' as const
    )(state),
});
