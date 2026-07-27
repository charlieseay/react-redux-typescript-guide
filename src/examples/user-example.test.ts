import {
  RemoteData,
  notAsked,
  loading,
  success,
  failure,
  map,
  fold,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  getError,
} from '../redux/async-data-adt';
import { User, ApiError, getUserDisplayName, getUserStatus } from './user-example';

describe('AsyncData ADT', () => {
  describe('Constructor functions', () => {
    it('should create NotAsked state', () => {
      const state: RemoteData<ApiError, User> = notAsked();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state: RemoteData<ApiError, User> = loading();
      expect(state.type).toBe('Loading');
    });

    it('should create Failure state', () => {
      const error: ApiError = { code: 'ERR_001', message: 'Test error' };
      const state: RemoteData<ApiError, User> = failure(error);
      expect(state.type).toBe('Failure');
      if (state.type === 'Failure') {
        expect(state.error).toEqual(error);
      }
    });

    it('should create Success state', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const state: RemoteData<ApiError, User> = success(user);
      expect(state.type).toBe('Success');
      if (state.type === 'Success') {
        expect(state.data).toEqual(user);
      }
    });
  });

  describe('Utility functions', () => {
    it('should check if state is loading', () => {
      expect(isLoading(loading())).toBe(true);
      expect(isLoading(notAsked())).toBe(false);
    });

    it('should check if state is success', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      expect(isSuccess(success(user))).toBe(true);
      expect(isSuccess(loading())).toBe(false);
    });

    it('should check if state is failure', () => {
      const error: ApiError = { code: 'ERR_001', message: 'Test error' };
      expect(isFailure(failure(error))).toBe(true);
      expect(isFailure(loading())).toBe(false);
    });

    it('should get value or default', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const defaultUser: User = { id: 0, name: 'Default', email: 'default@example.com' };

      expect(getOrElse(defaultUser)(success(user))).toEqual(user);
      expect(getOrElse(defaultUser)(loading())).toEqual(defaultUser);
    });

    it('should get error or null', () => {
      const error: ApiError = { code: 'ERR_001', message: 'Test error' };
      expect(getError(failure(error))).toEqual(error);
      expect(getError(loading())).toBeNull();
    });
  });

  describe('Map function', () => {
    it('should transform success data', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const result = map((u: User) => u.name)(success(user));
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.data).toBe('John');
      }
    });

    it('should preserve other states', () => {
      const result = map((u: User) => u.name)(loading());
      expect(result.type).toBe('Loading');
    });
  });

  describe('Fold function', () => {
    it('should handle all states', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const error: ApiError = { code: 'ERR_001', message: 'Test error' };

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          () => 'failure',
          () => 'success'
        )(notAsked())
      ).toBe('not-asked');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          () => 'failure',
          () => 'success'
        )(loading())
      ).toBe('loading');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          () => 'failure',
          () => 'success'
        )(failure(error))
      ).toBe('failure');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          () => 'failure',
          () => 'success'
        )(success(user))
      ).toBe('success');
    });
  });

  describe('Example functions', () => {
    it('should get user display name', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const result = getUserDisplayName(success(user));
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.data).toBe('John (john@example.com)');
      }
    });

    it('should get user status', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const error: ApiError = { code: 'ERR_001', message: 'Test error' };

      expect(getUserStatus(notAsked())).toBe('Not loaded');
      expect(getUserStatus(loading())).toBe('Loading user...');
      expect(getUserStatus(failure(error))).toBe('Error: Test error');
      expect(getUserStatus(success(user))).toBe('Loaded: John');
    });
  });
});
