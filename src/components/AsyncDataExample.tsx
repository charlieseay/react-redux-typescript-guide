import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  AsyncData,
  fold,
  isLoading,
  isSuccess,
  isFailure,
  selectAsyncDataValue,
  selectAsyncDataError,
} from '../redux/async-data';
import { RootState, User, asyncDataActions } from '../redux/async-data/reducer';

/**
 * Example component demonstrating AsyncData ADT usage
 */
const AsyncDataExample: React.FC = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users);

  const handleFetchUsers = () => {
    dispatch(asyncDataActions.request());
    // Simulate async operation
    setTimeout(() => {
      try {
        const mockUsers: User[] = [
          { id: '1', name: 'John Doe', email: 'john@example.com' },
          { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
        ];
        dispatch(asyncDataActions.success(mockUsers));
      } catch (error) {
        dispatch(asyncDataActions.failure(error as Error));
      }
    }, 1000);
  };

  const handleReset = () => {
    dispatch(asyncDataActions.reset());
  };

  // Using fold for pattern matching
  const renderContent = fold<Error, User[], React.ReactNode>(
    () => <p>Click the button to fetch users</p>,
    () => <p>Loading users...</p>,
    (users) => (
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    ),
    (error) => <p style={{ color: 'red' }}>Error: {error.message}</p>
  )(users);

  return (
    <div>
      <h2>Async Data Example</h2>
      <div>
        <button onClick={handleFetchUsers} disabled={isLoading(users)}>
          {isLoading(users) ? 'Loading...' : 'Fetch Users'}
        </button>
        <button onClick={handleReset} style={{ marginLeft: '10px' }}>
          Reset
        </button>
      </div>
      <div style={{ marginTop: '20px' }}>{renderContent}</div>
    </div>
  );
};

export default AsyncDataExample;
