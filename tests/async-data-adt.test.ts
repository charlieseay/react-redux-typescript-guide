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
} from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const state = notAsked<number>();
      expect(state.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const state = loading<number>();
      expect(state.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const state = success(42);
      expect(state.type).toBe('Success');
      expect((state as any).data).toBe(42);
    });

    it('should create Failure state', () => {
      const error = new Error('Test error');
      const state = failure(error);
      expect(state.type).toBe('Failure');
      expect((state as any).error).toBe(error);
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify NotAsked', () => {
      const state = notAsked<number>();
      expect(isNotAsked(state)).toBe(true);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const state = loading<number>();
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(true);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Success', () => {
      const state = success(42);
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(true);
      expect(isFailure(state)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const state = failure(new Error('Test'));
      expect(isNotAsked(state)).toBe(false);
      expect(isLoading(state)).toBe(false);
      expect(isSuccess(state)).toBe(false);
      expect(isFailure(state)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all cases correctly', () => {
      const onNotAsked = jest.fn(() => 'notAsked');
      const onLoading = jest.fn(() => 'loading');
      const onSuccess = jest.fn((data) => `success: ${data}`);
      const onFailure = jest.fn((error) => `failure: ${error.message}`);

      fold(onNotAsked, onLoading, onSuccess, onFailure, notAsked());
      expect(onNotAsked).toHaveBeenCalled();

      fold(onNotAsked, onLoading, onSuccess, onFailure, loading());
      expect(onLoading).toHaveBeenCalled();

      fold(onNotAsked, onLoading, onSuccess, onFailure, success(42));
      expect(onSuccess).toHaveBeenCalledWith(42);

      fold(onNotAsked, onLoading, onSuccess, onFailure, failure(new Error('test')));
      expect(onFailure).toHaveBeenCalled();
    });
  });

  describe('Map', () => {
    it('should map success values', () => {
      const state = success(42);
      const mapped = map((x) => x * 2, state);
      expect(isSuccess(mapped)).toBe(true);
      expect((mapped as any).data).toBe(84);
    });

    it('should not map non-success states', () => {
      const notAskedState = notAsked<number>();
      const mapped = map((x) => x * 2, notAskedState);
      expect(isNotAsked(mapped)).toBe(true);
    });
  });

  describe('FlatMap', () => {
    it('should flatMap success values', () => {
      const state = success(42);
      const flatMapped = flatMap((x) => success(x * 2), state);
      expect(isSuccess(flatMapped)).toBe(true);
      expect((flatMapped as any).data).toBe(84);
    });

    it('should not flatMap non-success states', () => {
      const failureState = failure(new Error('test'));
      const flatMapped = flatMap((x) => success(x * 2), failureState);
      expect(isFailure(flatMapped)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return data for success', () => {
      const state = success(42);
      expect(getOrElse(0, state)).toBe(42);
    });

    it('should return default for non-success', () => {
      const state = notAsked<number>();
      expect(getOrElse(0, state)).toBe(0);
    });
  });

  describe('ToUndefined', () => {
    it('should return data for success', () => {
      const state = success(42);
      expect(toUndefined(state)).toBe(42);
    });

    it('should return undefined for non-success', () => {
      const state = notAsked<number>();
      expect(toUndefined(state)).toBeUndefined();
    });
  });
});
