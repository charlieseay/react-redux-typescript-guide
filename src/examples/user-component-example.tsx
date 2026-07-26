import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent, AsyncDataRender } from '../components/AsyncDataComponent';
import { User, UserError, fetchUser } from './user-example';

// Example component using AsyncDataComponent
export const UserProfileComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const asyncData = useSelector((state: any) => state.user.data);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataComponent<User, UserError>
      asyncData={asyncData}
      onNotAsked={() => <p>Select a user to view profile</p>}
      onLoading={() => <p>Loading user profile...</p>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      )}
      onFailure={(error) => (
        <div style={{ color: 'red' }}>
          <p>Error: {error.message}</p>
          <p>Code: {error.code}</p>
        </div>
      )}
    />
  );
};

// Example component using AsyncDataRender
export const UserCardComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const dispatch = useDispatch();
  const asyncData = useSelector((state: any) => state.user.data);

  useEffect(() => {
    dispatch(fetchUser(userId) as any);
  }, [userId, dispatch]);

  return (
    <AsyncDataRender<User, UserError>
      asyncData={asyncData}
      children={{
        notAsked: () => <div className="card">No user selected</div>,
        loading: () => <div className="card">Loading...</div>,
        success: (user) => (
          <div className="card">
            <div className="card-header">{user.name}</div>
            <div className="card-body">
              <p>{user.email}</p>
            </div>
          </div>
        ),
        failure: (error) => (
          <div className="card error">
            <div className="card-header">Error</div>
            <div className="card-body">{error.message}</div>
          </div>
        ),
      }}
    />
  );
};
