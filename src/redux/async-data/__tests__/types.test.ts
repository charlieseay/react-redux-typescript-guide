import { RemoteData } from '../types';

describe('RemoteData ADT', () => {
  describe('constructors', () => {
    it('should create NotAsked state', () => {
      const result = RemoteData.notAsked<Error, string>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = RemoteData.loading<Error, string>();
      expect(result.type).toBe('Loading');
    });

    it('should create Success state with value', () => {
      const result = RemoteData.success<Error, string>('test');
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.value).toBe('test');
      }
    });

    it('should create Failure state with error', () => {
      const error = new Error('test error');
      const result = RemoteData.failure<Error, string>(error);
      expect(result.type).toBe('Failure');
      if (result.type === 'Failure') {
        expect(result.error).toBe(error);
      }
    });
  });

  describe('map', () => {
    it('should map over Success value', () => {
      const rd = RemoteData.success<Error, number>(5);
      const result = RemoteData.map((x) => x * 2, rd);
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.value).toBe(10);
      }
    });

    it('should not map over Failure', () => {
      const error = new Error('test');
      const rd = RemoteData.failure<Error, number>(error);
      const result = RemoteData.map((x) => x * 2, rd);
      expect(result.type).toBe('Failure');
    });

    it('should not map over Loading', () => {
      const rd = RemoteData.loading<Error, number>();
      const result = RemoteData.map((x) => x * 2, rd);
      expect(result.type).toBe('Loading');
    });
  });

  describe('flatMap', () => {
    it('should flatMap over Success value', () => {
      const rd = RemoteData.success<Error, number>(5);
      const result = RemoteData.flatMap(
        (x) => RemoteData.success<Error, number>(x * 2),
        rd
      );
      expect(result.type).toBe('Success');
      if (result.type === 'Success') {
        expect(result.value).toBe(10);
      }
    });

    it('should flatten nested RemoteData', () => {
      const rd = RemoteData.success<Error, number>(5);
      const result = RemoteData.flatMap(
        (x) =>
          x > 0
            ? RemoteData.success<Error, number>(x * 2)
            : RemoteData.failure<Error, number>(new Error('negative')),
        rd
      );
      expect(result.type).toBe('Success');
    });
  });

  describe('fold', () => {
    it('should handle all cases', () => {
      const onNotAsked = jest.fn(() => 'notAsked');
      const onLoading = jest.fn(() => 'loading');
      const onSuccess = jest.fn(() => 'success');
      const onFailure = jest.fn(() => 'failure');

      const rd = RemoteData.success<Error, string>('test');
      const result = RemoteData.fold(
        onNotAsked,
        onLoading,
        onSuccess,
        onFailure,
        rd
      );

      expect(result).toBe('success');
      expect(onSuccess).toHaveBeenCalledWith('test');
      expect(onNotAsked).not.toHaveBeenCalled();
    });
  });

  describe('getOrElse', () => {
    it('should return value on Success', () => {
      const rd = RemoteData.success<Error, string>('test');
      const result = RemoteData.getOrElse('default', rd);
      expect(result).toBe('test');
    });

    it('should return default on Failure', () => {
      const rd = RemoteData.failure<Error, string>(new Error('test'));
      const result = RemoteData.getOrElse('default', rd);
      expect(result).toBe('default');
    });

    it('should return default on Loading', () => {
      const rd = RemoteData.loading<Error, string>();
      const result = RemoteData.getOrElse('default', rd);
      expect(result).toBe('default');
    });
  });

  describe('type guards', () => {
    it('should correctly identify Success', () => {
      const rd = RemoteData.success<Error, string>('test');
      expect(RemoteData.isSuccess(rd)).toBe(true);
      expect(RemoteData.isFailure(rd)).toBe(false);
      expect(RemoteData.isLoading(rd)).toBe(false);
    });

    it('should correctly identify Failure', () => {
      const rd = RemoteData.failure<Error, string>(new Error('test'));
      expect(RemoteData.isFailure(rd)).toBe(true);
      expect(RemoteData.isSuccess(rd)).toBe(false);
      expect(RemoteData.isLoading(rd)).toBe(false);
    });

    it('should correctly identify Loading', () => {
      const rd = RemoteData.loading<Error, string>();
      expect(RemoteData.isLoading(rd)).toBe(true);
      expect(RemoteData.isSuccess(rd)).toBe(false);
      expect(RemoteData.isFailure(rd)).toBe(false);
    });

    it('should correctly identify NotAsked', () => {
      const rd = RemoteData.notAsked<Error, string>();
      expect(RemoteData.isNotAsked(rd)).toBe(true);
      expect(RemoteData.isLoading(rd)).toBe(false);
    });
  });
});
