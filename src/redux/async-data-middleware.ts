import { Middleware, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncThunk<T, E = string> {
  type: 'ASYNC_THUNK';
  payload: () => Promise<T>;
  onSuccess?: (data: T) => AnyAction;
  onFailure?: (error: E) => AnyAction;
}

export const isAsyncThunk = (action: any): action is AsyncThunk => {
  return action && action.type === 'ASYNC_THUNK' && typeof action.payload === 'function';
};

export const createAsyncDataMiddleware = (): Middleware => {
  return (store) => (next) => async (action: AnyAction) => {
    if (!isAsyncThunk(action)) {
      return next(action);
    }

    try {
      const result = await action.payload();
      const successAction = action.onSuccess ? action.onSuccess(result) : null;
      if (successAction) {
        store.dispatch(successAction);
      }
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      const failureAction = action.onFailure ? action.onFailure(errorMessage) : null;
      if (failureAction) {
        store.dispatch(failureAction);
      }
      throw error;
    }
  };
};

// Helper to create async thunks
export const createAsyncThunk = <T, E = string>(
  payload: () => Promise<T>,
  onSuccess?: (data: T) => AnyAction,
  onFailure?: (error: E) => AnyAction
): AsyncThunk<T, E> => ({
  type: 'ASYNC_THUNK',
  payload,
  onSuccess,
  onFailure,
});
