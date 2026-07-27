import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RemoteData, fold } from '../redux/async-data-adt';
import { AsyncDataState, AsyncDataAction } from '../redux/async-data-reducer';

interface AsyncDataComponentProps<E, A> {
  data: RemoteData<E, A>;
  onNotAsked?: () => React.ReactNode;
  onLoading?: () => React.ReactNode;
  onFailure?: (error: E) => React.ReactNode;
  onSuccess: (data: A) => React.ReactNode;
}

export const AsyncDataComponent = <E, A>({
  data,
  onNotAsked,
  onLoading,
  onFailure,
  onSuccess,
}: AsyncDataComponentProps<E, A>): JSX.Element => {
  const defaultNotAsked = () => <div>Not asked</div>;
  const defaultLoading = () => <div>Loading...</div>;
  const defaultFailure = (error: E) => <div>Error: {String(error)}</div>;

  return (
    <>
      {fold(
        onNotAsked || defaultNotAsked,
        onLoading || defaultLoading,
        onFailure || defaultFailure,
        onSuccess
      )(data)}
    </>
  );
};

interface UseAsyncDataOptions<E> {
  errorHandler?: (error: unknown) => E;
}

export const useAsyncData = <E, A>(
  asyncFn: () => Promise<A>,
  options?: UseAsyncDataOptions<E>
) => {
  const dispatch = useDispatch();
  const [isExecuting, setIsExecuting] = React.useState(false);

  const execute = React.useCallback(async () => {
    setIsExecuting(true);
    try {
      dispatch({ type: 'FETCH_START' });
      const result = await asyncFn();
      dispatch({ type: 'FETCH_SUCCESS', payload: result });
    } catch (error) {
      const handledError = options?.errorHandler
        ? options.errorHandler(error)
        : (error as E);
      dispatch({ type: 'FETCH_FAILURE', payload: handledError });
    } finally {
      setIsExecuting(false);
    }
  }, [asyncFn, dispatch, options]);

  return { execute, isExecuting };
};
