import { RemoteData, notAsked } from '../redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { User, ApiError } from './user-data-example';

export type UserRemoteData = RemoteData<ApiError, User>;

export interface UserState {
  user: UserRemoteData;
}

const initialState: UserState = {
  user: notAsked(),
};

type UserAction = AsyncDataAction<ApiError, User>;

const userReducer = createAsyncDataReducer<ApiError, User>(notAsked());

export const userDataReducer = (state: UserState = initialState, action: UserAction): UserState => {
  switch (action.type) {
    case 'ASYNC_DATA_REQUEST':
    case 'ASYNC_DATA_SUCCESS':
    case 'ASYNC_DATA_FAILURE':
    case 'ASYNC_DATA_RESET':
      return {
        ...state,
        user: userReducer(state.user, action),
      };
    default:
      return state;
  }
};
