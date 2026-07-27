import {
  asyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getAsyncDataValue,
  getAsyncDataError,
  isAsyncDataPending,
  isAsyncDataSettled,
  foldAsyncData,
  mapAsyncData,
  chainAsyncData,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Factory functions', () => {
    it('should create NotAsked state', () => {
      const state = asyncData.notAsked();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = asyncData.loading();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state with payload', () => {
      const payload = { id: 1, name: 'Test' };
      const state = asyncData.success(payload);
      expect(state.type).toBe('Success');
      expect(state.payload).toEqual(payload);
    });

    it('should create Failure state with error', () => {
      const error = 'Test error';
      const state = asyncData.failure(error);
      expect(state.type).toBe('Failure');
      expect(state.error).toBe(error);
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = asyncData.notAsked();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = asyncData.loading();
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = asyncData.success(42);
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = asyncData.failure('error');
      expect(isFailure(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
    });
  });

  describe('Utility functions', () => {
    it('should get value from Success state', () => {
      const state = asyncData.success(42);
      expect(getAsyncDataValue(state)).toBe(42);
    });

    it('should return null for non-Success states', () => {
      expect(getAsyncDataValue(asyncData.notAsked())).toBeNull();
      expect(getAsyncDataValue(asyncData.loading())).toBeNull();
      expect(getAsyncDataValue(asyncData.failure('error'))).toBeNull();
    });

    it('should get error from Failure state', () => {
      const state = asyncData.failure('test error');
      expect(getAsyncDataError(state)).toBe('test error');
    });

    it('should return null for non-Failure states', () => {
      expect(getAsyncDataError(asyncData.notAsked())).toBeNull();
      expect(getAsyncDataError(asyncData.loading())).toBeNull();
      expect(getAsyncDataError(asyncData.success(42))).toBeNull();
    });

    it('should identify pending states', () => {
      expect(isAsyncDataPending(asyncData.notAsked())).toBe(true);
      expect(isAsyncDataPending(asyncData.loading())).toBe(true);
      expect(isAsyncDataPending(asyncData.success(42))).toBe(false);
      expect(isAsyncDataPending(asyncData.failure('error'))).toBe(false);
    });

    it('should identify settled states', () => {
      expect(isAsyncDataSettled(asyncData.success(42))).toBe(true);
      expect(isAsyncDataSettled(asyncData.failure('error'))).toBe(true);
      expect(isAsyncDataSettled(asyncData.notAsked())).toBe(false);
      expect(isAsyncDataSettled(asyncData.loading())).toBe(false);
    });
  });

  describe('Fold function', () => {
    it('should handle all states correctly', () => {
      const fold = foldAsyncData(
        () => 'notAsked',
        () => 'loading',
        (value) => `success: ${value}`,
        (error) => `failure: ${error}`
      );

      expect(fold(asyncData.notAsked())).toBe('notAsked');
      expect(fold(asyncData.loading())).toBe('loading');
      expect(fold(asyncData.success(42))).toBe('success: 42');
      expect(fold(asyncData.failure('error'))).toBe('failure: error');
    });
  });

  describe('Map function', () => {
    it('should transform Success values', () => {
      const state = asyncData.success(5);
      const mapped = mapAsyncData((x) => x * 2)(state);
      expect(isSuccess(mapped) && mapped.payload).toBe(10);
    });

    it('should preserve non-Success states', () => {
      const map = mapAsyncData((x: number) => x * 2);
      expect(isLoading(map(asyncData.loading()))).toBe(true);
      expect(isFailure(map(asyncData.failure('error')))).toBe(true);
    });
  });

  describe('Chain function', () => {
    it('should chain Success values', () => {
      const state = asyncData.success(5);
      const chained = chainAsyncData((x) => asyncData.success(x * 2))(state);
      expect(isSuccess(chained) && chained.payload).toBe(10);
    });

    it('should preserve non-Success states', () => {
      const chain = chainAsyncData((x: number) => asyncData.success(x * 2));
      expect(isLoading(chain(asyncData.loading()))).toBe(true);
      expect(isFailure(chain(asyncData.failure('error')))).toBe(true);
    });
  });
});
