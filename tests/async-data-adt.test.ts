import { AsyncData, fold, map, chain, isSuccess, isLoading } from '../src/redux/async-data-adt';

describe('AsyncData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const data = AsyncData.notAsked<string>();
      expect(data.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const data = AsyncData.loading<string>();
      expect(data.type).toBe('Loading');
    });

    it('should create Success state', () => {
      const data = AsyncData.success('test data');
      expect(data.type).toBe('Success');
      expect(isSuccess(data) && data.data).toBe('test data');
    });

    it('should create Failure state', () => {
      const data = AsyncData.failure('error message');
      expect(data.type).toBe('Failure');
    });
  });

  describe('Type guards', () => {
    it('should correctly identify Success state', () => {
      const data = AsyncData.success(42);
      expect(isSuccess(data)).toBe(true);
      expect(isLoading(data)).toBe(false);
    });
  });

  describe('fold', () => {
    it('should handle all states correctly', () => {
      const successData = AsyncData.success(10);
      const result = fold(
        () => 'notAsked',
        () => 'loading',
        (value) => `success: ${value}`,
        () => 'failure'
      )(successData);
      expect(result).toBe('success: 10');
    });
  });

  describe('map', () => {
    it('should transform success data', () => {
      const data = AsyncData.success(5);
      const mapped = map((x) => x * 2)(data);
      expect(isSuccess(mapped) && mapped.data).toBe(10);
    });

    it('should preserve non-success states', () => {
      const data = AsyncData.loading<number>();
      const mapped = map((x) => x * 2)(data);
      expect(mapped.type).toBe('Loading');
    });
  });

  describe('chain', () => {
    it('should chain operations on success', () => {
      const data = AsyncData.success(5);
      const chained = chain((x) => AsyncData.success(x * 2))(data);
      expect(isSuccess(chained) && chained.data).toBe(10);
    });

    it('should preserve failure states', () => {
      const data = AsyncData.failure('error');
      const chained = chain(() => AsyncData.success(10))(data);
      expect(chained.type).toBe('Failure');
    });
  });
});
