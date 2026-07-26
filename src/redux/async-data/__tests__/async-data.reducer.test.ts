import { createAsyncDataReducer, createAsyncAction } from '../index';
import { AsyncDataUtils, AsyncDataGuards } from '../async-data.types';

describe('AsyncData Reducer', () => {
  it('should handle REQUEST action', () => {
    const actions = createAsyncAction<string>('FETCH_DATA');
    const reducer = createAsyncDataReducer(actions);

    const state = reducer(undefined, actions.request());
    expect(AsyncDataGuards.isLoading(state)).toBe(true);
  });

  it('should handle SUCCESS action', () => {
    const actions = createAsyncAction<string>('FETCH_DATA');
    const reducer = createAsyncDataReducer(actions);

    const state = reducer(undefined, actions.success('test data'));
    expect(AsyncDataGuards.isSuccess(state)).toBe(true);
    if (AsyncDataGuards.isSuccess(state)) {
      expect(state.data).toBe('test data');
    }
  });

  it('should handle FAILURE action', () => {
    const actions = createAsyncAction<string, Error>('FETCH_DATA');
    const reducer = createAsyncDataReducer(actions);
    const error = new Error('test error');

    const state = reducer(undefined, actions.failure(error));
    expect(AsyncDataGuards.isFailure(state)).toBe(true);
    if (AsyncDataGuards.isFailure(state)) {
      expect(state.error).toBe(error);
    }
  });

  it('should transition through states correctly', () => {
    const actions = createAsyncAction<string>('FETCH_DATA');
    const reducer = createAsyncDataReducer(actions);

    let state = AsyncDataUtils.notAsked<string>();
    expect(AsyncDataGuards.isNotAsked(state)).toBe(true);

    state = reducer(state, actions.request());
    expect(AsyncDataGuards.isLoading(state)).toBe(true);

    state = reducer(state, actions.success('data'));
    expect(AsyncDataGuards.isSuccess(state)).toBe(true);
  });
});
