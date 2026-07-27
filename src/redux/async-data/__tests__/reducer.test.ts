import { asyncDataReducer, initialState } from '../reducer';
import {
  asyncDataRequest,
  asyncDataSuccess,
  asyncDataFailure,
  asyncDataReset,
} from '../actions';
import { isLoading, isSuccess, isFailure, isNotAsked } from '../types';

describe('asyncDataReducer', () => {
  it('should return initial state', () => {
    const result = asyncDataReducer(undefined, asyncDataRequest('test'));
    expect(result).toBeDefined();
  });

  it('should handle ASYNC_DATA_REQUEST', () => {
    const action = asyncDataRequest('users');
    const result = asyncDataReducer(initialState, action);
    expect(isLoading(result['users'])).toBe(true);
  });

  it('should handle ASYNC_DATA_SUCCESS', () => {
    const action = asyncDataSuccess('users', [{ id: 1, name: 'John' }]);
    const result = asyncDataReducer(initialState, action);
    expect(isSuccess(result['users'])).toBe(true);
    if (result['users'].type === 'Success') {
      expect(result['users'].data).toEqual([{ id: 1, name: 'John' }]);
    }
  });

  it('should handle ASYNC_DATA_FAILURE', () => {
    const error = new Error('Network error');
    const action = asyncDataFailure('users', error);
    const result = asyncDataReducer(initialState, action);
    expect(isFailure(result['users'])).toBe(true);
    if (result['users'].type === 'Failure') {
      expect(result['users'].error).toBe(error);
    }
  });

  it('should handle ASYNC_DATA_RESET', () => {
    const state = {
      users: { type: 'Success' as const, data: [{ id: 1 }] },
    };
    const action = asyncDataReset('users');
    const result = asyncDataReducer(state as any, action);
    expect(isNotAsked(result['users'])).toBe(true);
  });

  it('should handle multiple keys independently', () => {
    let state = initialState;
    state = asyncDataReducer(state, asyncDataRequest('users'));
    state = asyncDataReducer(state, asyncDataRequest('posts'));
    expect(isLoading(state['users'])).toBe(true);
    expect(isLoading(state['posts'])).toBe(true);
  });
});
