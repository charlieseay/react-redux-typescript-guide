import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { fetchUserData } from '../redux/async-data-thunk';
import { fold, isLoading, isFailure, isSuccess } from '../redux/async-data-adt';

interface UserProfileProps {
  userId: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const userRemoteData = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserData(userId));
  }, [dispatch, userId]);

  return (
    <div className="user-profile">
      {fold(
        () => <div>Click to load user data</div>,
        () => <div className="loading">Loading...</div>,
        (error) => (
          <div className="error">
            <p>Error: {error.message}</p>
            <button onClick={() => dispatch(fetchUserData(userId))}>
              Retry
            </button>
          </div>
        ),
        (user) => (
          <div className="success">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
          </div>
        )
      )(userRemoteData)}
    </div>
  );
};
