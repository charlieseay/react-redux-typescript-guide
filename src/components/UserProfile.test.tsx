import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { UserProfile } from './UserProfile';
import { createAsyncReducer } from '../redux/async-data-reducer';
import { success, failure, loading, notAsked } from '../redux/async-data-adt';

const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
};

describe('UserProfile Component', () => {
  it('should render loading state', () => {
    const testStore = createStore(
      combineReducers({
        user: () => loading(),
      }),
      applyMiddleware(thunk)
    );

    render(
      <Provider store={testStore}>
        <UserProfile userId="1" />
      </Provider>
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render success state with user data', () => {
    const testStore = createStore(
      combineReducers({
        user: () => success(mockUser),
      }),
      applyMiddleware(thunk)
    );

    render(
      <Provider store={testStore}>
        <UserProfile userId="1" />
      </Provider>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Email: john@example.com')).toBeInTheDocument();
  });

  it('should render failure state with error message', () => {
    const testError = new Error('Failed to fetch user');
    const testStore = createStore(
      combineReducers({
        user: () => failure(testError),
      }),
      applyMiddleware(thunk)
    );

    render(
      <Provider store={testStore}>
        <UserProfile userId="1" />
      </Provider>
    );

    expect(screen.getByText('Error: Failed to fetch user')).toBeInTheDocument();
    expect(screen.getByText('Retry')).toBeInTheDocument();
  });

  it('should render not asked state', () => {
    const testStore = createStore(
      combineReducers({
        user: () => notAsked(),
      }),
      applyMiddleware(thunk)
    );

    render(
      <Provider store={testStore}>
        <UserProfile userId="1" />
      </Provider>
    );

    expect(screen.getByText('Click to load user data')).toBeInTheDocument();
  });
});
