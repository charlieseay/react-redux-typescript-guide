import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { fetchUserThunk, userReducer, userActions } from './user-example';
import { AsyncData, asyncData } from '../redux/async-data-adt';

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
  user: AsyncData<User, UserError>;
}

export const UserProfile: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userAsyncData = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserThunk(userId) as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent
      asyncData={userAsyncData}
      onNotAsked={() => <p>Click to load user data</p>}
      onLoading={() => <p>Loading user...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
      onFailure={(error) => (
        <div>
          <p>Error: {error.message}</p>
          <p>Code: {error.code}</p>
        </div>
      )}
    />
  );
};
