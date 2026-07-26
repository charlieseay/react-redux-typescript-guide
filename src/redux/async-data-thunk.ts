import { ThunkAction } from 'redux-thunk';
import { RootState } from './store';
import { fetchRequest, fetchSuccess, fetchFailure, AsyncAction } from './async-data-reducer';

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  AsyncAction<any>
>;

// Generic async thunk factory
export const createAsyncThunk = <T>(
  asyncFn: () => Promise<T>
): AppThunk => async (dispatch) => {
  try {
    dispatch(fetchRequest());
    const result = await asyncFn();
    dispatch(fetchSuccess(result));
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    dispatch(fetchFailure(errorObj));
  }
};

// Example usage thunk
export const fetchUserData = (userId: string): AppThunk => 
  createAsyncThunk(() =>
    fetch(`/api/users/${userId}`).then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
  );
