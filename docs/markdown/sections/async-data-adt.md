# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem](#the-problem)
- [The Solution: ADT Pattern](#the-solution-adt-pattern)
- [Implementation](#implementation)
- [Usage with React Components](#usage-with-react-components)
- [Usage with Redux](#usage-with-redux)
- [Advanced Patterns](#advanced-patterns)

## Introduction

When working with asynchronous data in React and Redux applications, it's common to encounter states like loading, success, and error. Using Algebraic Data Types (ADT) provides a type-safe way to model these states and eliminates impossible states.

## The Problem

A naive approach to modeling async data might look like this:

```typescript
interface BadAsyncData<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- It allows impossible states (e.g., `loading: true` with `data` present)
- No compile-time guarantees about which fields are available
- Requires runtime checks for all combinations

## The Solution: ADT Pattern

Using discriminated unions (ADT), we can model async data with mutually exclusive states:

```typescript
type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };
```

This ensures only valid states are representable.

## Implementation

### Basic RemoteData Type

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

// Constructors
export const notAsked = <E, D>(): RemoteData<E, D> => ({
  type: 'NotAsked',
});

export const loading = <E, D>(): RemoteData<E, D> => ({
  type: 'Loading',
});

export const failure = <E, D>(error: E): RemoteData<E, D> => ({
  type: 'Failure',
  error,
});

export const success = <E, D>(data: D): RemoteData<E, D> => ({
  type: 'Success',
  data,
});

// Type guards
export const isNotAsked = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'NotAsked' } => remoteData.type === 'NotAsked';

export const isLoading = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Loading' } => remoteData.type === 'Loading';

export const isFailure = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Failure'; error: E } => remoteData.type === 'Failure';

export const isSuccess = <E, D>(
  remoteData: RemoteData<E, D>
): remoteData is { type: 'Success'; data: D } => remoteData.type === 'Success';

// Utility functions
export const map = <E, D, D2>(
  remoteData: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(remoteData)) {
    return success(fn(remoteData.data));
  }
  return remoteData as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  remoteData: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(remoteData)) {
    return failure(fn(remoteData.error));
  }
  return remoteData as RemoteData<E2, D>;
};

export const fold = <E, D, R>(
  remoteData: RemoteData<E, D>,
  patterns: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (remoteData.type) {
    case 'NotAsked':
      return patterns.notAsked();
    case 'Loading':
      return patterns.loading();
    case 'Failure':
      return patterns.failure(remoteData.error);
    case 'Success':
      return patterns.success(remoteData.data);
  }
};

export const getOrElse = <E, D>(
  remoteData: RemoteData<E, D>,
  defaultValue: D
): D => {
  return isSuccess(remoteData) ? remoteData.data : defaultValue;
};

export const toNullable = <E, D>(
  remoteData: RemoteData<E, D>
): D | null => {
  return isSuccess(remoteData) ? remoteData.data : null;
};
```

## Usage with React Components

### Functional Component Example

```typescript
// src/components/UserProfile.tsx
import React, { useEffect } from 'react';
import * as RemoteData from '../types/remote-data';
import { RemoteData as RD } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userId: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const [userData, setUserData] = React.useState<RD<Error, User>>(
    RemoteData.notAsked()
  );

  useEffect(() => {
    const fetchUser = async () => {
      setUserData(RemoteData.loading());
      
      try {
        const response = await fetch(`/api/users/${userId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const user = await response.json();
        setUserData(RemoteData.success(user));
      } catch (error) {
        setUserData(
          RemoteData.failure(
            error instanceof Error ? error : new Error('Unknown error')
          )
        );
      }
    };

    fetchUser();
  }, [userId]);

  return RemoteData.fold(userData, {
    notAsked: () => <div>Click to load user data</div>,
    loading: () => <div>Loading user...</div>,
    failure: (error) => (
      <div className="error">
        <h3>Error loading user</h3>
        <p>{error.message}</p>
      </div>
    ),
    success: (user) => (
      <div className="user-profile">
        <h2>{user.name}</h2>
        <p>Email: {user.email}</p>
      </div>
    ),
  });
};

export default UserProfile;
```

### Custom Hook Example

```typescript
// src/hooks/useRemoteData.ts
import { useState, useEffect } from 'react';
import * as RemoteData from '../types/remote-data';
import { RemoteData as RD } from '../types/remote-data';

export const useRemoteData = <T>(
  fetchFn: () => Promise<T>,
  deps: React.DependencyList = []
): RD<Error, T> => {
  const [data, setData] = useState<RD<Error, T>>(RemoteData.notAsked());

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setData(RemoteData.loading());

      try {
        const result = await fetchFn();
        if (!cancelled) {
          setData(RemoteData.success(result));
        }
      } catch (error) {
        if (!cancelled) {
          setData(
            RemoteData.failure(
              error instanceof Error ? error : new Error('Unknown error')
            )
          );
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, deps);

  return data;
};

// Usage example
// const userData = useRemoteData(() => fetchUser(userId), [userId]);
```

## Usage with Redux

### Actions

```typescript
// src/store/users/actions.ts
import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUserRequest = (userId: number) =>
  action('FETCH_USER_REQUEST', { userId });

export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', { user });

export const fetchUserFailure = (error: Error) =>
  action('FETCH_USER_FAILURE', { error });
```

### State

```typescript
// src/store/users/types.ts
import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  currentUser: RemoteData<Error, User>;
  usersList: RemoteData<Error, User[]>;
}
```

### Reducer

```typescript
// src/store/users/reducer.ts
import { ActionType, getType } from 'typesafe-actions';
import * as RemoteData from '../../types/remote-data';
import * as actions from './actions';
import { UsersState } from './types';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  currentUser: RemoteData.notAsked(),
  usersList: RemoteData.notAsked(),
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUserRequest):
      return {
        ...state,
        currentUser: RemoteData.loading(),
      };

    case getType(actions.fetchUserSuccess):
      return {
        ...state,
        currentUser: RemoteData.success(action.payload.user),
      };

    case getType(actions.fetchUserFailure):
      return {
        ...state,
        currentUser: RemoteData.failure(action.payload.error),
      };

    default:
      return state;
  }
};
```

### Selectors

```typescript
// src/store/users/selectors.ts
import { createSelector } from 'reselect';
import * as RemoteData from '../../types/remote-data';
import { RootState } from '../types';
import { User } from './types';

export const getCurrentUserRemoteData = (state: RootState) =>
  state.users.currentUser;

export const getCurrentUser = createSelector(
  getCurrentUserRemoteData,
  (remoteData) => RemoteData.toNullable(remoteData)
);

export const isCurrentUserLoading = createSelector(
  getCurrentUserRemoteData,
  (remoteData) => RemoteData.isLoading(remoteData)
);

export const getCurrentUserError = createSelector(
  getCurrentUserRemoteData,
  (remoteData) =>
    RemoteData.isFailure(remoteData) ? remoteData.error : null
);
```

### Connected Component

```typescript
// src/components/ConnectedUserProfile.tsx
import React from 'react';
import { connect } from 'react-redux';
import * as RemoteData from '../types/remote-data';
import { RootState } from '../store/types';
import { fetchUserRequest } from '../store/users/actions';
import { getCurrentUserRemoteData } from '../store/users/selectors';

interface StateProps {
  userData: ReturnType<typeof getCurrentUserRemoteData>;
}

interface DispatchProps {
  fetchUser: (userId: number) => void;
}

interface OwnProps {
  userId: number;
}

type Props = StateProps & DispatchProps & OwnProps;

class ConnectedUserProfile extends React.Component<Props> {
  componentDidMount() {
    this.props.fetchUser(this.props.userId);
  }

  componentDidUpdate(prevProps: Props) {
    if (prevProps.userId !== this.props.userId) {
      this.props.fetchUser(this.props.userId);
    }
  }

  render() {
    return RemoteData.fold(this.props.userData, {
      notAsked: () => <div>Not loaded yet</div>,
      loading: () => <div>Loading user...</div>,
      failure: (error) => (
        <div className="error">
          <h3>Error loading user</h3>
          <p>{error.message}</p>
        </div>
      ),
      success: (user) => (
        <div className="user-profile">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
        </div>
      ),
    });
  }
}

const mapStateToProps = (state: RootState): StateProps => ({
  userData: getCurrentUserRemoteData(state),
});

const mapDispatchToProps: DispatchProps = {
  fetchUser: fetchUserRequest,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ConnectedUserProfile);
```

## Advanced Patterns

### Combining Multiple RemoteData

```typescript
// src/utils/remote-data-combinators.ts
import * as RemoteData from '../types/remote-data';
import { RemoteData as RD } from '../types/remote-data';

export const sequence = <E, D>(
  remoteDataList: RD<E, D>[]
): RD<E, D[]> => {
  const results: D[] = [];

  for (const rd of remoteDataList) {
    if (RemoteData.isNotAsked(rd)) {
      return RemoteData.notAsked();
    }
    if (RemoteData.isLoading(rd)) {
      return RemoteData.loading();
    }
    if (RemoteData.isFailure(rd)) {
      return RemoteData.failure(rd.error);
    }
    if (RemoteData.isSuccess(rd)) {
      results.push(rd.data);
    }
  }

  return RemoteData.success(results);
};

export const combine2 = <E, D1, D2>(
  rd1: RD<E, D1>,
  rd2: RD<E, D2>
): RD<E, [D1, D2]> => {
  if (RemoteData.isNotAsked(rd1) || RemoteData.isNotAsked(rd2)) {
    return RemoteData.notAsked();
  }
  if (RemoteData.isLoading(rd1) || RemoteData.isLoading(rd2)) {
    return RemoteData.loading();
  }
  if (RemoteData.isFailure(rd1)) {
    return RemoteData.failure(rd1.error);
  }
  if (RemoteData.isFailure(rd2)) {
    return RemoteData.failure(rd2.error);
  }
  if (RemoteData.isSuccess(rd1) && RemoteData.isSuccess(rd2)) {
    return RemoteData.success([rd1.data, rd2.data]);
  }
  return RemoteData.notAsked();
};

export const combine3 = <E, D1, D2, D3>(
  rd1: RD<E, D1>,
  rd2: RD<E, D2>,
  rd3: RD<E, D3>
): RD<E, [D1, D2, D3]> => {
  const combined = combine2(rd1, rd2);
  return RemoteData.map(combine2(combined, rd3), ([[d1, d2], d3]) => [
    d1,
    d2,
    d3,
  ]);
};
```

### Usage Example with Combined Data

```typescript
// src/components/Dashboard.tsx
import React from 'react';
import * as RemoteData from '../types/remote-data';
import { combine2 } from '../utils/remote-data-combinators';
import { useRemoteData } from '../hooks/useRemoteData';

interface User {
  id: number;
  name: string;
}

interface Stats {
  totalPosts: number;
  totalComments: number;
}

const Dashboard: React.FC<{ userId: number }> = ({ userId }) => {
  const userData = useRemoteData(() => fetchUser(userId), [userId]);
  const statsData = useRemoteData(() => fetchStats(userId), [userId]);

  const combinedData = combine2(userData, statsData);

  return RemoteData.fold(combinedData, {
    notAsked: () => <div>Not loaded</div>,
    loading: () => <div>Loading dashboard...</div>,
    failure: (error) => <div>Error: {error.message}</div>,
    success: ([user, stats]) => (
      <div>
        <h1>Welcome, {user.name}!</h1>
        <div>
          <p>Total Posts: {stats.totalPosts}</p>
          <p>Total Comments: {stats.totalComments}</p>
        </div>
      </div>
    ),
  });
};

const fetchUser = async (userId: number): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) throw new Error('Failed to fetch user');
  return response.json();
};

const fetchStats = async (userId: number): Promise<Stats> => {
  const response = await fetch(`/api/users/${userId}/stats`);
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
};

export default Dashboard;
```

### Refresh Pattern

```typescript
// src/types/refreshable-data.ts
import { RemoteData } from './remote-data';

export type RefreshableData<E, D> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Refreshing'; data: D }
  | { type: 'Failure'; error: E }
  | { type: 'Success'; data: D };

export const refreshing = <E, D>(data: D): RefreshableData<E, D> => ({
  type: 'Refreshing',
  data,
});

export const isRefreshing = <E, D>(
  data: RefreshableData<E, D>
): data is { type: 'Refreshing'; data: D } => data.type === 'Refreshing';

export const getData = <E, D>(
  data: RefreshableData<E, D>
): D | null => {
  if (data.type === 'Success' || data.type === 'Refreshing') {
    return data.data;
  }
  return null;
};
```

## Conclusion

Using ADTs to model async data provides:
- **Type Safety**: Impossible states are unrepresentable
- **Exhaustive Pattern Matching**: TypeScript ensures all cases are handled
- **Better Developer Experience**: Clear, self-documenting code
- **Easier Testing**: Each state can be tested independently
- **Composability**: Easy to combine and transform async data

This pattern scales well from simple components to complex Redux applications.
