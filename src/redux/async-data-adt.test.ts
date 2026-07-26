import * as RD from './async-data-adt';

describe('RemoteData ADT', () => {
  describe('Constructors', () => {
    it('should create NotAsked state', () => {
      const result = RD.notAsked<string, number>();
      expect(result.type).toBe('NotAsked');
    });

    it('should create Loading state', () => {
      const result = RD.loading<string, number>();
      expect(result.type).toBe('Loading');
    });

    it('should create Failure state', () => {
      const error = 'Test error';
      const result = RD.failure<string, number>(error);
      expect(result.type).toBe('Failure');
      expect((result as any).error).toBe(error);
    });

    it('should create Success state', () => {
      const data = 42;
      const result = RD.success<string, number>(data);
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe(data);
    });
  });

  describe('fold', () => {
    it('should handle NotAsked case', () => {
      const result = RD.fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(RD.notAsked());
      expect(result).toBe('not-asked');
    });

    it('should handle Loading case', () => {
      const result = RD.fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        () => 'success'
      )(RD.loading());
      expect(result).toBe('loading');
    });

    it('should handle Failure case', () => {
      const result = RD.fold(
        () => 'not-asked',
        () => 'loading',
        (error) => `failure: ${error}`,
        () => 'success'
      )(RD.failure('error message'));
      expect(result).toBe('failure: error message');
    });

    it('should handle Success case', () => {
      const result = RD.fold(
        () => 'not-asked',
        () => 'loading',
        () => 'failure',
        (data) => `success: ${data}`
      )(RD.success(42));
      expect(result).toBe('success: 42');
    });
  });

  describe('map', () => {
    it('should transform success value', () => {
      const result = RD.map((x: number) => x * 2)(RD.success(21));
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe(42);
    });

    it('should preserve other states', () => {
      expect(RD.map((x: number) => x * 2)(RD.notAsked()).type).toBe(
        'NotAsked'
      );
      expect(RD.map((x: number) => x * 2)(RD.loading()).type).toBe('Loading');
      expect(RD.map((x: number) => x * 2)(RD.failure('error')).type).toBe(
        'Failure'
      );
    });
  });

  describe('flatMap', () => {
    it('should chain async operations', () => {
      const result = RD.flatMap((x: number) => RD.success(x * 2))(
        RD.success(21)
      );
      expect(result.type).toBe('Success');
      expect((result as any).data).toBe(42);
    });

    it('should handle failure in chain', () => {
      const result = RD.flatMap((x: number) => RD.failure('error'))(
        RD.success(21)
      );
      expect(result.type).toBe('Failure');
    });

    it('should preserve other states', () => {
      const f = (x: number) => RD.success(x * 2);
      expect(RD.flatMap(f)(RD.notAsked()).type).toBe('NotAsked');
      expect(RD.flatMap(f)(RD.loading()).type).toBe('Loading');
      expect(RD.flatMap(f)(RD.failure('error')).type).toBe('Failure');
    });
  });

  describe('Type guards', () => {
    it('should correctly identify NotAsked', () => {
      expect(RD.isNotAsked(RD.notAsked())).toBe(true);
      expect(RD.isNotAsked(RD.loading())).toBe(false);
    });

    it('should correctly identify Loading', () => {
      expect(RD.isLoading(RD.loading())).toBe(true);
      expect(RD.isLoading(RD.notAsked())).toBe(false);
    });

    it('should correctly identify Failure', () => {
      expect(RD.isFailure(RD.failure('error'))).toBe(true);
      expect(RD.isFailure(RD.success(42))).toBe(false);
    });

    it('should correctly identify Success', () => {
      expect(RD.isSuccess(RD.success(42))).toBe(true);
      expect(RD.isSuccess(RD.loading())).toBe(false);
    });
  });

  describe('getOrElse', () => {
    it('should return data on success', () => {
      const result = RD.getOrElse(0)(RD.success(42));
      expect(result).toBe(42);
    });

    it('should return default value on other states', () => {
      expect(RD.getOrElse(0)(RD.notAsked())).toBe(0);
      expect(RD.getOrElse(0)(RD.loading())).toBe(0);
      expect(RD.getOrElse(0)(RD.failure('error'))).toBe(0);
    });
  });
});
