import { useSelector } from 'react-redux';
import { RemoteData, fold } from '../redux/async-data-adt';

interface UseAsyncDataResult<E, A> {
  isNotAsked: boolean;
  isLoading: boolean;
  isFailure: boolean;
  isSuccess: boolean;
  error: E | null;
  data: A | null;
  render: <B>(
    onNotAsked: () => B,
    onLoading: () => B,
    onFailure: (error: E) => B,
    onSuccess: (data: A) => B
  ) => B;
}

export const useAsyncData = <E, A>(
  selector: (state: any) => RemoteData<E, A>
): UseAsyncDataResult<E, A> => {
  const remoteData = useSelector(selector);

  return {
    isNotAsked: remoteData.type === 'NotAsked',
    isLoading: remoteData.type === 'Loading',
    isFailure: remoteData.type === 'Failure',
    isSuccess: remoteData.type === 'Success',
    error: remoteData.type === 'Failure' ? remoteData.error : null,
    data: remoteData.type === 'Success' ? remoteData.data : null,
    render: (onNotAsked, onLoading, onFailure, onSuccess) =>
      fold(onNotAsked, onLoading, onFailure, onSuccess)(remoteData),
  };
};
