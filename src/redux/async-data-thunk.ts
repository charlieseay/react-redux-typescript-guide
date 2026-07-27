import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { AsyncData } from './async-data-adt';
import { AsyncDataAction, createAsyncDataActions } from './async-data-reducer';

export type AsyncDataThunk<T, E = string, S = any> = ThunkAction<
  Promise<void>,
  S,
  undefined,
  AsyncDataAction<T, E>
>;

export const createAsyncDataThunk = <T, E = string, S = any>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => {
  const actions = createAsyncDataActions<T, E>();
  const defaultErrorHandler = (error: unknown): E => {
    if (error instanceof Error) {
      return error.message as unknown as E;
    }
    return String(error) as unknown as E;
  };

  return (
    dispatch: ThunkDispatch<S, undefined, AsyncDataAction<T, E>>
  ): Promise<void> => {
    dispatch(actions.fetchRequest());
    return asyncFn()
      .then((data) => {
        dispatch(actions.fetchSuccess(data));
      })
      .catch((error) => {
        const handledError = errorHandler ? errorHandler(error) : defaultErrorHandler(error);
        dispatch(actions.fetchFailure(handledError));
      });
  };
};
