import {
  notAsked,
  loading,
  success,
  failure,
  fold,
  map,
  mapError,
  chain,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  getErrorOrElse,
  RemoteData,
} from '../src/redux/async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked', () => {
      const result = notAsked<string, number>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading', () => {
      const result = loading<string, number>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success', () => {
      const result = success<string, number>(42);
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.data).toBe(42);
      }
    });

    it('should create Failure', () => {
      const result = failure<string, number>('error');
      expect(result.type).toBe('Failure');
      if (result.type === 'Failure') {
        expect(result.error).toBe('error');
      }
    });
  });

  describe('Predicates', () => {
    it('isNotAsked should work correctly', () => {
      expect(isNotAsked(notAsked())).toBe(true);
      expect(isNotAsked(loading())).toBe(false);
    });

    it('isLoading should work correctly', () => {
      expect(isLoading(loading())).toBe(true);
      expect(isLoading(notAsked())).toBe(false);
    });

    it('isSuccess should work correctly', () => {
      expect(isSuccess(success(42))).toBe(true);
      expect(isSuccess(failure('error'))).toBe(false);
    });

    it('isFailure should work correctly', () => {
      expect(isFailure(failure('error'))).toBe(true);
      expect(isFailure(success(42))).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle NotAsked', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(notAsked());
      expect(result).toBe('notAsked');
    });

    it('should handle Loading', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(loading());
      expect(result).toBe('loading');
    });

    it('should handle Success', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(success(42));
      expect(result).toBe('success: 42');
    });

    it('should handle Failure', () => {
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (error) => `failure: ${error}`,
        () => 'success'
      )(failure('error'));
      expect(result).toBe('failure: error');
    });
  });

  describe('Map', () => {
    it('should map over Success', () => {
      const result = map((x: number) => x * 2)(success(21));
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(42);
      }
    });

    it('should not map over Failure', () => {
      const result = map((x: number) => x * 2)(failure<string, number>('error'));
      expect(isFailure(result)).toBe(true);
    });

    it('should not map over Loading', () => {
      const result = map((x: number) => x * 2)(loading<string, number>());
      expect(isLoading(result)).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map over Failure', () => {
      const result = mapError((e: string) => e.toUpperCase())(failure<string, number>('error'));
      expect(isFailure(result)).toBe(true);
      if (isFailure(result)) {
        expect(result.error).toBe('ERROR');
      }
    });

    it('should not map over Success', () => {
      const result = mapError((e: string) => e.toUpperCase())(success<string, number>(42));
      expect(isSuccess(result)).toBe(true);
    });
  });

  describe('Chain', () => {
    it('should chain Success to Success', () => {
      const result = chain((x: number) => success<string, number>(x * 2))(success(21));
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(42);
      }
    });

    it('should chain Success to Failure', () => {
      const result = chain((x: number) =>
        x > 50 ? success(x) : failure<string, number>('too small')
      )(success(21));
      expect(isFailure(result)).toBe(true);
    });

    it('should not chain Failure', () => {
      const result = chain((x: number) => success<string, number>(x * 2))(
        failure<string, number>('error')
      );
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data for Success', () => {
      const result = getOrElse(0)(success(42));
      expect(result).toBe(42);
    });

    it('should return default for Failure', () => {
      const result = getOrElse(0)(failure('error'));
      expect(result).toBe(0);
    });

    it('should return default for Loading', () => {
      const result = getOrElse(0)(loading());
      expect(result).toBe(0);
    });
  });

  describe('GetErrorOrElse', () => {
    it('should return error for Failure', () => {
      const result = getErrorOrElse('default')(failure('error'));
      expect(result).toBe('error');
    });

    it('should return null for Success', () => {
      const result = getErrorOrElse('default')(success(42));
      expect(result).toBeNull();
    });
  });
});
