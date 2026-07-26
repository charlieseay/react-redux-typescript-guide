import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';
import { createAsyncDataThunk, AsyncDataThunkConfig } from '../redux/async-data-thunk';
import { RootState, AppDispatch } from '../redux/store';

export interface UseAsyncDataOptions<T, E = string> extends AsyncDataThunkConfig<T, E> {
  autoFetch?: boolean;
}

export const useAsyncData = <T, E = string>(
  selector: (state: RootState) => AsyncData<T, E>,
  config: UseAsyncDataOptions<T, E>
) => {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector(selector);

  const fetch = useCallback(() => {
    const thunk = createAsyncDataThunk(config);
    dispatch(thunk as any);
  }, [dispatch, config]);

  return {
    data,
    isLoading: isLoading(data),
    isSuccess: isSuccess(data),
    isFailure: isFailure(data),
    fetch,
  };
};
