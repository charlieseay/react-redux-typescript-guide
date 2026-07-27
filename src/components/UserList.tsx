import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, User } from '../redux/store';
import {
  selectUsersData,
  selectUsersLoading,
  selectUsersError,
} from '../redux/selectors';
import { createAsyncThunk } from '../redux/async-data-thunk';
import { fold } from '../redux/async-data-adt';

const fetchUsersThunk = createAsyncThunk<User[]>(() =>
  fetch('/api/users').then((res) => {
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  })
);

export const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsersData);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);
  const remoteUsers = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(fetchUsersThunk);
  }, [dispatch]);

  return (
    <div className="user-list">
      <h2>Users</h2>
      {fold(
        () => <p>Click load to fetch users</p>,
        () => <p>Loading...</p>,
        (err) => <p className="error">Error: {err.message}</p>,
        (data) => (
          <ul>
            {data.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        )
      )(remoteUsers)}
    </div>
  );
};
