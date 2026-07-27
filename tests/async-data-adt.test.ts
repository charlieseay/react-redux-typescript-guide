import {
  RemoteData,
  notAsked,
  loading,
  failure,
  success,
  fold,
  map,
  flatMap,
  isNotAsked,
  isLoading,
  isFailure,
  isSuccess,
  getOrElse,
} from '../src/redux/async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked', () => {
      const rd = notAsked<string, number>();
      expect(rd.type).toBe('NotAsked');
    });

    it('should create Loading', () => {
      const rd = loading<string, number>();
      expect(rd.type).toBe('Loading');
    });

    it('should create Failure', () => {
      const error = 'Test error';
      const rd = failure<string, number>(error);
      expect(rd.type).toBe('Failure');
      expect((rd as any).error).toBe(error);
    });

    it('should create Success', () => {
      const data = 42;
      const rd = success<string, number>(data);
      expect(rd.type).toBe('Success');
      expect((rd as any).data).toBe(data);
    });
  });

  describe('Type Guards', () => {
    it('should identify NotAsked', () => {
      const rd = notAsked<string, number>();
      expect(isNotAsked(rd)).toBe(true);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should identify Loading', () => {
      const rd = loading<string, number>();
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(true);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should identify Failure', () => {
      const rd = failure<string, number>('error');
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(true);
      expect(isSuccess(rd)).toBe(false);
    });

    it('should identify Success', () => {
      const rd = success<string, number>(42);
      expect(isNotAsked(rd)).toBe(false);
      expect(isLoading(rd)).toBe(false);
      expect(isFailure(rd)).toBe(false);
      expect(isSuccess(rd)).toBe(true);
    });
  });

  describe('Fold', () => {
    it('should handle all cases', () => {
      const testCases: Array<[RemoteData<string, number>, string]> = [
        [notAsked(), 'not-asked'],
        [loading(), 'loading'],
        [failure('error'), 'failure'],
        [success(42), 'success'],
      ];

      testCases.forEach(([rd, expected]) => {
        const result = fold(
          () => 'not-asked',
          () => 'loading',
          () => 'failure',
          () => 'success'
        )(rd);
        expect(result).toBe(expected);
      });
    });
  });

  describe('Map', () => {
    it('should transform success data', () => {
      const rd = success<string, number>(5);
      const result = map((x) => x * 2)(rd);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should preserve other states', () => {
      const testCases: RemoteData<string, number>[] = [
        notAsked(),
        loading(),
        failure('error'),
      ];

      testCases.forEach((rd) => {
        const result = map((x) => x * 2)(rd);
        expect(result.type).toBe(rd.type);
      });
    });
  });

  describe('FlatMap', () => {
    it('should chain operations', () => {
      const rd = success<string, number>(5);
      const result = flatMap((x) => success<string, number>(x * 2))(rd);
      expect(isSuccess(result)).toBe(true);
      expect((result as any).data).toBe(10);
    });

    it('should handle failure in chain', () => {
      const rd = success<string, number>(5);
      const result = flatMap(() => failure<string, number>('error'))(rd);
      expect(isFailure(result)).toBe(true);
    });
  });

  describe('GetOrElse', () => {
    it('should return default for non-success states', () => {
      expect(getOrElse(0)(notAsked())).toBe(0);
      expect(getOrElse(0)(loading())).toBe(0);
      expect(getOrElse(0)(failure('error'))).toBe(0);
    });

    it('should return data for success state', () => {
      expect(getOrElse(0)(success(42))).toBe(42);
    });
  });
});
