import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { fetchAsyncData } from '../redux/async-data-actions';

interface User {
  id: number;
  name: string;
  email: string;
}

interface RootState {
  user: {
    data: any;
  };
}

const UserProfile: React.FC = () => {
  const dispatch = useDispatch();
  const asyncData = useSelector((state: RootState) => state.user.data);

  useEffect(() => {
    dispatch(
      fetchAsyncData<User, string>(
        async () => {
          const response = await fetch('/api/users/1');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        },
        (error) => (error instanceof Error ? error.message : 'Unknown error')
      ) as any
    );
  }, [dispatch]);

  return (
    <AsyncDataComponent<User, string>
      asyncData={asyncData}
      onNotAsked={() => <p>Click to load user profile</p>}
      onLoading={() => <p>Loading user profile...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      )}
      onFailure={(error) => <p style={{ color: 'red' }}>Error: {error}</p>}
    />
  );
};

export default UserProfile;
