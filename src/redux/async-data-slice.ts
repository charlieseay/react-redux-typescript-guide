import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { AsyncData, notAsked, loading, success, failure } from './async-data-adt';

export interface AsyncDataState<T, E = Error> {
  data: AsyncData<T, E>;
}

export const createAsyncDataSlice = <T, E = Error>(
  name: string,
  asyncThunk: ReturnType<typeof createAsyncThunk>
) => {
  return createSlice({
    name,
    initialState: {
      data: notAsked<T, E>(),
    } as AsyncDataState<T, E>,
    reducers: {
      reset: (state) => {
        state.data = notAsked<T, E>();
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(asyncThunk.pending, (state) => {
          state.data = loading<T, E>();
        })
        .addCase(asyncThunk.fulfilled, (state, action: PayloadAction<T>) => {
          state.data = success<T, E>(action.payload);
        })
        .addCase(asyncThunk.rejected, (state, action) => {
          const error = action.payload || new Error(action.error.message);
          state.data = failure<T, E>(error as E);
        });
    },
  });
};
