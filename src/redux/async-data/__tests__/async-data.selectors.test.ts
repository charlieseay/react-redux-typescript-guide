import {
  selectIsInitial,
  selectIsPending,
  selectIsSuccess,
  selectIsFailure,
  selectData,
  selectError,
  selectIsLoading,
  selectHasData,
  selectHasError,
} from '../async-data.selectors';
import {
  createInitial,
  createPending,
  createSuccess,
  createFailure,
} from '../async-data.types';

interface TestData {
  id: number;
  name: string;
}

describe('AsyncData Selectors', () => {
  const testData: TestData = { id: 1, name: 'test' };

  describe('State Type Selectors', () => {
    it('selectIsInitial should return true for Initial state', () => {
      expect(selectIsInitial(createInitial())).toBe(true);
      expect(selectIsInitial(createPending())).toBe(false);
    });

    it('selectIsPending should return true for Pending state', () => {
      expect(selectIsPending(createPending())).toBe(true);
      expect(selectIsPending(createInitial())).toBe(false);
    });

    it('selectIsSuccess should return true for Success state', () => {
      expect(selectIsSuccess(createSuccess(testData))).toBe(true);
      expect(selectIsSuccess(createInitial())).toBe(false);
    });

    it('selectIsFailure should return true for Failure state', () => {
      expect(selectIsFailure(createFailure('error'))).toBe(true);
      expect(selectIsFailure(createInitial())).toBe(false);
    });
  });

  describe('Data Selectors', () => {
    it('selectData should return payload for Success state', () => {
      const data = selectData(createSuccess(testData));
      expect(data).toEqual(testData);
    });

    it('selectData should return null for non-Success states', () => {
      expect(selectData(createInitial())).toBeNull();
      expect(selectData(createPending())).toBeNull();
      expect(selectData(createFailure('error'))).toBeNull();
    });

    it('selectError should return error for Failure state', () => {
      const error = selectError(createFailure('test error'));
      expect(error).toBe('test error');
    });

    it('selectError should return null for non-Failure states', () => {
      expect(selectError(createInitial())).toBeNull();
      expect(selectError(createPending())).toBeNull();
      expect(selectError(createSuccess(testData))).toBeNull();
    });
  });

  describe('Convenience Selectors', () => {
    it('selectIsLoading should return true for Pending state', () => {
      expect(selectIsLoading(createPending())).toBe(true);
      expect(selectIsLoading(createInitial())).toBe(false);
    });

    it('selectHasData should return true for Success state', () => {
      expect(selectHasData(createSuccess(testData))).toBe(true);
      expect(selectHasData(createInitial())).toBe(false);
    });

    it('selectHasError should return true for Failure state', () => {
      expect(selectHasError(createFailure('error'))).toBe(true);
      expect(selectHasError(createInitial())).toBe(false);
    });
  });
});
