import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent, useAsyncData } from '../components/AsyncDataComponent';
import { fetchUser, userActions } from './user-example';

interface RootState {
  user: any;
}

export const UserComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.user);
  const { isLoading, isSuccess, isFailure, data, error } = useAsyncData(userData);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [userId, dispatch]);

  return (
    <div>
      <h1>User Data</h1>
      <AsyncDataComponent
        data={userData}
        onNotAsked={() => <p>Click to load user data</p>}
        onLoading={() => <p>Loading user...</p>}
        onSuccess={(user) => (
          <div>
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <button onClick={() => dispatch(userActions.reset())}>Reset</button>
          </div>
        )}
        onFailure={(error) => (
          <div>
            <p>Error: {error.message}</p>
            <p>Code: {error.code}</p>
            <button onClick={() => dispatch(userActions.reset())}>Retry</button>
          </div>
        )}
      />
    </div>
  );
};
