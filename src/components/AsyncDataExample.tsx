import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fold, isLoading, isFailure, isSuccess } from '../redux/async-data-adt';
import { RootState, fetchUsers, User, ApiError } from '../redux/store-example';

const AsyncDataExample: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector((state: RootState) => state.users.data);

  useEffect(() => {
    dispatch(fetchUsers as any);
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold<ApiError, User[], React.ReactNode>(
        () => <p>Click to load users</p>,
        () => <p>Loading...</p>,
        (error) => (
          <div style={{ color: 'red' }}>
            <p>Error: {error.message}</p>
            <p>Code: {error.code}</p>
          </div>
        ),
        (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        )
      )(usersRemoteData)}
    </div>
  );
};

export default AsyncDataExample;
