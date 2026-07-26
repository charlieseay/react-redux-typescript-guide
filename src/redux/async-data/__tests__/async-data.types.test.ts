import {
  createInitial,
  createPending,
  createSuccess,
  createFailure,
  isInitial,
  isPending,
  isSuccess,
  isFailure,
} from '../async-data.types';

describe('AsyncData Types', () => {
  describe('Type Guards', () => {
    it('should correctly identify Initial state', () => {
      const initial = createInitial();
      expect(isInitial(initial)).toBe(true);
      expect(isPending(initial)).toBe(false);
      expect(isSuccess(initial)).toBe(false);
      expect(isFailure(initial)).toBe(false);
    });

    it('should correctly identify Pending state', () => {
      const pending = createPending();
      expect(isInitial(pending)).toBe(false);
      expect(isPending(pending)).toBe(true);
      expect(isSuccess(pending)).toBe(false);
      expect(isFailure(pending)).toBe(false);
    });

    it('should correctly identify Success state', () => {
      const success = createSuccess({ id: 1, name: 'test' });
      expect(isInitial(success)).toBe(false);
      expect(isPending(success)).toBe(false);
      expect(isSuccess(success)).toBe(true);
      expect(isFailure(success)).toBe(false);
    });

    it('should correctly identify Failure state', () => {
      const failure = createFailure('Error message');
      expect(isInitial(failure)).toBe(false);
      expect(isPending(failure)).toBe(false);
      expect(isSuccess(failure)).toBe(false);
      expect(isFailure(failure)).toBe(true);
    });
  });

  describe('State Creators', () => {
    it('should create Initial state', () => {
      const initial = createInitial();
      expect(initial.type).toBe('INITIAL');
    });

    it('should create Pending state', () => {
      const pending = createPending();
      expect(pending.type).toBe('PENDING');
    });

    it('should create Success state with payload', () => {
      const data = { id: 1, name: 'test' };
      const success = createSuccess(data);
      expect(success.type).toBe('SUCCESS');
      expect(success.payload).toEqual(data);
    });

    it('should create Failure state with error message', () => {
      const error = 'Test error';
      const failure = createFailure(error);
      expect(failure.type).toBe('FAILURE');
      expect(failure.error).toBe(error);
    });

    it('should create Failure state with Error object', () => {
      const error = new Error('Test error');
      const failure = createFailure(error);
      expect(failure.type).toBe('FAILURE');
      expect(failure.error).toBe('Test error');
    });
  });
});
