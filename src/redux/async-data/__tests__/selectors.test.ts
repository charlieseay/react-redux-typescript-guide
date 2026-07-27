import {
  selectIsLoading,
  selectIsSuccess,
  selectIsFailure,
  selectData,
  selectError,
  selectDataOrElse,
} from '../selectors';
import { AsyncData } from '../types';

describe('Async Data Selectors', () => {
  describe('selectIsLoading', () => {
    it('should return true for Loading state', () => {
      const data: AsyncData<Error, string> = { type: 'Loading' };
      expect(selectIsLoading(data)).toBe(true);
    });

    it('should return false for other states', () => {
      expect(selectIsLoading({ type: 'NotAsked' })).toBe(false);
      expect(selectIsLoading({ type: 'Success', value: 'test' })).toBe(false);
      expect(selectIsLoading({ type: 'Failure', error: new Error('test') })).toBe(false);
    });
  });

  describe('selectIsSuccess', () => {
    it('should return true for Success state', () => {
      const data: AsyncData<Error, string> = { type: 'Success', value: 'test' };
      expect(selectIsSuccess(data)).toBe(true);
    });

    it('should return false for other states', () => {
      expect(selectIsSuccess({ type: 'NotAsked' })).toBe(false);
      expect(selectIsSuccess({ type: 'Loading' })).toBe(false);
      expect(selectIsSuccess({ type: 'Failure', error: new Error('test') })).toBe(false);
    });
  });

  describe('selectIsFailure', () => {
    it('should return true for Failure state', () => {
      const data: AsyncData<Error, string> = { type: 'Failure', error: new Error('test') };
      expect(selectIsFailure(data)).toBe(true);
    });

    it('should return false for other states', () => {
      expect(selectIsFailure({ type: 'NotAsked' })).toBe(false);
      expect(selectIsFailure({ type: 'Loading' })).toBe(false);
      expect(selectIsFailure({ type: 'Success', value: 'test' })).toBe(false);
    });
  });

  describe('selectData', () => {
    it('should return value for Success state', () => {
      const data: AsyncData<Error, string> = { type: 'Success', value: 'test' };
      expect(selectData(data)).toBe('test');
    });

    it('should return undefined for other states', () => {
      expect(selectData({ type: 'NotAsked' })).toBeUndefined();
      expect(selectData({ type: 'Loading' })).toBeUndefined();
      expect(selectData({ type: 'Failure', error: new Error('test') })).toBeUndefined();
    });
  });

  describe('selectError', () => {
    it('should return error for Failure state', () => {
      const error = new Error('test error');
      const data: AsyncData<Error, string> = { type: 'Failure', error };
      expect(selectError(data)).toBe(error);
    });

    it('should return undefined for other states', () => {
      expect(selectError({ type: 'NotAsked' })).toBeUndefined();
      expect(selectError({ type: 'Loading' })).toBeUndefined();
      expect(selectError({ type: 'Success', value: 'test' })).toBeUndefined();
    });
  });

  describe('selectDataOrElse', () => {
    it('should return value for Success state', () => {
      const data: AsyncData<Error, string> = { type: 'Success', value: 'test' };
      expect(selectDataOrElse('default')(data)).toBe('test');
    });

    it('should return default for other states', () => {
      expect(selectDataOrElse('default')({ type: 'NotAsked' })).toBe('default');
      expect(selectDataOrElse('default')({ type: 'Loading' })).toBe('default');
      expect(selectDataOrElse('default')({ type: 'Failure', error: new Error('test') })).toBe(
        'default'
      );
    });
  });
});
