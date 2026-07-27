import React, { useEffect } from 'react';
import { useAppDispatch } from '../redux/store';
import { useAsyncData } from '../hooks/useAsyncData';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { fetchUser } from './user-example';

export const UserComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useAppDispatch();
  const { data, isLoading, error } = useAsyncData((state) => state.user.data);

  useEffect(() => {
    dispatch(fetchUser(userId));
  }, [dispatch, userId]);

  return (
    <AsyncDataComponent
      data={data}
      onNotAsked={() => <div>Click to load user</div>}
      onLoading={() => <div>Loading user...</div>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      )}
      onFailure={(error) => (
        <div style={{ color: 'red' }}>
          Error: {error.message} (Code: {error.code})
        </div>
      )}
    />
  );
};
