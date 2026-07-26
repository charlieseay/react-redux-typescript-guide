import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as RD from '../redux/async-data-adt';
import { fetchUserRequest } from '../redux/user/actions';
import {
  selectUserRemoteData,
  selectUserError,
  selectUserLoading,
} from '../redux/user/selectors';

interface UserProfileProps {
  userId: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const userRemoteData = useSelector(selectUserRemoteData);

  useEffect(() => {
    dispatch(fetchUserRequest(userId));
  }, [userId, dispatch]);

  return (
    <div className="user-profile">
      {RD.fold(
        () => <div>Click to load user</div>,
        () => <div>Loading...</div>,
        (error) => <div className="error">Error: {error.message}</div>,
        (user) => (
          <div className="user-info">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
          </div>
        )
      )(userRemoteData)}
    </div>
  );
};
