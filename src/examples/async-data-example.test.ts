import {
  asyncData,
  isNotAsked,
  isLoading,
  isSuccess,
  isFailure,
  fold,
  map,
  flatMap,
  getOrElse,
  mapError,
} from '../redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = asyncData.notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
    });

    it('should create Loading state', () => {
      const state = asyncData.loading<string>();
      expect(isLoading(state)).toBe(true);
    });

    it('should create Success state', () => {
      const state = asyncData.success('data');
      expect(isSuccess(state)).toBe(true);
      if (isSuccess(state)) {
        expect(state.data).toBe('data');
      }
    });

    it('should create Failure state', () => {
      const error = new Error('test error');
      const state = asyncData.failure(error);
      expect(isFailure(state)).toBe(true);
      if (isFailure(state)) {
        expect(state.error).toBe(error);
      }
    });
  });

  describe('Fold', () => {
    it('should handle all cases', () => {
      const notAskedResult = fold(
        () => 'not asked',
        () => 'loading',
        (data: string) => `success: ${data}`,
        (error: Error) => `failure: ${error.message}`
      )(asyncData.notAsked());
      expect(notAskedResult).toBe('not asked');

      const successResult = fold(
        () => 'not asked',
        () => 'loading',
        (data: string) => `success: ${data}`,
        (error: Error) => `failure: ${error.message}`
      )(asyncData.success('test'));
      expect(successResult).toBe('success: test');
    });
  });

  describe('Map', () => {
    it('should transform success data', () => {
      const state = asyncData.success(5);
      const mapped = map((x) => x * 2)(state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(10);
      }
    });

    it('should not transform other states', () => {
      const state = asyncData.loading<number>();
      const mapped = map((x) => x * 2)(state);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should chain async operations', () => {
      const state = asyncData.success(5);
      const chained = flatMap((x) => asyncData.success(x * 2))(state);
      expect(isSuccess(chained)).toBe(true);
      if (isSuccess(chained)) {
        expect(chained.data).toBe(10);
      }
    });
  });

  describe('GetOrElse', () => {
    it('should return data on success', () => {
      const state = asyncData.success('data');
      const result = getOrElse('default')(state);
      expect(result).toBe('data');
    });

    it('should return default on other states', () => {
      const state = asyncData.loading<string>();
      const result = getOrElse('default')(state);
      expect(result).toBe('default');
    });
  });

  describe('MapError', () => {
    it('should transform error', () => {
      const error = new Error('original');
      const state = asyncData.failure(error);
      const mapped = mapError((e) => new Error(`wrapped: ${e.message}`))(state);
      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error.message).toBe('wrapped: original');
      }
    });
  });
});
