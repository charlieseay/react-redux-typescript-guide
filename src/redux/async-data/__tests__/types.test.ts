import {
  AsyncData,
  notAsked,
  loading,
  success,
  failure,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
  map,
  chain,
  getOrElse,
} from '../types';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked<Error, string>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading<Error, string>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success<Error, string>('data');
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.data).toBe('data');
      }
    });

    it('should create Failure state', () => {
      const error = new Error('test error');
      const result = failure<Error, string>(error);
      expect(result.type).toBe('Failure');
      if (result.type === 'Failure') {
        expect(result.error).toBe(error);
      }
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const ad = notAsked<Error, string>();
      expect(isNotAsked(ad)).toBe(true);
      expect(isLoading(ad)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const ad = loading<Error, string>();
      expect(isLoading(ad)).toBe(true);
      expect(isSuccess(ad)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const ad = success<Error, string>('data');
      expect(isSuccess(ad)).toBe(true);
      expect(isFailure(ad)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const ad = failure<Error, string>(new Error('test'));
      expect(isFailure(ad)).toBe(true);
      expect(isSuccess(ad)).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle NotAsked case', () => {
      const ad = notAsked<Error, string>();
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(ad);
      expect(result).toBe('not-asked');
    });

    it('should handle Loading case', () => {
      const ad = loading<Error, string>();
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(ad);
      expect(result).toBe('loading');
    });

    it('should handle Success case', () => {
      const ad = success<Error, string>('test-data');
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(ad);
      expect(result).toBe('success: test-data');
    });

    it('should handle Failure case', () => {
      const error = new Error('test error');
      const ad = failure<Error, string>(error);
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        (err) => `failure: ${err.message}`,
        () => 'success'
      )(ad);
      expect(result).toBe('failure: test error');
    });
  });

  describe('Map', () => {
    it('should map over Success value', () => {
      const ad = success<Error, number>(5);
      const result = map((n) => n * 2)(ad);
      expect(isSuccess(result)).toBe(true);
      if (result.type === 'Success') {
        expect(result.data).toBe(10);
      }
    });

    it('should preserve other states', () => {
      const ad = loading<Error, number>();
      const result = map((n) => n * 2)(ad);
      expect(isLoading(result)).toBe(true);
    });
  });

  describe('Chain', () => {
    it('should chain AsyncData operations', () => {
      const ad = success<Error, number>(5);
      const result = chain((n) => success<Error, number>(n * 2))(ad);
      expect(isSuccess(result)).toBe(true);
      if (result.type === 'Success') {
        expect(result.data).toBe(10);
      }
    });

    it('should short-circuit on Failure', () => {
      const error = new Error('test');
      const ad = failure<Error, number>(error);
      const result = chain((n) => success<Error, number>(n * 2))(ad);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data on Success', () => {
      const ad = success<Error, string>('test');
      const result = getOrElse('default')(ad);
      expect(result).toBe('test');
    });

    it('should return default on other states', () => {
      const ad = loading<Error, string>();
      const result = getOrElse('default')(ad);
      expect(result).toBe('default');
    });
  });
});
