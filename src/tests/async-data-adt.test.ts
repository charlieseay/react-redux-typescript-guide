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
  chain,
  getOrElse,
  toNullable,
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
      const data = 'test';
      const result = success(data);
      expect(result.type).toBe('Success');
      expect(result.data).toBe(data);
    });

    it('should create Failure state with error', () => {
      const error = new Error('test error');
      const result = failure(error);
      expect(result.type).toBe('Failure');
      expect(result.error).toBe(error);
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
      expect(isLoading(ad)).toBe(true);
      expect(isNotAsked(ad)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const ad = success('data');
      expect(isSuccess(ad)).toBe(true);
      expect(isNotAsked(ad)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const ad = failure(new Error('error'));
      expect(isFailure(ad)).toBe(true);
      expect(isNotAsked(ad)).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle all cases', () => {
      const foldFn = fold(
        () => 'notAsked',
        () => 'loading',
        (data: string) => `success: ${data}`,
        (error: Error) => `failure: ${error.message}`
      );

      expect(foldFn(notAsked())).toBe('notAsked');
      expect(foldFn(loading())).toBe('loading');
      expect(foldFn(success('test'))).toBe('success: test');
      expect(foldFn(failure(new Error('err')))).toBe('failure: err');
    });
  });

  describe('Map', () => {
    it('should map over Success', () => {
      const ad = success(5);
      const result = map((x: number) => x * 2)(ad);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(10);
      }
    });

    it('should not map over other states', () => {
      const ad = loading<number>();
      const result = map((x: number) => x * 2)(ad);
      expect(isLoading(result)).toBe(true);
    });
  });

  describe('Chain', () => {
    it('should chain Success states', () => {
      const ad = success(5);
      const result = chain((x: number) => success(x * 2))(ad);
      expect(isSuccess(result)).toBe(true);
      if (isSuccess(result)) {
        expect(result.data).toBe(10);
      }
    });

    it('should not chain other states', () => {
      const ad = loading<number>();
      const result = chain((x: number) => success(x * 2))(ad);
      expect(isLoading(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data on Success', () => {
      const ad = success('test');
      const result = getOrElse('default')(ad);
      expect(result).toBe('test');
    });

    it('should return default on other states', () => {
      expect(getOrElse('default')(notAsked())).toBe('default');
      expect(getOrElse('default')(loading())).toBe('default');
      expect(getOrElse('default')(failure(new Error()))).toBe('default');
    });
  });

  describe('ToNullable', () => {
    it('should return data on Success', () => {
      const ad = success('test');
      const result = toNullable(ad);
      expect(result).toBe('test');
    });

    it('should return null on other states', () => {
      expect(toNullable(notAsked())).toBe(null);
      expect(toNullable(loading())).toBe(null);
      expect(toNullable(failure(new Error()))).toBe(null);
    });
  });
});
