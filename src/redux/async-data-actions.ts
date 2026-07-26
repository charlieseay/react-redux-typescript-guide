import { AsyncDataActionType, AsyncDataAction } from './async-data-reducer';

export const requestAsyncData = (): AsyncDataAction => ({
  type: AsyncDataActionType.REQUEST,
});

export const successAsyncData = <T>(payload: T): AsyncDataAction<T> => ({
  type: AsyncDataActionType.SUCCESS,
  payload,
});

export const failureAsyncData = <E>(payload: E): AsyncDataAction<any, E> => ({
  type: AsyncDataActionType.FAILURE,
  payload,
});

export const resetAsyncData = (): AsyncDataAction => ({
  type: AsyncDataActionType.RESET,
});

export const createAsyncThunk = <T, E = Error>(
  request: () => Promise<T>
): AsyncDataAction<T, E> => ({
  type: 'ASYNC_THUNK',
  payload: { request },
} as any);
