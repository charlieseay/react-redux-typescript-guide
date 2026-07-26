import {
  createAsyncDataReducer,
  createMultiAsyncDataReducer,
} from '../async-data.reducer';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
  asyncDataReset,
} from '../async-data.actions';
import { createInitial } from '../async-data.types';

interface TestData {
  id: number;
  name: string;
}

describe('AsyncData Reducer', () => {
  describe('createAsyncDataReducer', () => {
    const reducer = createAsyncDataReducer<TestData>(createInitial());

    it('should return initial state', () => {
      const state = reducer(undefined, { type: 'UNKNOWN' } as any);
      expect(state.type).toBe('INITIAL');
    });

    it('should handle REQUEST action', () => {
      const state = reducer(createInitial(), asyncDataRequest('test-id'));
      expect(state.type).toBe('PENDING');
    });

    it('should handle SUCCESS action', () => {
      const data: TestData = { id: 1, name: 'test' };
      const state = reducer(
        createInitial(),
        asyncDataSuccess('test-id', data)
      );
      expect(state.type).toBe('SUCCESS');
      if (state.type === 'SUCCESS') {
        expect(state.payload).toEqual(data);
      }
    });

    it('should handle FAILURE action', () => {
      const error = 'Test error';
      const state = reducer(
        createInitial(),
        asyncDataFailure('test-id', error)
      );
      expect(state.type).toBe('FAILURE');
      if (state.type === 'FAILURE') {
        expect(state.error).toBe(error);
      }
    });

    it('should handle RESET action', () => {
      const data: TestData = { id: 1, name: 'test' };
      let state = reducer(createInitial(), asyncDataSuccess('test-id', data));
      state = reducer(state, asyncDataReset('test-id'));
      expect(state.type).toBe('INITIAL');
    });
  });

  describe('createMultiAsyncDataReducer', () => {
    const reducer = createMultiAsyncDataReducer<TestData>();

    it('should return empty initial state', () => {
      const state = reducer(undefined, { type: 'UNKNOWN' } as any);
      expect(state).toEqual({});
    });

    it('should handle multiple requests independently', () => {
      let state = reducer(undefined, asyncDataRequest('request-1'));
      expect(state['request-1'].type).toBe('PENDING');

      state = reducer(state, asyncDataRequest('request-2'));
      expect(state['request-1'].type).toBe('PENDING');
      expect(state['request-2'].type).toBe('PENDING');
    });

    it('should handle success for specific request', () => {
      const data: TestData = { id: 1, name: 'test' };
      let state = reducer(undefined, asyncDataRequest('request-1'));
      state = reducer(state, asyncDataRequest('request-2'));
      state = reducer(state, asyncDataSuccess('request-1', data));

      expect(state['request-1'].type).toBe('SUCCESS');
      expect(state['request-2'].type).toBe('PENDING');
    });

    it('should handle failure for specific request', () => {
      const error = 'Test error';
      let state = reducer(undefined, asyncDataRequest('request-1'));
      state = reducer(state, asyncDataFailure('request-1', error));

      expect(state['request-1'].type).toBe('FAILURE');
    });
  });
});
