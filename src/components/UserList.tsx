import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { fetchUserRequest } from '../redux/user/actions';
import { selectAllUsers } from '../redux/user/selectors';
import { fold } from '../redux/async-data-adt';

const userIds = ['1', '2', '3'];

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const allUsers = useSelector(selectAllUsers);

  useEffect(() => {
    userIds.forEach((id) => {
      dispatch(fetchUserRequest(id));
    });
  }, [dispatch]);

  return (
    <div className="user-list">
      <h1>Users</h1>
      {fold(
        () => <p>No users loaded</p>,
        () => <p>Loading users...</p>,
        (error) => (
          <p className="error">
            Error loading users: {error.message}
          </p>
        ),
        (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
          </ul>
        )
      )(allUsers)}
    </div>
  );
};
