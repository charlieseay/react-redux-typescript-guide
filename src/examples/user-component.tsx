import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent, useAsyncData } from '../components/AsyncDataComponent';
import { fetchUser, userSelectors } from './user-example';
import { RootState } from '../store';

export const UserComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userAsyncData = useSelector((state: RootState) => state.user.user);
  const { isLoading, isSuccess, isFailure, data, error } = useAsyncData(userAsyncData);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [userId, dispatch]);

  return (
    <div className="user-container">
      <AsyncDataComponent
        asyncData={userAsyncData}
        onLoading={() => <div className="spinner">Loading user...</div>}
        onSuccess={(user) => (
          <div className="user-card">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
          </div>
        )}
        onFailure={(error) => (
          <div className="error-message">
            <p>Error: {error.message}</p>
            <p>Code: {error.code}</p>
          </div>
        )}
        onNotAsked={() => <div>Click to load user</div>}
      />
    </div>
  );
};
