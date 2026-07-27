import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AsyncData, fold } from '../redux/async-data';
import { User, ApiError, fetchUsersActions } from '../redux/async-data/actions';
import { usersReducer } from '../redux/async-data/reducer';

interface RootState {
  users: AsyncData<ApiError, User[]>;
}

const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(fetchUsersActions.request());
    // Simulate API call
    setTimeout(() => {
      dispatch(
        fetchUsersActions.success([
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
        ])
      );
    }, 1000);
  }, [dispatch]);

  return (
    <div>
      {fold<ApiError, User[], React.ReactNode>({
        onNotAsked: () => <p>Click to load users</p>,
        onLoading: () => <p>Loading users...</p>,
        onSuccess: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        ),
        onFailure: (error) => <p>Error: {error.message}</p>,
      })(usersData)}
    </div>
  );
};

export default UsersList;
