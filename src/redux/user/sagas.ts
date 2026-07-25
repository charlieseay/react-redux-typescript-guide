import { call, put, takeEvery } from 'redux-saga/effects';
import { FETCH_USER_REQUEST, FetchUserRequestAction, UserError } from './types';
import { fetchUserSuccess, fetchUserFailure } from './actions';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.example.com';

interface ApiUser {
  id: string;
  name: string;
  email: string;
}

const fetchUserFromApi = async (userId: string): Promise<ApiUser> => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `Failed to fetch user: ${response.statusText}`
    );
  }

  return response.json();
};

function* fetchUserSaga(action: FetchUserRequestAction) {
  try {
    const { userId } = action.payload;
    const user: ApiUser = yield call(fetchUserFromApi, userId);
    yield put(fetchUserSuccess(user));
  } catch (error) {
    const userError: UserError = {
      code: error instanceof Error ? 'FETCH_ERROR' : 'UNKNOWN_ERROR',
      message: error instanceof Error ? error.message : 'An unknown error occurred',
    };
    yield put(fetchUserFailure(userError));
  }
}

export function* userSaga() {
  yield takeEvery(FETCH_USER_REQUEST, fetchUserSaga);
}
