import {
  AsyncData,
  AsyncDataGuards,
  AsyncDataUtils,
} from '../async-data.types';

describe('AsyncData ADT', () => {
  describe('Type Guards', () => {
    it('should correctly identify NOT_ASKED state', () => {
      const state: AsyncData<string> = AsyncDataUtils.notAsked();
      expect(AsyncDataGuards.isNotAsked(state)).toBe(true);
      expect(AsyncDataGuards.isLoading(state)).toBe(false);
    });

    it('should correctly identify LOADING state', () => {
      const state: AsyncData<string> = AsyncDataUtils.loading();
      expect(AsyncDataGuards.isLoading(state)).toBe(true);
      expect(AsyncDataGuards.isSuccess(state)).toBe(false);
    });

    it('should correctly identify SUCCESS state', () => {
      const state: AsyncData<string> = AsyncDataUtils.success('data');
      expect(AsyncDataGuards.isSuccess(state)).toBe(true);
      expect(AsyncDataGuards.isFailure(state)).toBe(false);
    });

    it('should correctly identify FAILURE state', () => {
      const error = new Error('test error');
      const state: AsyncData<string> = AsyncDataUtils.failure(error);
      expect(AsyncDataGuards.isFailure(state)).toBe(true);
      expect(AsyncDataGuards.isNotAsked(state)).toBe(false);
    });
  });

  describe('Utility Functions', () => {
    it('should map over success value', () => {
      const state = AsyncDataUtils.success(5);
      const mapped = AsyncDataUtils.map(state, (x) => x * 2);
      expect(AsyncDataGuards.isSuccess(mapped)).toBe(true);
      if (AsyncDataGuards.isSuccess(mapped)) {
        expect(mapped.data).toBe(10);
      }
    });

    it('should not map over non-success states', () => {
      const state = AsyncDataUtils.loading<number>();
      const mapped = AsyncDataUtils.map(state, (x) => x * 2);
      expect(AsyncDataGuards.isLoading(mapped)).toBe(true);
    });

    it('should flatMap async operations', () => {
      const state = AsyncDataUtils.success(5);
      const result = AsyncDataUtils.flatMap(state, (x) =>
        AsyncDataUtils.success(x * 2)
      );
      expect(AsyncDataGuards.isSuccess(result)).toBe(true);
      if (AsyncDataGuards.isSuccess(result)) {
        expect(result.data).toBe(10);
      }
    });

    it('should fold all states', () => {
      const successState = AsyncDataUtils.success('data');
      const result = AsyncDataUtils.fold(successState, {
        notAsked: () => 'not asked',
        loading: () => 'loading',
        success: (data) => `success: ${data}`,
        failure: () => 'failure',
      });
      expect(result).toBe('success: data');
    });

    it('should getOrElse', () => {
      const successState = AsyncDataUtils.success('data');
      const failureState = AsyncDataUtils.failure(new Error('error'));

      expect(AsyncDataUtils.getOrElse(successState, 'default')).toBe('data');
      expect(AsyncDataUtils.getOrElse(failureState, 'default')).toBe('default');
    });

    it('should mapError', () => {
      const error = new Error('original error');
      const state = AsyncDataUtils.failure<string>(error);
      const mapped = AsyncDataUtils.mapError(state, (e) => new Error(`wrapped: ${e.message}`));

      expect(AsyncDataGuards.isFailure(mapped)).toBe(true);
      if (AsyncDataGuards.isFailure(mapped)) {
        expect(mapped.error.message).toBe('wrapped: original error');
      }
    });
  });
});
