import { AsyncData, foldAsyncData, mapAsyncData, bindAsyncData, isSuccess, isLoading, isFailure, isNotAsked } from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = AsyncData.notAsked<string>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = AsyncData.loading<string>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state with data', () => {
      const data = 'test data';
      const state = AsyncData.success(data);
      expect(state.type).toBe('Success');
      expect((state as any).data).toBe(data);
    });

    it('should create Failure state with error', () => {
      const error = new Error('test error');
      const state = AsyncData.failure(error);
      expect(state.type).toBe('Failure');
      expect((state as any).error).toBe(error);
    });
  });

  describe('Predicates', () => {
    it('should correctly identify NotAsked state', () => {
      const state = AsyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading state', () => {
      const state = AsyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should correctly identify Success state', () => {
      const state = AsyncData.success('data');
      expect(isSuccess(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should correctly identify Failure state', () => {
      const state = AsyncData.failure(new Error('error'));
      expect(isFailure(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });
  });

  describe('foldAsyncData', () => {
    it('should handle NotAsked case', () => {
      const state = AsyncData.notAsked<string>();
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: () => 'success',
        failure: () => 'failure',
      });
      expect(result).toBe('not asked');
    });

    it('should handle Success case', () => {
      const state = AsyncData.success('test data');
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: (data) => `success: ${data}`,
        failure: () => 'failure',
      });
      expect(result).toBe('success: test data');
    });

    it('should handle Failure case', () => {
      const error = new Error('test error');
      const state = AsyncData.failure(error);
      const result = foldAsyncData(state, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: () => 'success',
        failure: (err) => `failure: ${err.message}`,
      });
      expect(result).toBe('failure: test error');
    });
  });

  describe('mapAsyncData', () => {
    it('should map success data', () => {
      const state = AsyncData.success(5);
      const mapped = mapAsyncData((x) => x * 2, state);
      expect(isSuccess(mapped)).toBe(true);
      expect((mapped as any).data).toBe(10);
    });

    it('should not map non-success states', () => {
      const state = AsyncData.loading<number>();
      const mapped = mapAsyncData((x) => x * 2, state);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('bindAsyncData', () => {
    it('should bind success data', () => {
      const state = AsyncData.success(5);
      const bound = bindAsyncData((x) => AsyncData.success(x * 2), state);
      expect(isSuccess(bound)).toBe(true);
      expect((bound as any).data).toBe(10);
    });

    it('should not bind non-success states', () => {
      const state = AsyncData.loading<number>();
      const bound = bindAsyncData((x) => AsyncData.success(x * 2), state);
      expect(isLoading(bound)).toBe(true);
    });
  });
});
