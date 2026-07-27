import { Middleware, AnyAction } from 'redux';
import { AsyncData, asyncData } from './async-data-adt';

// Thunk action type for async operations
export interface AsyncDataThunk<T, E = string> {
  type: 'ASYNC_DATA_THUNK';
  payload: () => Promise<T>;
  onSuccess?: (data: T) => AnyAction;
  onFailure?: (error: E) => AnyAction;
}

export const isAsyncDataThunk = (action: AnyAction): action is AsyncDataThunk<any> =>
  action.type === 'ASYNC_DATA_THUNK';

// Middleware for handling async data thunks
export const asyncDataMiddleware: Middleware = (store) => (next) => async (action: AnyAction) => {
  if (!isAsyncDataThunk(action)) {
    return next(action);
  }

  try {
    const result = await action.payload();
    if (action.onSuccess) {
      next(action.onSuccess(result));
    }
    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    if (action.onFailure) {
      next(action.onFailure(errorMessage));
    }
    throw error;
  }
};

// Helper to create async thunk actions
export const createAsyncDataThunk = <T, E = string>(
  payload: () => Promise<T>,
  onSuccess?: (data: T) => AnyAction,
  onFailure?: (error: E) => AnyAction
): AsyncDataThunk<T, E> => ({
  type: 'ASYNC_DATA_THUNK',
  payload,
  onSuccess,
  onFailure,
});
