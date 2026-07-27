import {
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
  flatMap,
  getOrElse,
  toUndefined,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked<string>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading<string>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success<string>('test');
      expect(result.type).toBe('Success');
      expect(result.data).toBe('test');
    });

    it('should create Failure state', () => {
      const error = new Error('test error');
      const result = failure<string>(error);
      expect(result.type).toBe('Failure');
      expect(result.error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const result = notAsked<string>();
      expect(isNotAsked(result)).toBe(true);
      expect(isLoading(result)).toBe(false);
      expect(isSuccess(result)).toBe(false);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const result = loading<string>();
      expect(isNotAsked(result)).toBe(false);
      expect(isLoading(result)).toBe(true);
      expect(isSuccess(result)).toBe(false);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const result = success<string>('test');
      expect(isNotAsked(result)).toBe(false);
      expect(isLoading(result)).toBe(false);
      expect(isSuccess(result)).toBe(true);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const result = failure<string>(new Error('test'));
      expect(isNotAsked(result)).toBe(false);
      expect(isLoading(result)).toBe(false);
      expect(isSuccess(result)).toBe(false);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('Utility Functions', () => {
    it('should fold over NotAsked', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
        notAsked<string>()
      );
      expect(result).toBe('notAsked');
    });

    it('should fold over Loading', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
        loading<string>()
      );
      expect(result).toBe('loading');
    });

    it('should fold over Success', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
        success<string>('test')
      );
      expect(result).toBe('success: test');
    });

    it('should fold over Failure', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
        failure<string>(new Error('test error'))
      );
      expect(result).toContain('failure:');
    });

    it('should map over Success', () => {
      const result = map((x) => x.toUpperCase(), success<string>('test'));
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe('TEST');
      }
    });

    it('should not map over Failure', () => {
      const error = new Error('test');
      const result = map((x) => x.toUpperCase(), failure<string>(error));
      expect(isFailure(result)).toBe(true);
      if (isFailure(result)) {
        expect(result.error).toBe(error);
      }
    });

    it('should flatMap over Success', () => {
      const result = flatMap(
        (x) => success<string>(x.toUpperCase()),
        success<string>('test')
      );
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe('TEST');
      }
    });

    it('should getOrElse with default value', () => {
      const result1 = getOrElse('default', success<string>('test'));
      expect(result1).toBe('test');

      const result2 = getOrElse('default', notAsked<string>());
      expect(result2).toBe('default');
    });

    it('should toUndefined', () => {
      const result1 = toUndefined(success<string>('test'));
      expect(result1).toBe('test');

      const result2 = toUndefined(notAsked<string>());
      expect(result2).toBeUndefined();
    });
  });
});
