import { createAsyncDataReducer, asyncDataActions } from '../src/redux/async-data-reducer';
import { AsyncData, isLoading, isSuccess, isFailure } from '../src/redux/async-data-adt';

describe('AsyncData Reducer', () => {
  const reducer = createAsyncDataReducer<number, string>(AsyncData.notAsked());

  it('should handle FETCH_START', () => {
    const state = AsyncData.notAsked<number>();
    const action = asyncDataActions.fetchStart<number>();
    const newState = reducer(state, action);
    expect(isLoading(newState)).toBe(true);
  });

  it('should handle FETCH_SUCCESS', () => {
    const state = AsyncData.loading<number>();
    const action = asyncDataActions.fetchSuccess<number>(42);
    const newState = reducer(state, action);
    expect(isSuccess(newState)).toBe(true);
    if (isSuccess(newState)) {
      expect(newState.data).toBe(42);
    }
  });

  it('should handle FETCH_FAILURE', () => {
    const state = AsyncData.loading<number>();
    const action = asyncDataActions.fetchFailure<number>('Error');
    const newState = reducer(state, action);
    expect(isFailure(newState)).toBe(true);
    if (isFailure(newState)) {
      expect(newState.error).toBe('Error');
    }
  });

  it('should handle RESET', () => {
    const state = AsyncData.success<number>(42);
    const action = asyncDataActions.reset<number>();
    const newState = reducer(state, action);
    expect(isSuccess(newState)).toBe(false);
  });
});
