import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { selectUserData, selectUserIsLoading, selectUserValue, selectUserError } from './user-example';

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

export const AsyncDataExample: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const userData = useSelector(selectUserData);
  const isLoading = useSelector(selectUserIsLoading);
  const userValue = useSelector(selectUserValue);
  const userError = useSelector(selectUserError);

  useEffect(() => {
    // Dispatch thunk to fetch user
    // dispatch(fetchUserThunk(userId));
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<User, UserError>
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
      onFailure={(error) => (
        <div>
          <p>Error: {error.message}</p>
          <p>Code: {error.code}</p>
        </div>
      )}
    />
  );
};
