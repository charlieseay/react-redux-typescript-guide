import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { createAsyncDataThunk } from '../redux/async-data-middleware';
import { fetchUser, handleApiError, User, ApiError } from './user-data-example';

interface RootState {
  user: {
    user: any;
  };
}

export const UserDataComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.user.user);

  useEffect(() => {
    dispatch(
      createAsyncDataThunk<ApiError, User>(
        () => fetchUser(userId),
        handleApiError
      ) as any
    );
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<ApiError, User>
      data={userData}
      onLoading={() => <div className="spinner">Loading user...</div>}
      onFailure={(error: ApiError) => (
        <div className="error">Error: {error.message}</div>
      )}
      onSuccess={(user: User) => (
        <div className="user-card">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      )}
    />
  );
};
