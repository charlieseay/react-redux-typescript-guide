import {
  AsyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
  map,
  flatMap,
  getOrElse,
  toUndefined,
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
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(AsyncData.notAsked<number>());
      expect(notAskedResult).toBe('not asked');

      const loadingResult = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(AsyncData.loading<number>());
      expect(loadingResult).toBe('loading');

      const successResult = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(AsyncData.success(42));
      expect(successResult).toBe('success: 42');

      const failureResult = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(AsyncData.failure('Error'));
      expect(failureResult).toBe('failure: Error');
    });

    it('should map over success state', () => {
      const state = AsyncData.success(42);
      const mapped = map((x) => x * 2)(state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(84);
      }
    });

    it('should not map over non-success states', () => {
      const notAsked = AsyncData.notAsked<number>();
      const mappedNotAsked = map((x) => x * 2)(notAsked);
      expect(isNotAsked(mappedNotAsked)).toBe(true);

      const loading = AsyncData.loading<number>();
      const mappedLoading = map((x) => x * 2)(loading);
      expect(isLoading(mappedLoading)).toBe(true);

      const failure = AsyncData.failure('Error');
      const mappedFailure = map((x: number) => x * 2)(failure);
      expect(isFailure(mappedFailure)).toBe(true);
    });

    it('should flatMap over success state', () => {
      const state = AsyncData.success(42);
      const flatMapped = flatMap((x) => AsyncData.success(x * 2))(state);
      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.data).toBe(84);
      }
    });

    it('should getOrElse', () => {
      const success = AsyncData.success(42);
      expect(getOrElse(0)(success)).toBe(42);

      const failure = AsyncData.failure('Error');
      expect(getOrElse(0)(failure)).toBe(0);

      const loading = AsyncData.loading<number>();
      expect(getOrElse(0)(loading)).toBe(0);
    });

    it('should convert to undefined', () => {
      const success = AsyncData.success(42);
      expect(toUndefined(success)).toBe(42);

      const failure = AsyncData.failure('Error');
      expect(toUndefined(failure)).toBeUndefined();

      const loading = AsyncData.loading<number>();
      expect(toUndefined(loading)).toBeUndefined();
    });
  });
});
