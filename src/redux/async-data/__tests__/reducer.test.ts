import { createAsyncDataReducer, User } from '../reducer';
import { fetchRequest, fetchSuccess, fetchFailure } from '../actions';

describe('Async Data Reducer', () => {
  const reducer = createAsyncDataReducer<Error, User>();

  it('should handle initial state', () => {
    const state = reducer(undefined, { type: 'FETCH_REQUEST' } as any);
    expect(state.type).toBe('Loading');
  });

  it('should transition to Loading on FETCH_REQUEST', () => {
    const initialState = { type: 'NotAsked' as const };
    const action = fetchRequest();
    const state = reducer(initialState, action);
    expect(state.type).toBe('Loading');
  });

  it('should transition to Success on FETCH_SUCCESS', () => {
    const initialState = { type: 'Loading' as const };
    const user: User = { id: '1', name: 'John', email: 'john@example.com' };
    const action = fetchSuccess(user);
    const state = reducer(initialState, action);
    expect(state.type).toBe('Success');
    if (state.type === 'Success') {
      expect(state.value).toEqual(user);
    }
  });

  it('should transition to Failure on FETCH_FAILURE', () => {
    const initialState = { type: 'Loading' as const };
    const error = new Error('Network error');
    const action = fetchFailure(error);
    const state = reducer(initialState, action);
    expect(state.type).toBe('Failure');
    if (state.type === 'Failure') {
      expect(state.error.message).toBe('Network error');
    }
  });

  it('should handle unknown actions', () => {
    const initialState = { type: 'NotAsked' as const };
    const state = reducer(initialState, { type: 'UNKNOWN' } as any);
    expect(state).toEqual(initialState);
  });
});
