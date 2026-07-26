import { asyncDataReducer, AsyncDataState } from '../reducer';
import { asyncDataActions } from '../actions';
import { RemoteData } from '../types';

describe('asyncDataReducer', () => {
  let initialState: AsyncDataState;

  beforeEach(() => {
    initialState = {};
  });

  it('should handle initial state', () => {
    const state = asyncDataReducer(undefined, asyncDataActions.request('test'));
    expect(state).toBeDefined();
  });

  it('should handle REQUEST action', () => {
    const action = asyncDataActions.request('users');
    const state = asyncDataReducer(initialState, action);
    expect(RemoteData.isLoading(state['users'])).toBe(true);
  });

  it('should handle SUCCESS action', () => {
    const data = { id: 1, name: 'John' };
    const action = asyncDataActions.success('users', data);
    const state = asyncDataReducer(initialState, action);
    expect(RemoteData.isSuccess(state['users'])).toBe(true);
    expect(RemoteData.getOrElse(null, state['users'])).toEqual(data);
  });

  it('should handle FAILURE action', () => {
    const error = new Error('Network error');
    const action = asyncDataActions.failure('users', error);
    const state = asyncDataReducer(initialState, action);
    expect(RemoteData.isFailure(state['users'])).toBe(true);
  });

  it('should handle RESET action', () => {
    let state = asyncDataReducer(
      initialState,
      asyncDataActions.success('users', { id: 1 })
    );
    expect(RemoteData.isSuccess(state['users'])).toBe(true);

    state = asyncDataReducer(state, asyncDataActions.reset('users'));
    expect(RemoteData.isNotAsked(state['users'])).toBe(true);
  });

  it('should handle multiple keys independently', () => {
    let state = asyncDataReducer(
      initialState,
      asyncDataActions.request('users')
    );
    state = asyncDataReducer(state, asyncDataActions.request('posts'));

    expect(RemoteData.isLoading(state['users'])).toBe(true);
    expect(RemoteData.isLoading(state['posts'])).toBe(true);

    state = asyncDataReducer(
      state,
      asyncDataActions.success('users', [{ id: 1 }])
    );
    expect(RemoteData.isSuccess(state['users'])).toBe(true);
    expect(RemoteData.isLoading(state['posts'])).toBe(true);
  });
});
