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
  mapError,
  flatMap,
  getOrElse,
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
      const error = new Error('Test error');
      const result = failure(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const result = notAsked<Error, number>();
      expect(isNotAsked(result)).toBe(true);
      expect(isLoading(result)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const result = loading<Error, number>();
      expect(isLoading(result)).toBe(true);
      expect(isSuccess(result)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const result = success<Error, number>(42);
      expect(isSuccess(result)).toBe(true);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const error = new Error('Test');
      const result = failure<Error, number>(error);
      expect(isFailure(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle NotAsked case', () => {
      const result = notAsked<Error, number>();
      const output = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(result);
      expect(output).toBe('not-asked');
    });

    it('should handle Success case', () => {
      const result = success<Error, number>(42);
      const output = fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(result);
      expect(output).toBe('success: 42');
    });
  });

  describe('Map', () => {
    it('should transform success data', () => {
      const result = success<Error, number>(42);
      const mapped = map((x) => x * 2)(result);
      expect(isSuccess(mapped)).toBe(true);
      expect((mapped as any).data).toBe(84);
    });

    it('should preserve failure state', () => {
      const error = new Error('Test');
      const result = failure<Error, number>(error);
      const mapped = map((x) => x * 2)(result);
      expect(isFailure(mapped)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should chain async operations', () => {
      const result = success<Error, number>(42);
      const chained = flatMap((x) => success<Error, number>(x * 2))(result);
      expect(isSuccess(chained)).toBe(true);
      expect((chained as any).data).toBe(84);
    });

    it('should preserve loading state', () => {
      const result = loading<Error, number>();
      const chained = flatMap((x) => success<Error, number>(x * 2))(result);
      expect(isLoading(chained)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data on success', () => {
      const result = success<Error, number>(42);
      const value = getOrElse(0)(result);
      expect(value).toBe(42);
    });

    it('should return default on failure', () => {
      const result = failure<Error, number>(new Error('Test'));
      const value = getOrElse(0)(result);
      expect(value).toBe(0);
    });

    it('should return default on loading', () => {
      const result = loading<Error, number>();
      const value = getOrElse(0)(result);
      expect(value).toBe(0);
    });
  });
});
