import {
  notAsked,
  loading,
  success,
  failure,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
  map,
  bind,
  getOrElse,
  mapError,
} from '../src/redux/async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success(42);
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe(42);
    });

    it('should create Failure state', () => {
      const error = 'Test error';
      const result = failure(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      const result = notAsked();
      expect(isNotAsked(result)).toBe(true);
      expect(isLoading(result)).toBe(false);
      expect(isSuccess(result)).toBe(false);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const result = loading();
      expect(isLoading(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const result = success(42);
      expect(isSuccess(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const result = failure('error');
      expect(isFailure(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });
  });

  describe('fold', () => {
    it('should handle NotAsked case', () => {
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(notAsked());
      expect(result).toBe('not-asked');
    });

    it('should handle Loading case', () => {
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(loading());
      expect(result).toBe('loading');
    });

    it('should handle Success case', () => {
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(success(42));
      expect(result).toBe('success: 42');
    });

    it('should handle Failure case', () => {
      const result = fold(
        () => 'not-asked',
        () => 'loading',
        (error) => `failure: ${error}`,
        () => 'success'
      )(failure('test error'));
      expect(result).toBe('failure: test error');
    });
  });

  describe('map', () => {
    it('should map Success value', () => {
      const result = map((x: number) => x * 2)(success(21));
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(42);
    });

    it('should not map other states', () => {
      expect(isNotAsked(map((x: number) => x * 2)(notAsked()))).toBe(true);
      expect(isLoading(map((x: number) => x * 2)(loading()))).toBe(true);
      expect(isFailure(map((x: number) => x * 2)(failure('error')))).toBe(true);
    });
  });

  describe('bind', () => {
    it('should bind Success value', () => {
      const result = bind((x: number) => success(x * 2))(success(21));
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(42);
    });

    it('should handle bind returning Failure', () => {
      const result = bind((x: number) => failure('error'))(success(21));
      expect(isFailure(result)).toBe(true);
    });

    it('should not bind other states', () => {
      const fn = (x: number) => success(x * 2);
      expect(isNotAsked(bind(fn)(notAsked()))).toBe(true);
      expect(isLoading(bind(fn)(loading()))).toBe(true);
      expect(isFailure(bind(fn)(failure('error')))).toBe(true);
    });
  });

  describe('getOrElse', () => {
    it('should return value for Success', () => {
      const result = getOrElse(0)(success(42));
      expect(result).toBe(42);
    });

    it('should return default value for other states', () => {
      expect(getOrElse(0)(notAsked())).toBe(0);
      expect(getOrElse(0)(loading())).toBe(0);
      expect(getOrElse(0)(failure('error'))).toBe(0);
    });
  });

  describe('mapError', () => {
    it('should map error in Failure state', () => {
      const result = mapError((e: string) => `Error: ${e}`)(failure('test'));
      expect(isFailure(result)).toBe(true);
      expect((result as any).error).toBe('Error: test');
    });

    it('should not map other states', () => {
      const fn = (e: string) => `Error: ${e}`;
      expect(isSuccess(mapError(fn)(success(42)))).toBe(true);
      expect(isNotAsked(mapError(fn)(notAsked()))).toBe(true);
      expect(isLoading(mapError(fn)(loading()))).toBe(true);
    });
  });
});
