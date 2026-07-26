# Modelling Async Data with ADT (Algebraic Data Types)

## Overview

When working with asynchronous data in React and Redux applications, it's important to model all possible states explicitly. Using Algebraic Data Types (ADT) helps prevent runtime errors and makes state transitions more predictable.

## The Problem

Typically, async data is modeled with separate boolean flags:

```typescript
interface BadAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
```

This approach has several issues:
- Allows impossible states (e.g., `loading: true` and `error: Error` simultaneously)
- Requires multiple null checks
- Easy to forget to reset flags during state transitions

## The Solution: ADT Pattern

Model async data as a discriminated union with explicit states:

```typescript
type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };
```

## Implementation

### Type Definition

```typescript
// src/types/remote-data.ts

export type RemoteData<E, D> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'FAILURE'; error: E }
  | { type: 'SUCCESS'; data: D };

// Helper constructors
export const RemoteData = {
  notAsked: <E, D>(): RemoteData<E, D> => ({ type: 'NOT_ASKED' }),
  loading: <E, D>(): RemoteData<E, D> => ({ type: 'LOADING' }),
  failure: <E, D>(error: E): RemoteData<E, D> => ({ type: 'FAILURE', error }),
  success: <E, D>(data: D): RemoteData<E, D> => ({ type: 'SUCCESS', data }),
};

// Type guards
export const isNotAsked = <E, D>(rd: RemoteData<E, D>): rd is { type: 'NOT_ASKED' } =>
  rd.type === 'NOT_ASKED';

export const isLoading = <E, D>(rd: RemoteData<E, D>): rd is { type: 'LOADING' } =>
  rd.type === 'LOADING';

export const isFailure = <E, D>(rd: RemoteData<E, D>): rd is { type: 'FAILURE'; error: E } =>
  rd.type === 'FAILURE';

export const isSuccess = <E, D>(rd: RemoteData<E, D>): rd is { type: 'SUCCESS'; data: D } =>
  rd.type === 'SUCCESS';

// Utility functions
export const fold = <E, D, R>(
  rd: RemoteData<E, D>,
  handlers: {
    notAsked: () => R;
    loading: () => R;
    failure: (error: E) => R;
    success: (data: D) => R;
  }
): R => {
  switch (rd.type) {
    case 'NOT_ASKED':
      return handlers.notAsked();
    case 'LOADING':
      return handlers.loading();
    case 'FAILURE':
      return handlers.failure(rd.error);
    case 'SUCCESS':
      return handlers.success(rd.data);
  }
};

export const map = <E, D, D2>(
  rd: RemoteData<E, D>,
  fn: (data: D) => D2
): RemoteData<E, D2> => {
  if (rd.type === 'SUCCESS') {
    return RemoteData.success(fn(rd.data));
  }
  return rd as RemoteData<E, D2>;
};

export const getOrElse = <E, D>(rd: RemoteData<E, D>, defaultValue: D): D => {
  return rd.type === 'SUCCESS' ? rd.data : defaultValue;
};
```

### Redux Integration

```typescript
// src/store/users/types.ts

import { RemoteData } from '../../types/remote-data';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  users: RemoteData<string, User[]>;
}
```

```typescript
// src/store/users/actions.ts

import { action } from 'typesafe-actions';
import { User } from './types';

export const fetchUsersRequest = () => action('FETCH_USERS_REQUEST');
export const fetchUsersSuccess = (users: User[]) =>
  action('FETCH_USERS_SUCCESS', users);
export const fetchUsersFailure = (error: string) =>
  action('FETCH_USERS_FAILURE', error);
```

```typescript
// src/store/users/reducer.ts

import { ActionType, getType } from 'typesafe-actions';
import { RemoteData } from '../../types/remote-data';
import * as actions from './actions';
import { UsersState } from './types';

export type UsersAction = ActionType<typeof actions>;

const initialState: UsersState = {
  users: RemoteData.notAsked(),
};

export const usersReducer = (
  state: UsersState = initialState,
  action: UsersAction
): UsersState => {
  switch (action.type) {
    case getType(actions.fetchUsersRequest):
      return {
        ...state,
        users: RemoteData.loading(),
      };
    case getType(actions.fetchUsersSuccess):
      return {
        ...state,
        users: RemoteData.success(action.payload),
      };
    case getType(actions.fetchUsersFailure):
      return {
        ...state,
        users: RemoteData.failure(action.payload),
      };
    default:
      return state;
  }
};
```

### React Component Usage

```typescript
// src/components/UsersList.tsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fold } from '../types/remote-data';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';

export const UsersList: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  return (
    <div>
      <h1>Users</h1>
      {fold(usersData, {
        notAsked: () => <div>Click to load users</div>,
        loading: () => <div>Loading...</div>,
        failure: (error) => <div className="error">Error: {error}</div>,
        success: (users) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        ),
      })}
    </div>
  );
};
```

### Alternative: Pattern Matching with Switch

```typescript
// src/components/UsersListSwitch.tsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchUsersRequest } from '../store/users/actions';

export const UsersListSwitch: React.FC = () => {
  const dispatch = useDispatch();
  const usersData = useSelector((state: RootState) => state.users.users);

  React.useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const renderContent = () => {
    switch (usersData.type) {
      case 'NOT_ASKED':
        return <div>Click to load users</div>;
      case 'LOADING':
        return <div>Loading...</div>;
      case 'FAILURE':
        return <div className="error">Error: {usersData.error}</div>;
      case 'SUCCESS':
        return (
          <ul>
            {usersData.data.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div>
      <h1>Users</h1>
      {renderContent()}
    </div>
  );
};
```

## Benefits

1. **Type Safety**: TypeScript ensures all states are handled
2. **Impossible States Eliminated**: Can't have loading and error simultaneously
3. **Explicit State Transitions**: Clear flow from NOT_ASKED → LOADING → SUCCESS/FAILURE
4. **Better Error Handling**: Errors are first-class citizens
5. **Composability**: Easy to map, chain, and transform data

## Advanced Patterns

### Combining Multiple Remote Data Sources

```typescript
import { RemoteData, isSuccess } from '../types/remote-data';

type CombinedData<E, D1, D2> = RemoteData<E, [D1, D2]>;

export const combine = <E, D1, D2>(
  rd1: RemoteData<E, D1>,
  rd2: RemoteData<E, D2>
): CombinedData<E, D1, D2> => {
  if (rd1.type === 'FAILURE') return rd1;
  if (rd2.type === 'FAILURE') return rd2;
  if (rd1.type === 'LOADING' || rd2.type === 'LOADING') {
    return RemoteData.loading();
  }
  if (rd1.type === 'SUCCESS' && rd2.type === 'SUCCESS') {
    return RemoteData.success([rd1.data, rd2.data]);
  }
  return RemoteData.notAsked();
};
```

### With React Hooks

```typescript
// src/hooks/useRemoteData.ts

import { useState, useCallback } from 'react';
import { RemoteData } from '../types/remote-data';

export const useRemoteData = <E, D>() => {
  const [data, setData] = useState<RemoteData<E, D>>(RemoteData.notAsked());

  const load = useCallback(async (fetcher: () => Promise<D>) => {
    setData(RemoteData.loading());
    try {
      const result = await fetcher();
      setData(RemoteData.success(result));
    } catch (error) {
      setData(RemoteData.failure(error as E));
    }
  }, []);

  const reset = useCallback(() => {
    setData(RemoteData.notAsked());
  }, []);

  return { data, load, reset };
};
```

## Testing

```typescript
// src/types/__tests__/remote-data.test.ts

import { RemoteData, fold, map, getOrElse } from '../remote-data';

describe('RemoteData', () => {
  describe('constructors', () => {
    it('creates notAsked state', () => {
      const rd = RemoteData.notAsked();
      expect(rd.type).toBe('NOT_ASKED');
    });

    it('creates loading state', () => {
      const rd = RemoteData.loading();
      expect(rd.type).toBe('LOADING');
    });

    it('creates failure state', () => {
      const rd = RemoteData.failure('error');
      expect(rd.type).toBe('FAILURE');
      if (rd.type === 'FAILURE') {
        expect(rd.error).toBe('error');
      }
    });

    it('creates success state', () => {
      const rd = RemoteData.success(42);
      expect(rd.type).toBe('SUCCESS');
      if (rd.type === 'SUCCESS') {
        expect(rd.data).toBe(42);
      }
    });
  });

  describe('fold', () => {
    it('handles all states', () => {
      const handlers = {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        failure: (e: string) => `error: ${e}`,
        success: (d: number) => `data: ${d}`,
      };

      expect(fold(RemoteData.notAsked(), handlers)).toBe('not asked');
      expect(fold(RemoteData.loading(), handlers)).toBe('loading');
      expect(fold(RemoteData.failure('oops'), handlers)).toBe('error: oops');
      expect(fold(RemoteData.success(42), handlers)).toBe('data: 42');
    });
  });

  describe('map', () => {
    it('transforms success data', () => {
      const rd = RemoteData.success(10);
      const mapped = map(rd, (x) => x * 2);
      expect(mapped.type).toBe('SUCCESS');
      if (mapped.type === 'SUCCESS') {
        expect(mapped.data).toBe(20);
      }
    });

    it('preserves other states', () => {
      expect(map(RemoteData.notAsked(), (x: number) => x * 2).type).toBe('NOT_ASKED');
      expect(map(RemoteData.loading(), (x: number) => x * 2).type).toBe('LOADING');
      expect(map(RemoteData.failure('err'), (x: number) => x * 2).type).toBe('FAILURE');
    });
  });

  describe('getOrElse', () => {
    it('returns data on success', () => {
      expect(getOrElse(RemoteData.success(42), 0)).toBe(42);
    });

    it('returns default for other states', () => {
      expect(getOrElse(RemoteData.notAsked(), 0)).toBe(0);
      expect(getOrElse(RemoteData.loading(), 0)).toBe(0);
      expect(getOrElse(RemoteData.failure('err'), 0)).toBe(0);
    });
  });
});
```

## Conclusion

Modelling async data with ADTs provides a robust, type-safe way to handle asynchronous operations in React and Redux applications. This pattern eliminates impossible states, improves code maintainability, and leverages TypeScript's type system for better developer experience.
