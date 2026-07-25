import {
  RemoteData,
  notAsked,
  loading,
  success,
  failure,
  fold,
  map,
  flatMap,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  getError,
} from '../src/redux/async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = notAsked<string, number>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = loading<string, number>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = success<string, number>(42);
      expect(state.type).toBe('Success');
      if (state.type === 'Success') {
        expect(state.data).toBe(42);
      }
    });

    it('should create Failure state', () => {
      const state = failure<string, number>('error');
      expect(state.type).toBe('Failure');
      if (state.type === 'Failure') {
        expect(state.error).toBe('error');
      }
    });
  });

  describe('Predicates', () => {
    it('should correctly identify NotAsked', () => {
      const state = notAsked<string, number>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = loading<string, number>();
      expect(isLoading(state)).toBe(true);
    });

    it('should correctly identify Success', () => {
      const state = success<string, number>(42);
      expect(isSuccess(state)).toBe(true);
    });

    it('should correctly identify Failure', () => {
      const state = failure<string, number>('error');
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('fold', () => {
    it('should handle NotAsked case', () => {
      const state = notAsked<string, number>();
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(state);
      expect(result).toBe('notAsked');
    });

    it('should handle Loading case', () => {
      const state = loading<string, number>();
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(state);
      expect(result).toBe('loading');
    });

    it('should handle Failure case', () => {
      const state = failure<string, number>('error');
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (error) => `failure: ${error}`,
        () => 'success'
      )(state);
      expect(result).toBe('failure: error');
    });

    it('should handle Success case', () => {
      const state = success<string, number>(42);
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(state);
      expect(result).toBe('success: 42');
    });
  });

  describe('map', () => {
    it('should transform Success data', () => {
      const state = success<string, number>(42);
      const result = map((x) => x * 2)(state);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(84);
      }
    });

    it('should preserve other states', () => {
      const notAskedState = notAsked<string, number>();
      const result = map((x) => x * 2)(notAskedState);
      expect(isNotAsked(result)).toBe(true);
    });
  });

  describe('flatMap', () => {
    it('should chain Success operations', () => {
      const state = success<string, number>(42);
      const result = flatMap((x) => success<string, number>(x * 2))(state);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(84);
      }
    });

    it('should handle failure in chain', () => {
      const state = success<string, number>(42);
      const result = flatMap(() => failure<string, number>('error'))(state);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('getOrElse', () => {
    it('should return data on Success', () => {
      const state = success<string, number>(42);
      const result = getOrElse(0)(state);
      expect(result).toBe(42);
    });

    it('should return default on other states', () => {
      const state = notAsked<string, number>();
      const result = getOrElse(99)(state);
      expect(result).toBe(99);
    });
  });

  describe('getError', () => {
    it('should return error on Failure', () => {
      const state = failure<string, number>('error');
      const result = getError(state);
      expect(result).toBe('error');
    });

    it('should return undefined on other states', () => {
      const state = success<string, number>(42);
      const result = getError(state);
      expect(result).toBeUndefined();
    });
  });
});
