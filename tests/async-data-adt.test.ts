import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getAsyncDataValue,
  getAsyncDataError,
  mapAsyncData,
  flatMapAsyncData,
  foldAsyncData,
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
      const state = AsyncData.success<string>('data');
      expect(state.type).toBe('Success');
      expect((state as any).payload).toBe('data');
    });

    it('should create Failure state', () => {
      const state = AsyncData.failure<string>('error');
      expect(state.type).toBe('Failure');
      expect((state as any).error).toBe('error');
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = AsyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = AsyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = AsyncData.success('data');
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = AsyncData.failure('error');
      expect(isFailure(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });
  });

  describe('Utility functions', () => {
    it('should extract value from Success state', () => {
      const state = AsyncData.success('data');
      expect(getAsyncDataValue(state)).toBe('data');
    });

    it('should return null for non-Success states', () => {
      expect(getAsyncDataValue(AsyncData.notAsked())).toBeNull();
      expect(getAsyncDataValue(AsyncData.loading())).toBeNull();
      expect(getAsyncDataValue(AsyncData.failure('error'))).toBeNull();
    });

    it('should extract error from Failure state', () => {
      const state = AsyncData.failure('error message');
      expect(getAsyncDataError(state)).toBe('error message');
    });

    it('should return null for non-Failure states', () => {
      expect(getAsyncDataError(AsyncData.notAsked())).toBeNull();
      expect(getAsyncDataError(AsyncData.loading())).toBeNull();
      expect(getAsyncDataError(AsyncData.success('data'))).toBeNull();
    });

    it('should map Success values', () => {
      const state = AsyncData.success(5);
      const mapped = mapAsyncData(state, (x) => x * 2);
      expect(getAsyncDataValue(mapped)).toBe(10);
    });

    it('should not map non-Success states', () => {
      const state = AsyncData.loading<number>();
      const mapped = mapAsyncData(state, (x) => x * 2);
      expect(isLoading(mapped)).toBe(true);
    });

    it('should flatMap Success values', () => {
      const state = AsyncData.success(5);
      const result = flatMapAsyncData(state, (x) => AsyncData.success(x * 2));
      expect(getAsyncDataValue(result)).toBe(10);
    });

    it('should fold over all states', () => {
      const notAsked = AsyncData.notAsked<string>();
      const loading = AsyncData.loading<string>();
      const success = AsyncData.success('data');
      const failure = AsyncData.failure('error');

      expect(
        foldAsyncData(
          notAsked,
          () => 'notAsked',
          () => 'loading',
          () => 'success',
          () => 'failure'
        )
      ).toBe('notAsked');

      expect(
        foldAsyncData(
          loading,
          () => 'notAsked',
          () => 'loading',
          () => 'success',
          () => 'failure'
        )
      ).toBe('loading');

      expect(
        foldAsyncData(
          success,
          () => 'notAsked',
          () => 'loading',
          (v) => `success: ${v}`,
          () => 'failure'
        )
      ).toBe('success: data');

      expect(
        foldAsyncData(
          failure,
          () => 'notAsked',
          () => 'loading',
          () => 'success',
          (e) => `failure: ${e}`
        )
      ).toBe('failure: error');
    });
  });
});
