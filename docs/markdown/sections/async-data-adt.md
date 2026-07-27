# Modelling Async Data with ADT (Algebraic Data Types)

## Table of Contents
- [Introduction](#introduction)
- [The Problem with Boolean Flags](#the-problem-with-boolean-flags)
- [ADT Approach](#adt-approach)
- [Implementation](#implementation)
- [Usage with React Components](#usage-with-react-components)
- [Usage with Redux](#usage-with-redux)
- [Helper Functions](#helper-functions)
- [Benefits](#benefits)

---

## Introduction

When working with asynchronous data in React and Redux applications, it's common to need to track the state of data fetching operations. A robust way to model this is using Algebraic Data Types (ADT), which makes impossible states impossible to represent.

## The Problem with Boolean Flags

A naive approach uses multiple boolean flags:

```typescript
interface State {
  data: User | null;
  isLoading: boolean;
  error: Error | null;
}
```

This approach has several problems:
- **Impossible states**: You can have `isLoading: true` and `error: Error` at the same time
- **Unclear logic**: What does `isLoading: false, error: null, data: null` mean?
- **Error-prone**: Easy to forget to reset flags when transitioning between states

## ADT Approach

Instead, model async data as a discriminated union with four distinct states:

```typescript
type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };
```

This makes it impossible to represent invalid states!

## Implementation

### Basic Type Definition

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | NotAsked
  | Loading
  | Failure<E>
  | Success<D>;

export interface NotAsked {
  readonly type: 'NOT_ASKED';
}

export interface Loading {
  readonly type: 'LOADING';
}

export interface Failure<E> {
  readonly type: 'FAILURE';
  readonly error: E;
}

export interface Success<D> {
  readonly type: 'SUCCESS';
  readonly data: D;
}
```

### Constructor Functions

```typescript
// src/types/remote-data.ts (continued)

export const notAsked = (): NotAsked => ({
  type: 'NOT_ASKED',
});

export const loading = (): Loading => ({
  type: 'LOADING',
});

export const failure = <E>(error: E): Failure<E> => ({
  type: 'FAILURE',
  error,
});

export const success = <D>(data: D): Success<D> => ({
  type: 'SUCCESS',
  data,
});
```

## Usage with React Components

### Functional Component with Pattern Matching

```typescript
// src/components/UserProfile.tsx

import * as React from 'react';
import { RemoteData } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  userData: RemoteData<Error, User>;
  onRetry: () => void;
}

export const UserProfile: React.FC<Props> = ({ userData, onRetry }) => {
  switch (userData.type) {
    case 'NOT_ASKED':
      return <div>Click fetch to load user data</div>;

    case 'LOADING':
      return <div>Loading user data...</div>;

    case 'FAILURE':
      return (
        <div>
          <p>Error: {userData.error.message}</p>
          <button onClick={onRetry}>Retry</button>
        </div>
      );

    case 'SUCCESS':
      return (
        <div>
          <h2>{userData.data.name}</h2>
          <p>Email: {userData.data.email}</p>
        </div>
      );

    default:
      // TypeScript will ensure this is exhaustive
      const _exhaustiveCheck: never = userData;
      return _exhaustiveCheck;
  }
};
```

### Using Helper Components

```typescript
// src/components/RemoteDataView.tsx

import * as React from 'react';
import { RemoteData } from '../types/remote-data';

interface Props<E, D> {
  data: RemoteData<E, D>;
  notAsked?: () => React.ReactNode;
  loading?: () => React.ReactNode;
  failure?: (error: E) => React.ReactNode;
  success: (data: D) => React.ReactNode;
}

export function RemoteDataView<E, D>(props: Props<E, D>): React.ReactElement {
  const { data } = props;

  switch (data.type) {
    case 'NOT_ASKED':
      return <>{props.notAsked ? props.notAsked() : null}</>;

    case 'LOADING':
      return <>{props.loading ? props.loading() : <div>Loading...</div>}</>;

    case 'FAILURE':
      return (
        <>
          {props.failure
            ? props.failure(data.error)
            : <div>Error occurred</div>}
        </>
      );

    case 'SUCCESS':
      return <>{props.success(data.data)}</>;

    default:
      const _exhaustiveCheck: never = data;
      return _exhaustiveCheck;
  }
}
```

### Usage Example

```typescript
// src/components/UserProfileContainer.tsx

import * as React from 'react';
import { RemoteDataView } from './RemoteDataView';
import { RemoteData, notAsked, loading, failure, success } from '../types/remote-data';

interface User {
  id: number;
  name: string;
  email: string;
}

export const UserProfileContainer: React.FC = () => {
  const [userData, setUserData] = React.useState<RemoteData<Error, User>>(notAsked());

  const fetchUser = async () => {
    setUserData(loading());
    try {
      const response = await fetch('/api/user/1');
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      const user = await response.json();
      setUserData(success(user));
    } catch (error) {
      setUserData(failure(error as Error));
    }
  };

  return (
    <div>
      <button onClick={fetchUser}>Fetch User</button>
      <RemoteDataView
        data={userData}
        notAsked={() => <p>No data loaded yet</p>}
        loading={() => <p>Loading user...</p>}
        failure={(error) => <p>Error: {error.message}</p>}
        success={(user) => (
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        )}
      />
    </div>
  );
};
```

## Usage with Redux

### State Definition

```typescript
// src/store/users/types.ts

import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  userList: RemoteData<string, User[]>;
  selectedUser: RemoteData<string, User>;
}
```

### Actions

```typescript
// src/store/users/actions.ts

import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);

export const fetchUserRequest = (id: number) =>
  action('FETCH_USER_REQUEST', id);
export const fetchUserSuccess = (user: User) =>
  action('FETCH_USER_SUCCESS', user);
export const fetchUserFailure = (error: string) =>
  action('FETCH_USER_FAILURE', error);
```

### Reducer

```typescript
// src/store/users/reducer.ts

import { ActionType, getType } from 'typesafe-actions';
import * as actions from './actions';
import { UsersState } from './types';
import { notAsked, loading, success, failure } from '../../types/remote-data';

type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  userList: notAsked(),
  selectedUser: notAsked(),
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return {
        ...state,
        userList: loading(),
      };

    case getType(actions.fetchUsersSuccess):
      return {
        ...state,
        userList: success(action.payload),
      };

    case getType(actions.fetchUsersFailure):
      return {
        ...state,
        userList: failure(action.payload),
      };

    case getType(actions.fetchUserRequest):
      return {
        ...state,
        selectedUser: loading(),
      };

    case getType(actions.fetchUserSuccess):
      return {
        ...state,
        selectedUser: success(action.payload),
      };

    case getType(actions.fetchUserFailure):
      return {
        ...state,
        selectedUser: failure(action.payload),
      };

    default:
      return state;
  }
};
```

### Connected Component

```typescript
// src/components/UserListContainer.tsx

import * as React from 'react';
import { connect } from 'react-redux';
import { Dispatch } from 'redux';
import { RootState } from '../store';
import * as actions from '../store/users/actions';
import { RemoteDataView } from './RemoteDataView';
import { User } from '../store/users/types';

interface StateProps {
  userList: RootState['users']['userList'];
}

interface DispatchProps {
  fetchUsers: () => void;
}

type Props = StateProps & DispatchProps;

const UserListComponent: React.FC<Props> = ({ userList, fetchUsers }) => {
  React.useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <RemoteDataView
      data={userList}
      loading={() => <div>Loading users...</div>}
      failure={(error) => <div>Error: {error}</div>}
      success={(users) => (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      )}
    />
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  userList: state.users.userList,
});

const mapDispatchToProps = (dispatch: Dispatch): DispatchProps => ({
  fetchUsers: () => dispatch(actions.fetchUsersRequest()),
});

export const UserListContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(UserListComponent);
```

## Helper Functions

### Type Guards

```typescript
// src/types/remote-data.ts (continued)

export const isNotAsked = <E, D>(
  data: RemoteData<E, D>
): data is NotAsked => data.type === 'NOT_ASKED';

export const isLoading = <E, D>(
  data: RemoteData<E, D>
): data is Loading => data.type === 'LOADING';

export const isFailure = <E, D>(
  data: RemoteData<E, D>
): data is Failure<E> => data.type === 'FAILURE';

export const isSuccess = <E, D>(
  data: RemoteData<E, D>
): data is Success<D> => data.type === 'SUCCESS';
```

### Utility Functions

```typescript
// src/types/remote-data.ts (continued)

export const map = <E, D, D2>(
  data: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (isSuccess(data)) {
    return success(fn(data.data));
  }
  return data as RemoteData<E, D2>;
};

export const mapError = <E, E2, D>(
  data: RemoteData<E, D>,
  fn: (error: E) => E2
): RemoteData<E2, D> => {
  if (isFailure(data)) {
    return failure(fn(data.error));
  }
  return data as RemoteData<E2, D>;
};

export const getOrElse = <E, D>(
  data: RemoteData<E, D>,
  defaultValue: D
): D => {
  if (isSuccess(data)) {
    return data.data;
  }
  return defaultValue;
};

export const fold = <E, D, R>(
  data: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (data.type) {
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'FAILURE':
      return handlers.failure(data.error);
    case 'SUCCESS':
      return handlers.success(data.data);
    default:
      const _exhaustiveCheck: never = data;
      return _exhaustiveCheck;
  }
};

export const chain = <E, D, D2>(
  data: RemoteData<E, D>,
  fn: (data: D) => RemoteData<E, D2>
): RemoteData<E, D2> => {
  if (isSuccess(data)) {
    return fn(data.data);
  }
  return data as RemoteData<E, D2>;
};
```

### Usage of Helper Functions

```typescript
import { map, getOrElse, fold } from '../types/remote-data';

// Map over success data
const userNames = map(userData, (user) => user.name);

// Get data with fallback
const user = getOrElse(userData, { id: 0, name: 'Guest', email: '' });

// Fold to a single value
const message = fold(userData, {
  notAsked: () => 'No data',
  loading: () => 'Loading...',
  failure: (error) => `Error: ${error.message}`,
  success: (user) => `Hello, ${user.name}!`,
});
```

## Benefits

1. **Type Safety**: TypeScript ensures you handle all possible states
2. **Impossible States Are Impossible**: Can't have contradictory flags
3. **Explicit State Transitions**: Clear when and how state changes
4. **Better Code Organization**: Pattern matching makes logic clear
5. **Composability**: Helper functions enable functional composition
6. **Maintainability**: Adding new states or changing logic is straightforward
7. **Self-Documenting**: The type itself documents all possible states

## Comparison

### Before (Boolean Flags)

```typescript
if (!isLoading && !error && data) {
  // success case - but what if someone forgets to check all flags?
}
```

### After (ADT)

```typescript
if (isSuccess(userData)) {
  // TypeScript knows userData.data exists here
  console.log(userData.data.name);
}
```

The ADT approach is more robust, type-safe, and maintainable!
