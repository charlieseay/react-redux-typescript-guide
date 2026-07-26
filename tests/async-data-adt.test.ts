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
  getData,
  getError,
  map,
  chain,
  mapError,
} from '../src/redux/async-data-adt';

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
      const error = 'test error';
      const result = failure(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const result = notAsked<string>();
      expect(isNotAsked(result)).toBe(true);
      expect(isLoading(result)).toBe(false);
      expect(isSuccess(result)).toBe(false);
      expect(isFailure(result)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const result = loading<string>();
      expect(isLoading(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const result = success('data');
      expect(isSuccess(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const result = failure('error');
      expect(isFailure(result)).toBe(true);
      expect(isNotAsked(result)).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle all cases correctly', () => {
      const testCases = [
        { state: notAsked<string>(), expected: 'notAsked' },
        { state: loading<string>(), expected: 'loading' },
        { state: success('data'), expected: 'success:data' },
        { state: failure('error'), expected: 'failure:error' },
      ];

      testCases.forEach(({ state, expected }) => {
        const result = fold(
          () => 'notAsked',
          () => 'loading',
          (data) => `success:${data}`,
          (error) => `failure:${error}`
        )(state);
        expect(result).toBe(expected);
      });
    });
  });

  describe('Utility Functions', () => {
    it('should get data from Success state', () => {
      const result = success('test data');
      expect(getData(result)).toBe('test data');
    });

    it('should return null for non-Success states', () => {
      expect(getData(notAsked())).toBeNull();
      expect(getData(loading())).toBeNull();
      expect(getData(failure('error'))).toBeNull();
    });

    it('should get error from Failure state', () => {
      const result = failure('test error');
      expect(getError(result)).toBe('test error');
    });

    it('should return null for non-Failure states', () => {
      expect(getError(notAsked())).toBeNull();
      expect(getError(loading())).toBeNull();
      expect(getError(success('data'))).toBeNull();
    });
  });

  describe('Map', () => {
    it('should map over Success state', () => {
      const result = success(5);
      const mapped = map((x: number) => x * 2)(result);
      expect(getData(mapped)).toBe(10);
    });

    it('should not map over non-Success states', () => {
      const notAskedResult = map((x: number) => x * 2)(notAsked<number>());
      expect(isNotAsked(notAskedResult)).toBe(true);
    });
  });

  describe('Chain', () => {
    it('should chain async operations', () => {
      const result = success(5);
      const chained = chain((x: number) => success(x * 2))(result);
      expect(getData(chained)).toBe(10);
    });

    it('should not chain non-Success states', () => {
      const notAskedResult = chain((x: number) => success(x * 2))(notAsked<number>());
      expect(isNotAsked(notAskedResult)).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map over Failure state', () => {
      const result = failure('error');
      const mapped = mapError((e: string) => `Error: ${e}`)(result);
      expect(getError(mapped)).toBe('Error: error');
    });

    it('should not map over non-Failure states', () => {
      const successResult = mapError((e: string) => `Error: ${e}`)(success('data'));
      expect(isSuccess(successResult)).toBe(true);
    });
  });
});
