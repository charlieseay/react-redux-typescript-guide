import { Middleware, AnyAction } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncDataMiddlewareConfig<E, A> {
  actionType: string;
  asyncFn: () => Promise<A>;
  onSuccess?: (data: A) => void;
  onFailure?: (error: E) => void;
}

export const createAsyncDataMiddleware = <E, A>(
  configs: Map<string, AsyncDataMiddlewareConfig<E, A>>
): Middleware => (store) => (next) => async (action: AnyAction) => {
  const config = configs.get(action.type);

  if (!config) {
    return next(action);
  }

  try {
    next({
      type: 'ASYNC_DATA_REQUEST',
    });

    const data = await config.asyncFn();

    const successAction: AsyncDataAction<E, A> = {
      type: 'ASYNC_DATA_SUCCESS',
      payload: data,
    };

    if (config.onSuccess) {
      config.onSuccess(data);
    }

    return next(successAction);
  } catch (error) {
    const failureAction: AsyncDataAction<E, A> = {
      type: 'ASYNC_DATA_FAILURE',
      payload: error as E,
    };

    if (config.onFailure) {
      config.onFailure(error as E);
    }

    return next(failureAction);
  }
};
