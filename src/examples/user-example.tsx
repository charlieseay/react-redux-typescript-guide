import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent, useAsyncData } from '../components/AsyncDataComponent';
import { User, ApiError } from './user-example';
import { RemoteData, success, failure } from '../redux/async-data-adt';

// Mock API
const fetchUser = async (id: number): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({
          id,
          name: 'John Doe',
          email: 'john@example.com',
        });
      } else {
        reject({
          code: 'INVALID_ID',
          message: 'User ID must be positive',
        });
      }
    }, 1000);
  });
};

interface UserDetailProps {
  userId: number;
}

export const UserDetail: React.FC<UserDetailProps> = ({ userId }) => {
  const [remoteData, setRemoteData] = React.useState<RemoteData<ApiError, User>>({
    type: 'NotAsked',
  });

  useEffect(() => {
    setRemoteData({ type: 'Loading' });
    fetchUser(userId)
      .then((user) => setRemoteData(success(user)))
      .catch((error) => setRemoteData(failure(error)));
  }, [userId]);

  const { isLoading, isSuccess, isFailure, data, error } = useAsyncData(remoteData);

  return (
    <div>
      <h2>User Detail</h2>
      <AsyncDataComponent
        remoteData={remoteData}
        onLoading={() => <p>Loading user data...</p>}
        onFailure={(err) => (
          <div style={{ color: 'red' }}>
            <p>Error: {err.message}</p>
            <p>Code: {err.code}</p>
          </div>
        )}
        onSuccess={(user) => (
          <div>
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>
        )}
      />
    </div>
  );
};
