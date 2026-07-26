import { call, put, takeLatest, SagaReturnType } from 'redux-saga/effects';
import { AsyncDataAction, createAsyncDataActions } from './async-data-reducer';

export interface AsyncDataSagaConfig<T, E = string> {
  prefix: string;
  apiCall: () => Promise<T>;
  errorHandler?: (error: unknown) => E;
}

export const createAsyncDataSaga = <T, E = string>(config: AsyncDataSagaConfig<T, E>) => {
  const { prefix, apiCall, errorHandler } = config;
  const actions = createAsyncDataActions<T, E>(prefix);

  function* saga() {
    try {
      const response: T = yield call(apiCall);
      yield put(actions.success(response));
    } catch (error) {
      const errorMessage = errorHandler
        ? errorHandler(error)
        : (error instanceof Error ? error.message : 'Unknown error') as E;
      yield put(actions.failure(errorMessage));
    }
  }

  return function* rootSaga() {
    yield takeLatest(`${prefix}_REQUEST`, saga);
  };
};
