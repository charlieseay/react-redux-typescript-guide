import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  RemoteData,
  fold,
  isLoading,
  isFailure,
  isSuccess,
} from '../redux/async-data-adt';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AppError {
  message: string;
  code: number;
}

interface Props {
  userData: RemoteData<AppError, User>;
  onFetch: () => void;
}

const AsyncDataExample: React.FC<Props> = ({ userData, onFetch }) => {
  useEffect(() => {
    onFetch();
  }, [onFetch]);

  const renderContent = fold<AppError, User, React.ReactNode>(
    () => <div className="text-gray-500">No data loaded yet</div>,
    () => <div className="text-blue-500">Loading...</div>,
    (error) => (
      <div className="text-red-500">
        Error: {error.message} (Code: {error.code})
      </div>
    ),
    (user) => (
      <div className="text-green-500">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>ID: {user.id}</p>
      </div>
    )
  );

  return (
    <div className="p-4 border rounded">
      <h1 className="text-xl font-bold mb-4">User Data</h1>
      {renderContent(userData)}
      <button
        onClick={onFetch}
        disabled={isLoading(userData)}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
      >
        {isLoading(userData) ? 'Loading...' : 'Refresh'}
      </button>
    </div>
  );
};

export default AsyncDataExample;
