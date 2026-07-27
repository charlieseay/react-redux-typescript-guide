import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent, useAsyncData } from '../components/AsyncDataComponent';
import { fetchUser, selectUserState } from './user-example';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserError {
  code: string;
  message: string;
}

interface RootState {
  user: any;
}

export const UserComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userState = useSelector(selectUserState);
  const { isLoading, isSuccess, isFailure, data, error } = useAsyncData(userState);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [dispatch, userId]);

  return (
    <AsyncDataComponent<User, UserError>
      data={userState}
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
          <p>Error ({error.code}): {error.message}</p>
        </div>
      )}
    />
  );
};
