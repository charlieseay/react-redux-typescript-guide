import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { UsersList } from './UsersList';
import { fetchUsers } from './users.reducer';
import type { UsersState } from './users.reducer';

interface RootState {
  users: UsersState;
}

export const UsersContainer: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsers() as any);
  }, [dispatch]);

  const handleRefresh = React.useCallback(() => {
    dispatch(fetchUsers() as any);
  }, [dispatch]);

  return <UsersList usersData={usersData} onRefresh={handleRefresh} />;
};

export default UsersContainer;
