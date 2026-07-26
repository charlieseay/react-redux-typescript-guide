import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { selectAsyncData, selectAsyncDataUI } from '../redux/async-data-selectors';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

interface RootState {
  user: {
    data: any;
  };
}

// Example component using AsyncDataComponent
export const UserProfileComponent: React.FC = () => {
  const dispatch = useDispatch();
  const userRemoteData = useSelector((state: RootState) => selectAsyncData(state.user));
  const { isLoading, isFailure, error } = useSelector((state: RootState) =>
    selectAsyncDataUI(state.user)
  );

  React.useEffect(() => {
    const fetchUser = createAsyncDataThunk<ApiError, User>(
      async () => {
        const response = await fetch('/api/user/1');
        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }
        return response.json();
      },
      (error) => ({
        code: 'FETCH_ERROR',
        message: error instanceof Error ? error.message : 'Unknown error',
      })
    );
    dispatch(fetchUser as any);
  }, [dispatch]);

  return (
    <div className="user-profile">
      <h1>User Profile</h1>
      <AsyncDataComponent<ApiError, User>
        data={userRemoteData}
        onLoading={() => <div className="spinner">Loading user data...</div>}
        onFailure={(error) => (
          <div className="error">
            <p>Error Code: {error.code}</p>
            <p>Message: {error.message}</p>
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
