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
  toMaybe,
} from '../redux/async-data-adt';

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
      const state = AsyncData.success(42);
      expect(isSuccess(state)).toBe(true);
      if (isSuccess(state)) {
        expect(state.data).toBe(42);
      }
    });

    it('should create Failure state', () => {
      const state = AsyncData.failure('Error message');
      expect(isFailure(state)).toBe(true);
      if (isFailure(state)) {
        expect(state.error).toBe('Error message');
      }
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = AsyncData.notAsked<number>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = AsyncData.loading<number>();
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = AsyncData.success(42);
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = AsyncData.failure('Error');
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('Utility Functions', () => {
    it('should fold over all states', () => {
      const notAskedResult = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'success',
        () => 'failure',
        AsyncData.notAsked<number>()
      );
      expect(notAskedResult).toBe('notAsked');

      const loadingResult = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'success',
        () => 'failure',
        AsyncData.loading<number>()
      );
      expect(loadingResult).toBe('loading');

      const successResult = fold(
        () => 'notAsked',
        () => 'loading',
        (data) => `success: ${data}`,
        () => 'failure',
        AsyncData.success(42)
      );
      expect(successResult).toBe('success: 42');

      const failureResult = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'success',
        (error) => `failure: ${error}`,
        AsyncData.failure('Error')
      );
      expect(failureResult).toBe('failure: Error');
    });

    it('should map over Success state', () => {
      const state = AsyncData.success(42);
      const mapped = map((x) => x * 2, state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(84);
      }
    });

    it('should not map over non-Success states', () => {
      const loading = AsyncData.loading<number>();
      const mapped = map((x) => x * 2, loading);
      expect(isLoading(mapped)).toBe(true);
    });

    it('should mapError over Failure state', () => {
      const state = AsyncData.failure('Error');
      const mapped = mapError((e) => `Mapped: ${e}`, state);
      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error).toBe('Mapped: Error');
      }
    });

    it('should flatMap over Success state', () => {
      const state = AsyncData.success(42);
      const flatMapped = flatMap((x) => AsyncData.success(x * 2), state);
      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.data).toBe(84);
      }
    });

    it('should getOrElse from Success state', () => {
      const state = AsyncData.success(42);
      const result = getOrElse(0, state);
      expect(result).toBe(42);
    });

    it('should getOrElse default from non-Success state', () => {
      const state = AsyncData.loading<number>();
      const result = getOrElse(0, state);
      expect(result).toBe(0);
    });

    it('should convert Success to Maybe', () => {
      const state = AsyncData.success(42);
      const maybe = toMaybe(state);
      expect(maybe).toBe(42);
    });

    it('should convert non-Success to null Maybe', () => {
      const state = AsyncData.loading<number>();
      const maybe = toMaybe(state);
      expect(maybe).toBeNull();
    });
  });
});
