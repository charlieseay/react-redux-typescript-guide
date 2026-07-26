import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { fetchUser, User } from './user-example';

interface RootState {
  user: ReturnType<typeof import('./user-example').userReducer>;
}

export const UserProfile: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<User, string>
      data={userData}
      onNotAsked={() => <p>Click to load user data</p>}
      onLoading={() => <p>Loading user...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
      onFailure={(error) => <p style={{ color: 'red' }}>Error: {error}</p>}
    />
  );
};
