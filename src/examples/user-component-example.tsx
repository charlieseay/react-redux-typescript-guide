import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { selectAsyncData } from '../redux/async-data-selectors';
import { fetchUserThunk } from './user-thunk-example';
import { User, ApiError } from './user-example';

export const UserComponentExample: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const remoteUser = useSelector((state: any) => selectAsyncData(state.user));

  useEffect(() => {
    dispatch(fetchUserThunk(userId) as any);
  }, [dispatch, userId]);

  return (
    <AsyncDataComponent<ApiError, User>
      data={remoteUser}
      onLoading={() => <div className="spinner">Loading user...</div>}
      onFailure={(error) => (
        <div className="error">
          <h3>Error: {error.code}</h3>
          <p>{error.message}</p>
        </div>
      )}
      onSuccess={(user) => (
        <div className="user-card">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
    />
  );
};
