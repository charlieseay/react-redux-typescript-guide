import {
  success,
  failure,
  loading,
  notAsked,
  isSuccess,
  isFailure,
  isLoading,
  isNotAsked,
  fold,
  map,
  getOrElse,
} from '../redux/async-data-adt';
import { User, UserError, getUserDisplayName, getUserEmail } from './user-example';

describe('AsyncData ADT Examples', () => {
  describe('Type guards', () => {
    it('should correctly identify NotAsked state', () => {
      const data = notAsked<User, UserError>();
      expect(isNotAsked(data)).toBe(true);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Loading state', () => {
      const data = loading<User, UserError>();
      expect(isLoading(data)).toBe(true);
      expect(isNotAsked(data)).toBe(false);
    });

    it('should correctly identify Success state', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      expect(isSuccess(data)).toBe(true);
      expect(data.type === 'Success' && data.data).toEqual(user);
    });

    it('should correctly identify Failure state', () => {
      const error: UserError = { code: 'NOT_FOUND', message: 'User not found' };
      const data = failure<User, UserError>(error);
      expect(isFailure(data)).toBe(true);
      expect(data.type === 'Failure' && data.error).toEqual(error);
    });
  });

  describe('Fold function', () => {
    it('should handle NotAsked state', () => {
      const data = notAsked<User, UserError>();
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'success',
        () => 'failure',
        data
      );
      expect(result).toBe('not-asked');
    });

    it('should handle Success state', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        (u) => u.name,
        () => 'failure',
        data
      );
      expect(result).toBe('John');
    });
  });

  describe('Map function', () => {
    it('should transform success value', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      const mapped = map((u) => u.email, data);
      expect(isSuccess(mapped)).toBe(true);
      expect(mapped.type === 'Success' && mapped.data).toBe('john@example.com');
    });

    it('should preserve failure state', () => {
      const error: UserError = { code: 'NOT_FOUND', message: 'User not found' };
      const data = failure<User, UserError>(error);
      const mapped = map((u) => u.email, data);
      expect(isFailure(mapped)).toBe(true);
    });
  });

  describe('GetOrElse function', () => {
    it('should return value on success', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      const result = getOrElse({ id: 0, name: 'Default', email: '' }, data);
      expect(result).toEqual(user);
    });

    it('should return default on failure', () => {
      const error: UserError = { code: 'NOT_FOUND', message: 'User not found' };
      const data = failure<User, UserError>(error);
      const defaultUser: User = { id: 0, name: 'Default', email: '' };
      const result = getOrElse(defaultUser, data);
      expect(result).toEqual(defaultUser);
    });
  });

  describe('Example functions', () => {
    it('should get display name from user data', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      expect(getUserDisplayName(data)).toBe('John');
    });

    it('should handle error in display name', () => {
      const error: UserError = { code: 'NOT_FOUND', message: 'User not found' };
      const data = failure<User, UserError>(error);
      expect(getUserDisplayName(data)).toBe('Error: User not found');
    });

    it('should extract email from user data', () => {
      const user: User = { id: 1, name: 'John', email: 'john@example.com' };
      const data = success<User, UserError>(user);
      const emailData = getUserEmail(data);
      expect(isSuccess(emailData)).toBe(true);
      expect(emailData.type === 'Success' && emailData.data).toBe('john@example.com');
    });
  });
});
