import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAsyncData } from '../redux/async-data-hooks';
import { fold, isLoading, isSuccess, isFailure } from '../redux/async-data-adt';
import { userActions } from './user-async-data.example';

interface RootState {
  user: any;
}

export const UserAsyncDataComponent: React.FC = () => {
  const dispatch = useDispatch();
  const { data, isLoading: loading, value, error } = useAsyncData(
    (state: RootState) => state.user
  );

  useEffect(() => {
    dispatch(userActions.request());
    // Simulate API call
    setTimeout(() => {
      dispatch(
        userActions.success({
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
        })
      );
    }, 1000);
  }, [dispatch]);

  return (
    <div>
      {fold(
        () => <div>Not asked yet</div>,
        () => <div>Loading...</div>,
        (user) => (
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        ),
        (error) => <div>Error: {error.message}</div>,
        data
      )}
    </div>
  );
};
