import {
  notAsked,
  loading,
  success,
  failure,
  fold,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  getOrElse,
  map,
  chain,
  mapError,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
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
      expect(result.data).toBe(42);
    });

    it('should create Failure state', () => {
      const result = failure('error message');
      expect(result.type).toBe('Failure');
      expect(result.error).toBe('error message');
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      const data = notAsked();
      expect(isNotAsked(data)).toBe(true);
      expect(isLoading(data)).toBe(false);
      expect(isSuccess(data)).toBe(false);
      expect(isFailure(data)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const data = loading();
      expect(isLoading(data)).toBe(true);
    });

    it('should correctly identify Success', () => {
      const data = success(42);
      expect(isSuccess(data)).toBe(true);
    });

    it('should correctly identify Failure', () => {
      const data = failure('error');
      expect(isFailure(data)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all cases', () => {
      const testCases = [
        { data: notAsked(), expected: 'notAsked' },
        { data: loading(), expected: 'loading' },
        { data: success(42), expected: 'success:42' },
        { data: failure('error'), expected: 'failure:error' },
      ];

      testCases.forEach(({ data, expected }) => {
        const result = fold(
          () => 'notAsked',
          () => 'loading',
          (d) => `success:${d}`,
          (e) => `failure:${e}`
        )(data);
        expect(result).toBe(expected);
      });
    });
  });

  describe('getOrElse', () => {
    it('should return data on success', () => {
      const data = success(42);
      const result = getOrElse(0)(data);
      expect(result).toBe(42);
    });

    it('should return default value on non-success', () => {
      const testCases = [notAsked(), loading(), failure('error')];
      testCases.forEach((data) => {
        const result = getOrElse(0)(data);
        expect(result).toBe(0);
      });
    });
  });

  describe('map', () => {
    it('should transform success data', () => {
      const data = success(42);
      const result = map((x) => x * 2)(data);
      expect(isSuccess(result)).toBe(true);
      expect(result.type === 'Success' && result.data).toBe(84);
    });

    it('should not transform non-success states', () => {
      const testCases = [notAsked(), loading(), failure('error')];
      testCases.forEach((data) => {
        const result = map((x: any) => x * 2)(data);
        expect(result).toEqual(data);
      });
    });
  });

  describe('chain', () => {
    it('should chain success values', () => {
      const data = success(42);
      const result = chain((x) => success(x * 2))(data);
      expect(isSuccess(result)).toBe(true);
      expect(result.type === 'Success' && result.data).toBe(84);
    });

    it('should handle chain failure', () => {
      const data = success(42);
      const result = chain(() => failure('error'))(data);
      expect(isFailure(result)).toBe(true);
    });

    it('should not chain non-success states', () => {
      const data = loading();
      const result = chain((x: any) => success(x * 2))(data);
      expect(result).toEqual(data);
    });
  });

  describe('mapError', () => {
    it('should transform error', () => {
      const data = failure('error');
      const result = mapError((e) => `Wrapped: ${e}`)(data);
      expect(isFailure(result)).toBe(true);
      expect(result.type === 'Failure' && result.error).toBe('Wrapped: error');
    });

    it('should not transform non-failure states', () => {
      const testCases = [notAsked(), loading(), success(42)];
      testCases.forEach((data) => {
        const result = mapError((e: any) => `Wrapped: ${e}`)(data);
        expect(result).toEqual(data);
      });
    });
  });
});
