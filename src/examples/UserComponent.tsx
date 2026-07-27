import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import {
  selectAsyncData,
  selectIsLoading,
  selectError,
} from '../redux/async-data-selectors';
import { User, UserError } from './user-example';

export const UserComponent: React.FC = () => {
  const dispatch = useDispatch();
  const asyncData = useSelector(selectAsyncData);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch({ type: 'FETCH_USER' });
  }, [dispatch]);

  return (
    <AsyncDataComponent<User, UserError>
      data={asyncData}
      onNotAsked={() => <div>Click to load user</div>}
      onLoading={() => <div>Loading user...</div>}
      onSuccess={(user) => (
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      )}
      onFailure={(err) => (
        <div>
          <p>Error: {err.message}</p>
          <p>Code: {err.code}</p>
        </div>
      )}
    />
  );
};
