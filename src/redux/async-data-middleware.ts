import { Middleware, Dispatch, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncThunk<T, E = string> {
  type: string;
  payload?: any;
}

export const createAsyncDataMiddleware = <T, E = string>(
  asyncOperations: Record<string, (payload?: any) => Promise<T>>
): Middleware => (store) => (next) => async (action: AnyAction) => {
  const operation = asyncOperations[action.type];

  if (!operation) {
    return next(action);
  }

  try {
    next({
      type: 'ASYNC_DATA_REQUEST',
    } as AsyncDataAction<T, E>);

    const result = await operation(action.payload);

    next({
      type: 'ASYNC_DATA_SUCCESS',
      payload: result,
    } as AsyncDataAction<T, E>);

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    next({
      type: 'ASYNC_DATA_FAILURE',
      payload: errorMessage,
    } as AsyncDataAction<T, E>);

    throw error;
  }
};
