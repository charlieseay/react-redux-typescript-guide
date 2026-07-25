import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RemoteData } from '../redux/async-data-adt';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { User, ApiError } from './user-example';

// Example Redux state shape
interface RootState {
  user: RemoteData<ApiError, User>;
}

// Example component using AsyncDataComponent
export const UserProfileComponent: React.FC = () => {
  const dispatch = useDispatch();
  const userRemoteData = useSelector((state: RootState) => state.user);

  useEffect(() => {
    // Dispatch action to fetch user
    dispatch({ type: 'FETCH_USER_REQUEST' });
  }, [dispatch]);

  return (
    <div className="user-profile">
      <h1>User Profile</h1>
      <AsyncDataComponent<ApiError, User>
        remoteData={userRemoteData}
        onNotAsked={() => <p>Click to load user data</p>}
        onLoading={() => <p>Loading user profile...</p>}
        onFailure={(error) => (
          <div className="error">
            <p>Failed to load user: {error.message}</p>
            <p>Error code: {error.code}</p>
          </div>
        )}
        onSuccess={(user) => (
          <div className="user-info">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
          </div>
        )}
      />
    </div>
  );
};
