import {
  AsyncData,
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
  getOrElse,
  toUndefined,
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

    it('should create Success state with data', () => {
      const data = 'test data';
      const result = success(data);
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe(data);
    });

    it('should create Failure state with error', () => {
      const error = new Error('test error');
      const result = failure(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const ad = notAsked<string>();
      expect(isNotAsked(ad)).toBe(true);
      expect(isLoading(ad)).toBe(false);
      expect(isSuccess(ad)).toBe(false);
      expect(isFailure(ad)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const ad = loading<string>();
      expect(isNotAsked(ad)).toBe(false);
      expect(isLoading(ad)).toBe(true);
      expect(isSuccess(ad)).toBe(false);
      expect(isFailure(ad)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const ad = success('data');
      expect(isNotAsked(ad)).toBe(false);
      expect(isLoading(ad)).toBe(false);
      expect(isSuccess(ad)).toBe(true);
      expect(isFailure(ad)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const ad = failure(new Error('error'));
      expect(isNotAsked(ad)).toBe(false);
      expect(isLoading(ad)).toBe(false);
      expect(isSuccess(ad)).toBe(false);
      expect(isFailure(ad)).toBe(true);
    });
  });

  describe('fold', () => {
    it('should handle NotAsked case', () => {
      const ad = notAsked<string>();
      const result = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(ad);
      expect(result).toBe('not asked');
    });

    it('should handle Loading case', () => {
      const ad = loading<string>();
      const result = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(ad);
      expect(result).toBe('loading');
    });

    it('should handle Success case', () => {
      const ad = success('test');
      const result = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error}`
      )(ad);
      expect(result).toBe('success: test');
    });

    it('should handle Failure case', () => {
      const ad = failure(new Error('test error'));
      const result = fold(
        () => 'not asked',
        () => 'loading',
        (data) => `success: ${data}`,
        (error) => `failure: ${error.message}`
      )(ad);
      expect(result).toBe('failure: test error');
    });
  });

  describe('map', () => {
    it('should transform Success data', () => {
      const ad = success(5);
      const result = map((x) => x * 2)(ad);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should not transform other states', () => {
      const notAskedAd = notAsked<number>();
      const loadingAd = loading<number>();
      const failureAd = failure<number>(new Error('error'));

      expect(map((x) => x * 2)(notAskedAd)).toBe(notAskedAd);
      expect(map((x) => x * 2)(loadingAd)).toBe(loadingAd);
      expect(map((x) => x * 2)(failureAd)).toBe(failureAd);
    });
  });

  describe('flatMap', () => {
    it('should chain Success states', () => {
      const ad = success(5);
      const result = flatMap((x) => success(x * 2))(ad);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should not chain other states', () => {
      const notAskedAd = notAsked<number>();
      const result = flatMap((x) => success(x * 2))(notAskedAd);
      expect(isNotAsked(result)).toBe(true);
    });
  });

  describe('getOrElse', () => {
    it('should return data on Success', () => {
      const ad = success('test');
      const result = getOrElse('default')(ad);
      expect(result).toBe('test');
    });

    it('should return default value on other states', () => {
      expect(getOrElse('default')(notAsked())).toBe('default');
      expect(getOrElse('default')(loading())).toBe('default');
      expect(getOrElse('default')(failure(new Error('error')))).toBe('default');
    });
  });

  describe('toUndefined', () => {
    it('should return data on Success', () => {
      const ad = success('test');
      const result = toUndefined(ad);
      expect(result).toBe('test');
    });

    it('should return undefined on other states', () => {
      expect(toUndefined(notAsked())).toBeUndefined();
      expect(toUndefined(loading())).toBeUndefined();
      expect(toUndefined(failure(new Error('error')))).toBeUndefined();
    });
  });
});
