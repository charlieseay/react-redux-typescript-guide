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
  mapError,
  flatMap,
  getOrElse,
} from '../types';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = notAsked();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = loading();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = success(42);
      expect(state.type).toBe('Success');
      expect(state.value).toBe(42);
    });

    it('should create Failure state', () => {
      const error = new Error('Test error');
      const state = failure(error);
      expect(state.type).toBe('Failure');
      expect(state.error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = notAsked<Error, number>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = loading<Error, number>();
      expect(isLoading(state)).toBe(true);
    });

    it('should correctly identify Success', () => {
      const state = success<Error, number>(42);
      expect(isSuccess(state)).toBe(true);
    });

    it('should correctly identify Failure', () => {
      const error = new Error('Test');
      const state = failure<Error, number>(error);
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all states correctly', () => {
      const handler = fold<Error, number, string>({
        onNotAsked: () => 'not asked',
        onLoading: () => 'loading',
        onSuccess: (value) => `success: ${value}`,
        onFailure: (error) => `failure: ${error.message}`,
      });

      expect(handler(notAsked())).toBe('not asked');
      expect(handler(loading())).toBe('loading');
      expect(handler(success(42))).toBe('success: 42');
      expect(handler(failure(new Error('test')))).toBe('failure: test');
    });
  });

  describe('Map', () => {
    it('should map success value', () => {
      const state = success<Error, number>(5);
      const mapped = map<Error, number, number>((x) => x * 2)(state);
      expect(isSuccess(mapped) && mapped.value).toBe(10);
    });

    it('should preserve other states', () => {
      expect(isNotAsked(map<Error, number, number>((x) => x * 2)(notAsked()))).toBe(true);
      expect(isLoading(map<Error, number, number>((x) => x * 2)(loading()))).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map error value', () => {
      const error = new Error('original');
      const state = failure<Error, number>(error);
      const mapped = mapError<Error, string, number>((e) => e.message)(state);
      expect(isFailure(mapped) && mapped.error).toBe('original');
    });
  });

  describe('FlatMap', () => {
    it('should chain async operations', () => {
      const state = success<Error, number>(5);
      const result = flatMap<Error, number, number>((x) => success(x * 2))(state);
      expect(isSuccess(result) && result.value).toBe(10);
    });

    it('should preserve failure state', () => {
      const error = new Error('test');
      const state = failure<Error, number>(error);
      const result = flatMap<Error, number, number>((x) => success(x * 2))(state);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return value on success', () => {
      const state = success<Error, number>(42);
      expect(getOrElse<Error, number>(0)(state)).toBe(42);
    });

    it('should return default on other states', () => {
      expect(getOrElse<Error, number>(0)(notAsked())).toBe(0);
      expect(getOrElse<Error, number>(0)(loading())).toBe(0);
      expect(getOrElse<Error, number>(0)(failure(new Error('test')))).toBe(0);
    });
  });
});
