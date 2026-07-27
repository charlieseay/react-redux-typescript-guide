import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RemoteData } from '../redux/async-data-adt';
import { AsyncDataThunk } from '../redux/async-data-thunk';
import { RootState } from '../redux/store';

interface UseAsyncDataOptions {
  skip?: boolean;
}

export const useAsyncData = <E, A>(
  selector: (state: RootState) => RemoteData<E, A>,
  thunk: AsyncDataThunk<E, A>,
  options: UseAsyncDataOptions = {}
) => {
  const dispatch = useDispatch();
  const data = useSelector(selector);
  const { skip = false } = options;

  const fetch = useCallback(() => {
    if (!skip) {
      dispatch(thunk);
    }
  }, [dispatch, thunk, skip]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, fetch };
};
