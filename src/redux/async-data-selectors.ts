import { AsyncData, isSuccess, isFailure, isLoading, isNotAsked } from './async-data-adt';

export interface RootState {
  [key: string]: any;
}

export const createAsyncDataSelectors = <T, E = string>(key: string) => ({
  selectAsyncData: (state: RootState): AsyncData<T, E> => state[key],

  selectIsLoading: (state: RootState): boolean => {
    const data = state[key] as AsyncData<T, E>;
    return isLoading(data);
  },

  selectIsSuccess: (state: RootState): boolean => {
    const data = state[key] as AsyncData<T, E>;
    return isSuccess(data);
  },

  selectIsFailure: (state: RootState): boolean => {
    const data = state[key] as AsyncData<T, E>;
    return isFailure(data);
  },

  selectIsNotAsked: (state: RootState): boolean => {
    const data = state[key] as AsyncData<T, E>;
    return isNotAsked(data);
  },

  selectData: (state: RootState): T | null => {
    const data = state[key] as AsyncData<T, E>;
    return isSuccess(data) ? data.data : null;
  },

  selectError: (state: RootState): E | null => {
    const data = state[key] as AsyncData<T, E>;
    return isFailure(data) ? data.error : null;
  },

  selectIsPending: (state: RootState): boolean => {
    const data = state[key] as AsyncData<T, E>;
    return isLoading(data) || isNotAsked(data);
  },
});
