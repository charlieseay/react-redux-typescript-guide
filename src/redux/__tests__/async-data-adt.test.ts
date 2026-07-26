import {
  asyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getAsyncDataValue,
  getAsyncDataError,
  isAsyncDataPending,
  isAsyncDataResolved,
  mapAsyncData,
  flatMapAsyncData,
  foldAsyncData,
} from '../async-data-adt';

describe('AsyncData ADT', () => {
  describe('Factory functions', () => {
    it('should create NotAsked state', () => {
      const state = asyncData.notAsked<string>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = asyncData.loading<string>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = asyncData.success<string>('data');
      expect(state.type).toBe('Success');
      expect(state.payload).toBe('data');
    });

    it('should create Failure state', () => {
      const state = asyncData.failure<string>('error');
      expect(state.type).toBe('Failure');
      expect(state.error).toBe('error');
    });
  });

  describe('Type guards', () => {
    it('should identify NotAsked state', () => {
      const state = asyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
    });

    it('should identify Loading state', () => {
      const state = asyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
    });

    it('should identify Success state', () => {
      const state = asyncData.success<string>('data');
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should identify Failure state', () => {
      const state = asyncData.failure<string>('error');
      expect(isFailure(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });
  });

  describe('Utility functions', () => {
    it('should get value from Success state', () => {
      const state = asyncData.success<string>('data');
      expect(getAsyncDataValue(state)).toBe('data');
    });

    it('should return null for non-Success states', () => {
      expect(getAsyncDataValue(asyncData.notAsked<string>())).toBeNull();
      expect(getAsyncDataValue(asyncData.loading<string>())).toBeNull();
      expect(getAsyncDataValue(asyncData.failure<string>('error'))).toBeNull();
    });

    it('should get error from Failure state', () => {
      const state = asyncData.failure<string>('error');
      expect(getAsyncDataError(state)).toBe('error');
    });

    it('should return null for non-Failure states', () => {
      expect(getAsyncDataError(asyncData.notAsked<string>())).toBeNull();
      expect(getAsyncDataError(asyncData.loading<string>())).toBeNull();
      expect(getAsyncDataError(asyncData.success<string>('data'))).toBeNull();
    });

    it('should identify pending states', () => {
      expect(isAsyncDataPending(asyncData.notAsked<string>())).toBe(true);
      expect(isAsyncDataPending(asyncData.loading<string>())).toBe(true);
      expect(isAsyncDataPending(asyncData.success<string>('data'))).toBe(false);
      expect(isAsyncDataPending(asyncData.failure<string>('error'))).toBe(false);
    });

    it('should identify resolved states', () => {
      expect(isAsyncDataResolved(asyncData.success<string>('data'))).toBe(true);
      expect(isAsyncDataResolved(asyncData.failure<string>('error'))).toBe(true);
      expect(isAsyncDataResolved(asyncData.notAsked<string>())).toBe(false);
      expect(isAsyncDataResolved(asyncData.loading<string>())).toBe(false);
    });
  });

  describe('Map function', () => {
    it('should map Success state', () => {
      const state = asyncData.success<number>(5);
      const mapped = mapAsyncData(state, (n) => n * 2);
      expect(isSuccess(mapped)).toBe(true);
      expect(getAsyncDataValue(mapped)).toBe(10);
    });

    it('should not map non-Success states', () => {
      const state = asyncData.loading<number>();
      const mapped = mapAsyncData(state, (n) => n * 2);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('FlatMap function', () => {
    it('should flatMap Success state', () => {
      const state = asyncData.success<number>(5);
      const flatMapped = flatMapAsyncData(state, (n) => asyncData.success(n * 2));
      expect(isSuccess(flatMapped)).toBe(true);
      expect(getAsyncDataValue(flatMapped)).toBe(10);
    });

    it('should not flatMap non-Success states', () => {
      const state = asyncData.failure<number>('error');
      const flatMapped = flatMapAsyncData(state, (n) => asyncData.success(n * 2));
      expect(isFailure(flatMapped)).toBe(true);
    });
  });

  describe('Fold function', () => {
    it('should fold NotAsked state', () => {
      const state = asyncData.notAsked<string>();
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: () => 'success',
        failure: () => 'failure',
      });
      expect(result).toBe('not asked');
    });

    it('should fold Loading state', () => {
      const state = asyncData.loading<string>();
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: () => 'success',
        failure: () => 'failure',
      });
      expect(result).toBe('loading');
    });

    it('should fold Success state', () => {
      const state = asyncData.success<string>('data');
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: (value) => `success: ${value}`,
        failure: () => 'failure',
      });
      expect(result).toBe('success: data');
    });

    it('should fold Failure state', () => {
      const state = asyncData.failure<string>('error');
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: () => 'success',
        failure: (error) => `failure: ${error}`,
      });
      expect(result).toBe('failure: error');
    });
  });
});
