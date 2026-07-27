import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  map,
  fold,
  getOrElse,
} from '../types';

describe('AsyncData ADT', () => {
  describe('Type Guards', () => {
    it('should correctly identify NotAsked state', () => {
      const data: AsyncData<Error, string> = { type: 'NotAsked' };
      expect(isNotAsked(data)).toBe(true);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Loading state', () => {
      const data: AsyncData<Error, string> = { type: 'Loading' };
      expect(isLoading(data)).toBe(true);
      expect(isNotAsked(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Success state', () => {
      const data: AsyncData<Error, string> = { type: 'Success', value: 'test' };
      expect(isSuccess(data)).toBe(true);
      expect(isNotAsked(data)).toBe(false);
      expect(isLoading(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Failure state', () => {
      const error = new Error('test error');
      const data: AsyncData<Error, string> = { type: 'Failure', error };
      expect(isFailure(data)).toBe(true);
      expect(isNotAsked(data)).toBe(false);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
    });
  });

  describe('map', () => {
    it('should map over Success value', () => {
      const data: AsyncData<Error, number> = { type: 'Success', value: 5 };
      const result = map((x) => x * 2)(data);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.value).toBe(10);
      }
    });

    it('should not map over other states', () => {
      const notAskedData: AsyncData<Error, number> = { type: 'NotAsked' };
      const loadingData: AsyncData<Error, number> = { type: 'Loading' };
      const errorData: AsyncData<Error, number> = { type: 'Failure', error: new Error('test') };

      expect(map((x) => x * 2)(notAskedData)).toEqual(notAskedData);
      expect(map((x) => x * 2)(loadingData)).toEqual(loadingData);
      expect(map((x) => x * 2)(errorData)).toEqual(errorData);
    });
  });

  describe('fold', () => {
    it('should handle all states correctly', () => {
      const handler = {
        onNotAsked: () => 'not asked',
        onLoading: () => 'loading',
        onSuccess: (value: string) => `success: ${value}`,
        onFailure: (error: Error) => `failure: ${error.message}`,
      };

      expect(fold(handler)({ type: 'NotAsked' })).toBe('not asked');
      expect(fold(handler)({ type: 'Loading' })).toBe('loading');
      expect(fold(handler)({ type: 'Success', value: 'data' })).toBe('success: data');
      expect(fold(handler)({ type: 'Failure', error: new Error('oops') })).toBe('failure: oops');
    });
  });

  describe('getOrElse', () => {
    it('should return value for Success state', () => {
      const data: AsyncData<Error, string> = { type: 'Success', value: 'test' };
      expect(getOrElse('default')(data)).toBe('test');
    });

    it('should return default for other states', () => {
      expect(getOrElse('default')({ type: 'NotAsked' })).toBe('default');
      expect(getOrElse('default')({ type: 'Loading' })).toBe('default');
      expect(getOrElse('default')({ type: 'Failure', error: new Error('test') })).toBe('default');
    });
  });
});
