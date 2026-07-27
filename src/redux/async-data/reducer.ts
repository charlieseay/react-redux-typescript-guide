import { AsyncData, notAsked, loading, success, failure } from './types';

/**
 * Generic async reducer factory
 */
export const createAsyncReducer = <E, A>(
  initialState: AsyncData<E, A> = notAsked()
) => {
  return (
    state: AsyncData<E, A> = initialState,
    action: any
  ): AsyncData<E, A> => {
    switch (action.type) {
      case action.type.endsWith('_REQUEST'):
        return loading();
      case action.type.endsWith('_SUCCESS'):
        return success(action.payload);
      case action.type.endsWith('_FAILURE'):
        return failure(action.payload);
      default:
        return state;
    }
  };
};

/**
 * Example reducer for users
 */
import { User, ApiError, fetchUsersActions } from './actions';

const initialUsersState: AsyncData<ApiError, User[]> = notAsked();

export const usersReducer = (
  state: AsyncData<ApiError, User[]> = initialUsersState,
  action: any
): AsyncData<ApiError, User[]> => {
  switch (action.type) {
    case 'FETCH_USERS_REQUEST':
      return loading();
    case 'FETCH_USERS_SUCCESS':
      return success(action.payload);
    case 'FETCH_USERS_FAILURE':
      return failure(action.payload);
    default:
      return state;
  }
};
