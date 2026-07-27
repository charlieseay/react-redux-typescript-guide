import { selectAsyncData, selectIsLoading, selectData, selectError } from '../selectors';
import { success, failure, loading } from '../types';

describe('Async Data Selectors', () => {
  const state = {
    users: success<Error, any>([{ id: 1, name: 'John' }]),
    posts: failure<Error, any>(new Error('Failed to load')),
    comments: loading<Error, any>(),
  };

  it('should select async data by key', () => {
    const result = selectAsyncData('users')(state as any);
    expect(result.type).toBe('Success');
  });

  it('should check if data is loading', () => {
    expect(selectIsLoading('comments')(state as any)).toBe(true);
    expect(selectIsLoading('users')(state as any)).toBe(false);
  });

  it('should select data value', () => {
    const result = selectData('users')(state as any);
    expect(result).toEqual([{ id: 1, name: 'John' }]);
  });

  it('should return null for non-success states', () => {
    expect(selectData('posts')(state as any)).toBeNull();
    expect(selectData('comments')(state as any)).toBeNull();
  });

  it('should select error', () => {
    const result = selectError('posts')(state as any);
    expect(result?.message).toBe('Failed to load');
  });

  it('should return null for non-failure states', () => {
    expect(selectError('users')(state as any)).toBeNull();
    expect(selectError('comments')(state as any)).toBeNull();
  });
});
