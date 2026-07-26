import {
  notAsked,
  loading,
  success,
  failure,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  fold,
  map,
  mapError,
  flatMap,
  bimap,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = notAsked();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = loading();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state with payload', () => {
      const payload = { id: 1, name: 'Test' };
      const state = success(payload);
      expect(state.type).toBe('Success');
      expect(state.payload).toEqual(payload);
    });

    it('should create Failure state with error', () => {
      const error = 'Test error';
      const state = failure(error);
      expect(state.type).toBe('Failure');
      expect(state.error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = loading<string>();
      expect(isLoading(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = success('data');
      expect(isSuccess(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = failure('error');
      expect(isFailure(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });
  });

  describe('Utility Functions', () => {
    it('should get value or default with getOrElse', () => {
      const successState = success(42);
      const failureState = failure('error');

      expect(getOrElse(0, successState)).toBe(42);
      expect(getOrElse(0, failureState)).toBe(0);
    });

    it('should fold over all states', () => {
      const notAskedState = notAsked<number>();
      const loadingState = loading<number>();
      const successState = success(42);
      const failureState = failure('error');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          (v) => `success-${v}`,
          (e) => `failure-${e}`,
          notAskedState
        )
      ).toBe('not-asked');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          (v) => `success-${v}`,
          (e) => `failure-${e}`,
          loadingState
        )
      ).toBe('loading');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          (v) => `success-${v}`,
          (e) => `failure-${e}`,
          successState
        )
      ).toBe('success-42');

      expect(
        fold(
          () => 'not-asked',
          () => 'loading',
          (v) => `success-${v}`,
          (e) => `failure-${e}`,
          failureState
        )
      ).toBe('failure-error');
    });

    it('should map over Success state', () => {
      const state = success(5);
      const mapped = map((x) => x * 2, state);

      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.payload).toBe(10);
      }
    });

    it('should not map over non-Success states', () => {
      const state = loading<number>();
      const mapped = map((x) => x * 2, state);

      expect(isLoading(mapped)).toBe(true);
    });

    it('should mapError over Failure state', () => {
      const state = failure('error');
      const mapped = mapError((e) => `Error: ${e}`, state);

      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error).toBe('Error: error');
      }
    });

    it('should flatMap over Success state', () => {
      const state = success(5);
      const flatMapped = flatMap((x) => success(x * 2), state);

      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.payload).toBe(10);
      }
    });

    it('should bimap over both Success and Failure', () => {
      const successState = success(5);
      const failureState = failure('error');

      const mappedSuccess = bimap(
        (x) => x * 2,
        (e) => `Error: ${e}`,
        successState
      );

      const mappedFailure = bimap(
        (x) => x * 2,
        (e) => `Error: ${e}`,
        failureState
      );

      expect(isSuccess(mappedSuccess)).toBe(true);
      if (isSuccess(mappedSuccess)) {
        expect(mappedSuccess.payload).toBe(10);
      }

      expect(isFailure(mappedFailure)).toBe(true);
      if (isFailure(mappedFailure)) {
        expect(mappedFailure.error).toBe('Error: error');
      }
    });
  });
});
