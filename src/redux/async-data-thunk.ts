import { Dispatch } from 'redux';
import { AsyncDataAction } from './async-data-reducer';

export interface AsyncDataThunkConfig<E> {
  onError?: (error: unknown) => E;
}

export const createAsyncDataThunk = <E, A>(
  asyncFn: () => Promise<A>,
  config: AsyncDataThunkConfig<E> = {}
) => async (dispatch: Dispatch<AsyncDataAction<E, A>>) => {
  try {
    dispatch({ type: 'FETCH_START' });
    const result = await asyncFn();
    dispatch({ type: 'FETCH_SUCCESS', payload: result });
    return result;
  } catch (error) {
    const processedError = config.onError ? config.onError(error) : (error as E);
    dispatch({ type: 'FETCH_FAILURE', payload: processedError });
    throw error;
  }
};
