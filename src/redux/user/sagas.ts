import { call, put, takeEvery } from 'redux-saga/effects';
import { FETCH_USER_REQUEST, FETCH_USERS_REQUEST } from './actions';
import {
  fetchUserSuccess,
  fetchUserFailure,
  fetchUsersSuccess,
  fetchUsersFailure,
} from './actions';
import { User, UserError } from './types';

// Mock API calls - replace with actual API calls
const fetchUserFromAPI = async (userId: string): Promise<User> => {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }
  return response.json();
};

const fetchUsersFromAPI = async (): Promise<User[]> => {
  const response = await fetch('/api/users');
  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }
  return response.json();
};

function* fetchUserSaga(action: ReturnType<typeof FETCH_USER_REQUEST>) {
  try {
    const user: User = yield call(fetchUserFromAPI, action.payload);
    yield put(fetchUserSuccess(user));
  } catch (error) {
    const userError: UserError = {
      code: 'FETCH_USER_ERROR',
      message: error instanceof Error ? error.message : 'Unknown error',
    };
    yield put(fetchUserFailure(userError));
  }
}

function* fetchUsersSaga() {
  try {
    const users: User[] = yield call(fetchUsersFromAPI);
    yield put(fetchUsersSuccess(users));
  } catch (error) {
    const userError: UserError = {
      code: 'FETCH_USERS_ERROR',
      message: error instanceof Error ? error.message : 'Unknown error',
    };
    yield put(fetchUsersFailure(userError));
  }
}

export function* userSaga() {
  yield takeEvery(FETCH_USER_REQUEST, fetchUserSaga);
  yield takeEvery(FETCH_USERS_REQUEST, fetchUsersSaga);
}
