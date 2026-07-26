import {
  notAsked,
  loading,
  success,
  failure,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  map,
  flatMap,
  fold,
  getOrElse,
  mapError,
} from '../redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked<string>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading<string>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success('data');
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe('data');
    });

    it('should create Failure state', () => {
      const result = failure('error');
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe('error');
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
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = failure('error');
      expect(isFailure(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
    });
  });

  describe('Utility Functions', () => {
    it('should map over Success state', () => {
      const state = success(5);
      const result = map((x) => x * 2, state);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should not map over non-Success states', () => {
      const state = loading<number>();
      const result = map((x) => x * 2, state);
      expect(isLoading(result)).toBe(true);
    });

    it('should flatMap over Success state', () => {
      const state = success(5);
      const result = flatMap((x) => success(x * 2), state);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should mapError over Failure state', () => {
      const state = failure('error');
      const result = mapError((e) => `Error: ${e}`, state);
      expect(isFailure(result)).toBe(true);
      expect((result as any).error).toBe('Error: error');
    });

    it('should fold correctly', () => {
      const successState = success(5);
      const result = fold(
        () => 'not asked',
        () => 'loading',
        (x) => `success: ${x}`,
        () => 'failure',
        successState
      );
      expect(result).toBe('success: 5');
    });

    it('should getOrElse correctly', () => {
      const successState = success(5);
      const failureState = failure('error');
      expect(getOrElse(0, successState)).toBe(5);
      expect(getOrElse(0, failureState)).toBe(0);
    });
  });
});
