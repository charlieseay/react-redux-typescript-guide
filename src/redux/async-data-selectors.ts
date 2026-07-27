import { AsyncData, isSuccess, isFailure, isLoading, isNotAsked } from './async-data-adt';

// Selector types
export interface AsyncDataSelectors<T> {
  selectData: (state: AsyncData<T, string>) => T | null;
  selectError: (state: AsyncData<T, string>) => string | null;
  selectIsLoading: (state: AsyncData<T, string>) => boolean;
  selectIsSuccess: (state: AsyncData<T, string>) => boolean;
  selectIsFailure: (state: AsyncData<T, string>) => boolean;
  selectIsNotAsked: (state: AsyncData<T, string>) => boolean;
}

// Factory function to create selectors
export const createAsyncDataSelectors = <T>(): AsyncDataSelectors<T> => ({
  selectData: (state: AsyncData<T, string>) => {
    if (isSuccess(state)) {
      return state.payload;
    }
    return null;
  },

  selectError: (state: AsyncData<T, string>) => {
    if (isFailure(state)) {
      return state.error;
    }
    return null;
  },

  selectIsLoading: (state: AsyncData<T, string>) => isLoading(state),

  selectIsSuccess: (state: AsyncData<T, string>) => isSuccess(state),

  selectIsFailure: (state: AsyncData<T, string>) => isFailure(state),

  selectIsNotAsked: (state: AsyncData<T, string>) => isNotAsked(state),
});
