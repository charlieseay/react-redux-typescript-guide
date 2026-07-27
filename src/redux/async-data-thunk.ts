import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { AsyncData } from './async-data-adt';
import { createAsyncDataActions } from './async-data-reducer';

export type AppThunk<R = void> = ThunkAction<R, any, unknown, AnyAction>;

// Generic async thunk factory
export const createAsyncDataThunk = <T, E = string>(
  asyncOperation: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => {
  const actions = createAsyncDataActions<T, E>();

  return (): AppThunk => async (dispatch: ThunkDispatch<any, unknown, AnyAction>) => {
    try {
      dispatch(actions.request());
      const result = await asyncOperation();
      dispatch(actions.success(result));
    } catch (error) {
      const errorMessage = errorHandler
        ? errorHandler(error)
        : (error instanceof Error ? error.message : 'Unknown error') as E;
      dispatch(actions.failure(errorMessage));
    }
  };
};

// Retry logic for failed async operations
export const createAsyncDataThunkWithRetry = <T, E = string>(
  asyncOperation: () => Promise<T>,
  errorHandler?: (error: unknown) => E,
  maxRetries: number = 3,
  delayMs: number = 1000
) => {
  const actions = createAsyncDataActions<T, E>();

  return (): AppThunk => async (dispatch: ThunkDispatch<any, unknown, AnyAction>) => {
    let lastError: unknown;
    let retries = 0;

    while (retries < maxRetries) {
      try {
        dispatch(actions.request());
        const result = await asyncOperation();
        dispatch(actions.success(result));
        return;
      } catch (error) {
        lastError = error;
        retries++;
        if (retries < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, delayMs * retries));
        }
      }
    }

    const errorMessage = errorHandler
      ? errorHandler(lastError)
      : (lastError instanceof Error ? lastError.message : 'Unknown error') as E;
    dispatch(actions.failure(errorMessage));
  };
};
