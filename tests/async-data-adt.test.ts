import {
  asyncData,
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
  describe('Factory functions', () => {
    it('should create NotAsked state', () => {
      const state = asyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
    });

    it('should create Loading state', () => {
      const state = asyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
    });

    it('should create Success state', () => {
      const state = asyncData.success('data');
      expect(isSuccess(state)).toBe(true);
      if (isSuccess(state)) {
        expect(state.data).toBe('data');
      }
    });

    it('should create Failure state', () => {
      const state = asyncData.failure('error');
      expect(isFailure(state)).toBe(true);
      if (isFailure(state)) {
        expect(state.error).toBe('error');
      }
    });
  });

  describe('Utility functions', () => {
    it('should get value from Success state', () => {
      const state = asyncData.success('data');
      expect(getAsyncDataValue(state)).toBe('data');
    });

    it('should return null for non-Success states', () => {
      expect(getAsyncDataValue(asyncData.notAsked())).toBeNull();
      expect(getAsyncDataValue(asyncData.loading())).toBeNull();
      expect(getAsyncDataValue(asyncData.failure('error'))).toBeNull();
    });

    it('should get error from Failure state', () => {
      const state = asyncData.failure('error');
      expect(getAsyncDataError(state)).toBe('error');
    });

    it('should return null for non-Failure states', () => {
      expect(getAsyncDataError(asyncData.notAsked())).toBeNull();
      expect(getAsyncDataError(asyncData.loading())).toBeNull();
      expect(getAsyncDataError(asyncData.success('data'))).toBeNull();
    });
  });

  describe('Functor operations', () => {
    it('should map over Success state', () => {
      const state = asyncData.success(5);
      const mapped = mapAsyncData(state, (x) => x * 2);
      expect(getAsyncDataValue(mapped)).toBe(10);
    });

    it('should not map over non-Success states', () => {
      const loading = asyncData.loading<number>();
      const mapped = mapAsyncData(loading, (x) => x * 2);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('Monad operations', () => {
    it('should flatMap over Success state', () => {
      const state = asyncData.success(5);
      const result = flatMapAsyncData(state, (x) => asyncData.success(x * 2));
      expect(getAsyncDataValue(result)).toBe(10);
    });

    it('should handle flatMap returning Failure', () => {
      const state = asyncData.success(5);
      const result = flatMapAsyncData(state, () => asyncData.failure('error'));
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('Fold operation', () => {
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
      const state = asyncData.success('data');
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: (data) => `success: ${data}`,
        failure: () => 'failure',
      });
      expect(result).toBe('success: data');
    });

    it('should fold Failure state', () => {
      const state = asyncData.failure('error');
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
