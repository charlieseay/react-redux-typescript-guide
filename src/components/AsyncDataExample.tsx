import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
} from '../redux/async-data-adt';
import { createAsyncDataThunk } from '../redux/async-data-thunk';

interface User {
  id: number;
  name: string;
  email: string;
}

const fetchUsers = (): Promise<User[]> =>
  fetch('/api/users')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to fetch users');
      return res.json();
    })
    .catch((error) => {
      throw error instanceof Error ? error : new Error('Unknown error');
    });

const errorHandler = (error: unknown): string =>
  error instanceof Error ? error.message : 'An unexpected error occurred';

export const AsyncDataExample: React.FC = () => {
  const dispatch = useDispatch();
  // Assuming you have a selector for async data state
  // const asyncDataState = useSelector((state: RootState) => state.users);
  // const users = asyncDataState.data;

  useEffect(() => {
    // Dispatch thunk to fetch users
    // dispatch(createAsyncDataThunk(fetchUsers, errorHandler));
  }, [dispatch]);

  // Example of using fold pattern
  // const content = fold(
  //   () => <div>No data loaded yet</div>,
  //   () => <div>Loading...</div>,
  //   (users) => (
  //     <ul>
  //       {users.map((user) => (
  //         <li key={user.id}>{user.name}</li>
  //       ))}
  //     </ul>
  //   ),
  //   (error) => <div>Error: {error}</div>,
  //   users
  // );

  return <div>{/* {content} */}</div>;
};
