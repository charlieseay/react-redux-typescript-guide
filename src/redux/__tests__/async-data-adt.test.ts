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
  mapError,
  getOrElse,
  toNullable,
} from '../async-data-adt';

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
      expect(state.data).toBe(42);
    });

    it('should create Failure state', () => {
      const state = failure('Error message');
      expect(state.type).toBe('Failure');
      expect(state.error).toBe('Error message');
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = notAsked();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = loading();
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = success(42);
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = failure('Error');
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all cases', () => {
      const foldFn = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
      );

      expect(foldFn(notAsked())).toBe('notAsked');
      expect(foldFn(loading())).toBe('loading');
      expect(foldFn(success(42))).toBe('success: 42');
      expect(foldFn(failure('Error'))).toBe('failure: Error');
    });
  });

  describe('Map', () => {
    it('should map over Success', () => {
      const state = success(5);
      const mapped = map((x) => x * 2)(state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(10);
      }
    });

    it('should not map over other states', () => {
      const notAskedState = notAsked();
      const mapped = map((x: number) => x * 2)(notAskedState);
      expect(isNotAsked(mapped)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should flatMap over Success', () => {
      const state = success(5);
      const flatMapped = flatMap((x) => success(x * 2))(state);
      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.data).toBe(10);
      }
    });

    it('should handle failure in flatMap', () => {
      const state = success(5);
      const flatMapped = flatMap(() => failure('Error'))(state);
      expect(isFailure(flatMapped)).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map over Failure', () => {
      const state = failure('Error');
      const mapped = mapError((e) => `Mapped: ${e}`)(state);
      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error).toBe('Mapped: Error');
      }
    });

    it('should not map over other states', () => {
      const state = success(42);
      const mapped = mapError((e: string) => `Mapped: ${e}`)(state);
      expect(isSuccess(mapped)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data on Success', () => {
      const state = success(42);
      expect(getOrElse(0)(state)).toBe(42);
    });

    it('should return default on other states', () => {
      expect(getOrElse(0)(notAsked())).toBe(0);
      expect(getOrElse(0)(loading())).toBe(0);
      expect(getOrElse(0)(failure('Error'))).toBe(0);
    });
  });

  describe('ToNullable', () => {
    it('should return data on Success', () => {
      const state = success(42);
      expect(toNullable(state)).toBe(42);
    });

    it('should return null on other states', () => {
      expect(toNullable(notAsked())).toBe(null);
      expect(toNullable(loading())).toBe(null);
      expect(toNullable(failure('Error'))).toBe(null);
    });
  });
});
