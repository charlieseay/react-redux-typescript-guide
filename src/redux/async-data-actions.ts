import { AsyncDataAction, AsyncDataActionType } from './async-data-reducer';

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
  actionType: string,
  asyncFn: () => Promise<T>
) => (dispatch: any) => {
  dispatch(requestAsyncData());
  return asyncFn()
    .then((data: T) => {
      dispatch(successAsyncData(data));
      return data;
    })
    .catch((error: E) => {
      dispatch(failureAsyncData(error));
      throw error;
    });
};
