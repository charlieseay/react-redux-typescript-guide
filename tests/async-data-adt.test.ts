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
  toNullable,
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = notAsked<string>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = loading<string>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = success('data');
      expect(state.type).toBe('Success');
      expect(state.data).toBe('data');
    });

    it('should create Failure state', () => {
      const state = failure('error');
      expect(state.type).toBe('Failure');
      expect(state.error).toBe('error');
    });
  });

  describe('Type Guards', () => {
    it('should identify NotAsked state', () => {
      const state = notAsked<string>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should identify Loading state', () => {
      const state = loading<string>();
      expect(isLoading(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should identify Success state', () => {
      const state = success('data');
      expect(isSuccess(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });

    it('should identify Failure state', () => {
      const state = failure('error');
      expect(isFailure(state)).toBe(true);
      expect(isNotAsked(state)).toBe(false);
    });
  });

  describe('Fold', () => {
    it('should handle all states', () => {
      const foldFn = fold(
        () => 'not-asked',
        () => 'loading',
        (data: string) => `success: ${data}`,
        (error: string) => `failure: ${error}`
      );

      expect(foldFn(notAsked())).toBe('not-asked');
      expect(foldFn(loading())).toBe('loading');
      expect(foldFn(success('test'))).toBe('success: test');
      expect(foldFn(failure('error'))).toBe('failure: error');
    });
  });

  describe('Map', () => {
    it('should map Success state', () => {
      const state = success(5);
      const mapped = map((x: number) => x * 2)(state);
      expect(isSuccess(mapped)).toBe(true);
      if (isSuccess(mapped)) {
        expect(mapped.data).toBe(10);
      }
    });

    it('should not map other states', () => {
      const state = loading<number>();
      const mapped = map((x: number) => x * 2)(state);
      expect(isLoading(mapped)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should flatMap Success state', () => {
      const state = success(5);
      const flatMapped = flatMap((x: number) => success(x * 2))(state);
      expect(isSuccess(flatMapped)).toBe(true);
      if (isSuccess(flatMapped)) {
        expect(flatMapped.data).toBe(10);
      }
    });

    it('should handle nested AsyncData', () => {
      const state = success(5);
      const flatMapped = flatMap((x: number) =>
        x > 0 ? success(x * 2) : failure('negative')
      )(state);
      expect(isSuccess(flatMapped)).toBe(true);
    });
  });

  describe('MapError', () => {
    it('should map Failure state', () => {
      const state = failure('error');
      const mapped = mapError((e: string) => `mapped: ${e}`)(state);
      expect(isFailure(mapped)).toBe(true);
      if (isFailure(mapped)) {
        expect(mapped.error).toBe('mapped: error');
      }
    });
  });

  describe('GetOrElse', () => {
    it('should return data for Success state', () => {
      const state = success('data');
      expect(getOrElse('default')(state)).toBe('data');
    });

    it('should return default for other states', () => {
      expect(getOrElse('default')(notAsked())).toBe('default');
      expect(getOrElse('default')(loading())).toBe('default');
      expect(getOrElse('default')(failure('error'))).toBe('default');
    });
  });

  describe('ToNullable', () => {
    it('should return data for Success state', () => {
      const state = success('data');
      expect(toNullable(state)).toBe('data');
    });

    it('should return null for other states', () => {
      expect(toNullable(notAsked())).toBe(null);
      expect(toNullable(loading())).toBe(null);
      expect(toNullable(failure('error'))).toBe(null);
    });
  });
});
