import { AsyncData, isSuccess, isFailure, isLoading, isNotAsked } from './async-data-adt';

// Selector factory for async data
export const createAsyncDataSelectors = <T, E = string>(
  selectAsyncData: (state: any) => AsyncData<T, E>
) => ({
  selectData: (state: any): T | null => {
    const asyncData = selectAsyncData(state);
    return isSuccess(asyncData) ? asyncData.data : null;
  },
  selectError: (state: any): E | null => {
    const asyncData = selectAsyncData(state);
    return isFailure(asyncData) ? asyncData.error : null;
  },
  selectIsLoading: (state: any): boolean => {
    return isLoading(selectAsyncData(state));
  },
  selectIsNotAsked: (state: any): boolean => {
    return isNotAsked(selectAsyncData(state));
  },
  selectHasError: (state: any): boolean => {
    return isFailure(selectAsyncData(state));
  },
  selectIsSuccess: (state: any): boolean => {
    return isSuccess(selectAsyncData(state));
  },
  selectAsyncData: (state: any): AsyncData<T, E> => {
    return selectAsyncData(state);
  },
});
