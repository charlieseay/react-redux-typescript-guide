import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncData } from '../redux/async-data-adt';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

export const useAsyncData = <T, E = string>(
  asyncFn: () => Promise<T>,
  errorHandler?: (error: unknown) => E
) => {
  const dispatch = useDispatch();

  const fetch = useCallback(() => {
    dispatch(createAsyncDataThunk(asyncFn, errorHandler) as any);
  }, [dispatch, asyncFn, errorHandler]);

  return { fetch };
};
