import { AsyncData, AsyncDataGuards, AsyncDataUtils } from './async-data.types';

/**
 * Selector utilities for AsyncData
 */
export const createAsyncDataSelectors = <T, E = Error>(
  selectAsyncData: (state: any) => AsyncData<T, E>
) => {
  return {
    selectAsyncData,

    selectIsNotAsked: (state: any): boolean =>
      AsyncDataGuards.isNotAsked(selectAsyncData(state)),

    selectIsLoading: (state: any): boolean =>
      AsyncDataGuards.isLoading(selectAsyncData(state)),

    selectIsSuccess: (state: any): boolean =>
      AsyncDataGuards.isSuccess(selectAsyncData(state)),

    selectIsFailure: (state: any): boolean =>
      AsyncDataGuards.isFailure(selectAsyncData(state)),

    selectData: (state: any): T | null => {
      const ad = selectAsyncData(state);
      return AsyncDataGuards.isSuccess(ad) ? ad.data : null;
    },

    selectError: (state: any): E | null => {
      const ad = selectAsyncData(state);
      return AsyncDataGuards.isFailure(ad) ? ad.error : null;
    },

    selectDataOrElse: (state: any, defaultValue: T): T =>
      AsyncDataUtils.getOrElse(selectAsyncData(state), defaultValue),

    selectFold: <R>(
      state: any,
      handlers: {
        notAsked: () => R;
        loading: () => R;
        success: (data: T) => R;
        failure: (error: E) => R;
      }
    ): R => AsyncDataUtils.fold(selectAsyncData(state), handlers),
  };
};
