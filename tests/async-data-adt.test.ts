import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getAsyncDataValue,
  getAsyncDataError,
  foldAsyncData,
  mapAsyncData,
  flatMapAsyncData,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructor functions', () => {
    it('should create NotAsked state', () => {
      const state = AsyncData.notAsked<string>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = AsyncData.loading<string>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = AsyncData.success('data');
      expect(state.type).toBe('Success');
      expect(isSuccess(state) && state.data).toBe('data');
    });

    it('should create Failure state', () => {
      const state = AsyncData.failure('error');
      expect(state.type).toBe('Failure');
      expect(isFailure(state) && state.error).toBe('error');
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = AsyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = AsyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
    });

    it('should correctly identify Success', () => {
      const state = AsyncData.success('data');
      expect(isSuccess(state)).toBe(true);
    });

    it('should correctly identify Failure', () => {
      const state = AsyncData.failure('error');
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('Utility functions', () => {
    it('should get value from Success state', () => {
      const state = AsyncData.success('data');
      expect(getAsyncDataValue(state)).toBe('data');
    });

    it('should return null for non-Success states', () => {
      expect(getAsyncDataValue(AsyncData.notAsked())).toBeNull();
      expect(getAsyncDataValue(AsyncData.loading())).toBeNull();
      expect(getAsyncDataValue(AsyncData.failure('error'))).toBeNull();
    });

    it('should get error from Failure state', () => {
      const state = AsyncData.failure('error');
      expect(getAsyncDataError(state)).toBe('error');
    });

    it('should return null for non-Failure states', () => {
      expect(getAsyncDataError(AsyncData.notAsked())).toBeNull();
      expect(getAsyncDataError(AsyncData.loading())).toBeNull();
      expect(getAsyncDataError(AsyncData.success('data'))).toBeNull();
    });
  });

  describe('Fold pattern', () => {
    it('should handle all cases exhaustively', () => {
      const state = AsyncData.success('data');
      const result = foldAsyncData(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`,
        state
      );
      expect(result).toBe('success: data');
    });
  });

  describe('Map function', () => {
    it('should transform Success value', () => {
      const state = AsyncData.success(5);
      const mapped = mapAsyncData((x) => x * 2, state);
      expect(isSuccess(mapped) && mapped.data).toBe(10);
    });

    it('should preserve non-Success states', () => {
      const state = AsyncData.loading<number>();
      const mapped = mapAsyncData((x) => x * 2, state);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('FlatMap function', () => {
    it('should chain async operations', () => {
      const state = AsyncData.success(5);
      const chained = flatMapAsyncData(
        (x) => AsyncData.success(x * 2),
        state
      );
      expect(isSuccess(chained) && chained.data).toBe(10);
    });

    it('should preserve non-Success states', () => {
      const state = AsyncData.failure('error');
      const chained = flatMapAsyncData(
        (x: number) => AsyncData.success(x * 2),
        state
      );
      expect(isFailure(chained)).toBe(true);
    });
  });
});
