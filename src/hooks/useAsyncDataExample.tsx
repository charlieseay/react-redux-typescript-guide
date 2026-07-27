import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useAsyncData } from './useAsyncData';
import { fetchUsers, RootState, User, ApiError } from '../redux/store-example';

const UseAsyncDataExample: React.FC = () => {
  const dispatch = useDispatch();
  const asyncUsers = useAsyncData<ApiError, User[]>(
    (state: RootState) => state.users.data
  );

  useEffect(() => {
    dispatch(fetchUsers as any);
  }, [dispatch]);

  return (
    <div>
      <h1>Users (using hook)</h1>
      {asyncUsers.isLoading && <p>Loading...</p>}
      {asyncUsers.isFailure && (
        <div style={{ color: 'red' }}>
          <p>Error: {asyncUsers.error?.message}</p>
        </div>
      )}
      {asyncUsers.isSuccess && (
        <ul>
          {asyncUsers.data?.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      )}
      {asyncUsers.isNotAsked && <p>Not asked yet</p>}
    </div>
  );
};

export default UseAsyncDataExample;
