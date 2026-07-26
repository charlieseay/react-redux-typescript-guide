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
  flatMap,
  mapError,
  getOrElse,
} from '../types';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = notAsked<Error, string>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = loading<Error, string>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const result = success<Error, string>('test');
      expect(result.type).toBe('Success');
      expect((result as any).value).toBe('test');
    });

    it('should create Failure state', () => {
      const error = new Error('test error');
      const result = failure<Error, string>(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const data = notAsked<Error, string>();
      expect(isNotAsked(data)).toBe(true);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const data = loading<Error, string>();
      expect(isNotAsked(data)).toBe(false);
      expect(isLoading(data)).toBe(true);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const data = success<Error, string>('test');
      expect(isNotAsked(data)).toBe(false);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(true);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const data = failure<Error, string>(new Error('test'));
      expect(isNotAsked(data)).toBe(false);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all states correctly', () => {
      const foldFn = fold<Error, string, string>(
        () => 'not-asked',
        () => 'loading',
        (value) => `success: ${value}`,
        (error) => `failure: ${error.message}`
      );

      expect(foldFn(notAsked())).toBe('not-asked');
      expect(foldFn(loading())).toBe('loading');
      expect(foldFn(success('data'))).toBe('success: data');
      expect(foldFn(failure(new Error('err')))).toBe('failure: err');
    });
  });

  describe('Map', () => {
    it('should map over success value', () => {
      const data = success<Error, number>(5);
      const result = map<Error, number, number>((x) => x * 2)(data);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).value).toBe(10);
    });

    it('should not map over other states', () => {
      const notAskedData = notAsked<Error, number>();
      const loadingData = loading<Error, number>();
      const failureData = failure<Error, number>(new Error('test'));

      const mapFn = map<Error, number, number>((x) => x * 2);

      expect(mapFn(notAskedData).type).toBe('NotAsked');
      expect(mapFn(loadingData).type).toBe('Loading');
      expect(mapFn(failureData).type).toBe('Failure');
    });
  });

  describe('FlatMap', () => {
    it('should flatMap over success value', () => {
      const data = success<Error, number>(5);
      const result = flatMap<Error, number, number>((x) => success(x * 2))(data);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).value).toBe(10);
    });

    it('should handle failure in flatMap', () => {
      const data = success<Error, number>(5);
      const result = flatMap<Error, number, number>(() => failure(new Error('test')))(data);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map over error value', () => {
      const data = failure<Error, string>(new Error('original'));
      const result = mapError<Error, string, string>((e) => e.message)(data);
      expect(isFailure(result)).toBe(true);
      expect((result as any).error).toBe('original');
    });
  });

  describe('GetOrElse', () => {
    it('should return value on success', () => {
      const data = success<Error, string>('test');
      const result = getOrElse('default')(data);
      expect(result).toBe('test');
    });

    it('should return default on other states', () => {
      expect(getOrElse('default')(notAsked())).toBe('default');
      expect(getOrElse('default')(loading())).toBe('default');
      expect(getOrElse('default')(failure(new Error('test')))).toBe('default');
    });
  });
});
