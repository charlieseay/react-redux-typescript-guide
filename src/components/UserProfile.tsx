import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { fetchUserRequest } from '../redux/user/actions';
import { selectCurrentUser } from '../redux/user/selectors';
import { fold } from '../redux/async-data-adt';

interface UserProfileProps {
  userId: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);

  useEffect(() => {
    dispatch(fetchUserRequest(userId));
  }, [userId, dispatch]);

  return (
    <div className="user-profile">
      {fold(
        () => <div>No user loaded yet</div>,
        () => <div>Loading user...</div>,
        (error) => (
          <div className="error">
            Error loading user: {error.message} ({error.code})
          </div>
        ),
        (user) => (
          <div className="user-info">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user.id}</p>
          </div>
        )
      )(currentUser)}
    </div>
  );
};
