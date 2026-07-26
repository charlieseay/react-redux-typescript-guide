import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
  map,
  mapError,
  flatMap,
  getOrElse,
  toNullable,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = AsyncData.notAsked<number>();
      expect(isNotAsked(state)).toBe(true);
    });

    it('should create Loading state', () => {
      const state = AsyncData.loading<number>();
      expect(isLoading(state)).toBe(true);
    });

    it('should create Success state', () => {
      const state = AsyncData.success<number>(42);
      expect(isSuccess(state)).toBe(true);
      if (isSuccess(state)) {
        expect(state.data).toBe(42);
      }
    });

    it('should create Failure state', () => {
      const state = AsyncData.failure<number>('Error message');
      expect(isFailure(state)).toBe(true);
      if (isFailure(state)) {
        expect(state.error).toBe('Error message');
      }
    });
  });

  describe('fold', () => {
    it('should handle all states correctly', () => {
      const notAsked = AsyncData.notAsked<number>();
      const loading = AsyncData.loading<number>();
      const success = AsyncData.success<number>(42);
      const failure = AsyncData.failure<number>('Error');

      const handler = {
        onNotAsked: () => 'notAsked',
        onLoading: () => 'loading',
        onSuccess: (data: number) => `success: ${data}`,
        onFailure: (error: string) => `failure: ${error}`,
      };

      expect(fold(handler.onNotAsked, handler.onLoading, handler.onSuccess, handler.onFailure, notAsked)).toBe('notAsked');
      expect(fold(handler.onNotAsked, handler.onLoading, handler.onSuccess, handler.onFailure, loading)).toBe('loading');
      expect(fold(handler.onNotAsked, handler.onLoading, handler.onSuccess, handler.onFailure, success)).toBe('success: 42');
      expect(fold(handler.onNotAsked, handler.onLoading, handler.onSuccess, handler.onFailure, failure)).toBe('failure: Error');
    });
  });

  describe('map', () => {
    it('should map success value', () => {
      const state = AsyncData.success<number>(10);
      const mapped = map((x) => x * 2, state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(20);
      }
    });

    it('should not map non-success states', () => {
      const loading = AsyncData.loading<number>();
      const mapped = map((x) => x * 2, loading);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('mapError', () => {
    it('should map error value', () => {
      const state = AsyncData.failure<number>('error');
      const mapped = mapError((e) => e.toUpperCase(), state);
      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error).toBe('ERROR');
      }
    });
  });

  describe('flatMap', () => {
    it('should flatMap success value', () => {
      const state = AsyncData.success<number>(10);
      const flatMapped = flatMap((x) => AsyncData.success(x * 2), state);
      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.data).toBe(20);
      }
    });

    it('should preserve failure state', () => {
      const state = AsyncData.failure<number>('error');
      const flatMapped = flatMap((x) => AsyncData.success(x * 2), state);
      expect(isFailure(flatMapped)).toBe(true);
    });
  });

  describe('getOrElse', () => {
    it('should return success value', () => {
      const state = AsyncData.success<number>(42);
      expect(getOrElse(0, state)).toBe(42);
    });

    it('should return default value for non-success states', () => {
      const loading = AsyncData.loading<number>();
      expect(getOrElse(0, loading)).toBe(0);
    });
  });

  describe('toNullable', () => {
    it('should return data for success state', () => {
      const state = AsyncData.success<number>(42);
      expect(toNullable(state)).toBe(42);
    });

    it('should return null for non-success states', () => {
      const loading = AsyncData.loading<number>();
      expect(toNullable(loading)).toBeNull();
    });
  });
});
