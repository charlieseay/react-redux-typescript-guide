import { ThunkAction } from 'redux-thunk';
import { RootState } from './store';
import {
  fetchRequest,
  fetchSuccess,
  fetchFailure,
  AsyncAction,
} from './async-data-reducer';

export type AsyncThunk<T> = ThunkAction<
  Promise<void>,
  RootState,
  undefined,
  AsyncAction<T>
>;

// Generic async thunk factory
export const createAsyncThunk = <T>(
  asyncFn: () => Promise<T>
): AsyncThunk<T> => async (dispatch) => {
  try {
    dispatch(fetchRequest());
    const data = await asyncFn();
    dispatch(fetchSuccess(data));
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    dispatch(fetchFailure(err));
  }
};
