import {
  notAsked,
  loading,
  failure,
  success,
  fold,
  isNotAsked,
  isLoading,
  isFailure,
  isSuccess,
  map,
  flatMap,
  getOrElse,
  getError,
  RemoteData,
} from '../redux/async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const rd = notAsked<string, number>();
      expect(rd.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const rd = loading<string, number>();
      expect(rd.type).toBe('Loading');
    });

    it('should create Failure state', () => {
      const rd = failure<string, number>('error');
      expect(rd.type).toBe('Failure');
      if (rd.type === 'Failure') {
        expect(rd.error).toBe('error');
      }
    });

    it('should create Success state', () => {
      const rd = success<string, number>(42);
      expect(rd.type).toBe('Success');
      if (rd.type === 'Success') {
        expect(rd.data).toBe(42);
      }
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const rd = notAsked<string, number>();
      expect(isNotAsked(rd)).toBe(true);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const rd = loading<string, number>();
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(true);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const rd = failure<string, number>('error');
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(true);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const rd = success<string, number>(42);
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle NotAsked case', () => {
      const rd = notAsked<string, number>();
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success',
        rd
      );
      expect(result).toBe('notAsked');
    });

    it('should handle Loading case', () => {
      const rd = loading<string, number>();
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success',
        rd
      );
      expect(result).toBe('loading');
    });

    it('should handle Failure case', () => {
      const rd = failure<string, number>('error');
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (e) => `failure: ${e}`,
        () => 'success',
        rd
      );
      expect(result).toBe('failure: error');
    });

    it('should handle Success case', () => {
      const rd = success<string, number>(42);
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        (d) => `success: ${d}`,
        rd
      );
      expect(result).toBe('success: 42');
    });
  });

  describe('Map', () => {
    it('should transform success data', () => {
      const rd = success<string, number>(42);
      const result = map((n) => n * 2, rd);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(84);
      }
    });

    it('should preserve non-success states', () => {
      const rd = failure<string, number>('error');
      const result = map((n) => n * 2, rd);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should chain async operations', () => {
      const rd = success<string, number>(42);
      const result = flatMap((n) => success<string, number>(n * 2), rd);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(84);
      }
    });

    it('should preserve non-success states', () => {
      const rd = failure<string, number>('error');
      const result = flatMap((n) => success<string, number>(n * 2), rd);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data on success', () => {
      const rd = success<string, number>(42);
      const result = getOrElse(0, rd);
      expect(result).toBe(42);
    });

    it('should return default value on non-success', () => {
      const rd = failure<string, number>('error');
      const result = getOrElse(0, rd);
      expect(result).toBe(0);
    });
  });

  describe('GetError', () => {
    it('should return error on failure', () => {
      const rd = failure<string, number>('error');
      const result = getError(rd);
      expect(result).toBe('error');
    });

    it('should return undefined on non-failure', () => {
      const rd = success<string, number>(42);
      const result = getError(rd);
      expect(result).toBeUndefined();
    });
  });
});
