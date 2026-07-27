import { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { Action, AnyAction } from 'redux';
import { AsyncData, asyncData } from './async-data-adt';
import { asyncDataActions } from './async-data-reducer';

export type AsyncThunk<T, E = string, S = any> = ThunkAction<
  Promise<AsyncData<T, E>>,
  S,
  undefined,
  AnyAction
>;

export const createAsyncThunk = <T, E = string, S = any>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
): AsyncThunk<T, E, S> => async (dispatch: ThunkDispatch<S, undefined, AnyAction>) => {
  try {
    dispatch(asyncDataActions.fetchStart<T, E>());
    const result = await asyncFn();
    const successAction = asyncDataActions.fetchSuccess<T, E>(result);
    dispatch(successAction);
    return asyncData.success(result);
  } catch (error) {
    const errorMessage = errorHandler
      ? errorHandler(error)
      : (error instanceof Error ? error.message : 'Unknown error') as E;
    const failureAction = asyncDataActions.fetchFailure<T, E>(errorMessage);
    dispatch(failureAction);
    return asyncData.failure(errorMessage);
  }
};
