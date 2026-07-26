import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as RD from '../redux/async-data-adt';
import { fetchUsersRequest } from '../redux/user/actions';
import { selectUsersRemoteData } from '../redux/user/selectors';

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const usersRemoteData = useSelector(selectUsersRemoteData);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div className="user-list">
      <h1>Users</h1>
      {RD.fold(
        () => <button onClick={() => dispatch(fetchUsersRequest())}>Load Users</button>,
        () => <div>Loading users...</div>,
        (error) => (
          <div className="error">
            <p>Error: {error.message}</p>
            <button onClick={() => dispatch(fetchUsersRequest())}>Retry</button>
          </div>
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
      )(usersRemoteData)}
    </div>
  );
};
