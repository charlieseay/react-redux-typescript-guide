import { RemoteData } from './types';
import {
  AsyncDataAction,
  ASYNC_DATA_REQUEST,
  ASYNC_DATA_SUCCESS,
  ASYNC_DATA_FAILURE,
  ASYNC_DATA_RESET,
} from './actions';

export interface AsyncDataState {
  [key: string]: RemoteData<Error, any>;
}

const initialState: AsyncDataState = {};

export const asyncDataReducer = (
  state: AsyncDataState = initialState,
  action: AsyncDataAction<any>
): AsyncDataState => {
  switch (action.type) {
    case ASYNC_DATA_REQUEST: {
      const { key } = action.payload;
      return {
        ...state,
        [key]: RemoteData.loading(),
      };
    }

    case ASYNC_DATA_SUCCESS: {
      const { key, data } = action.payload;
      return {
        ...state,
        [key]: RemoteData.success(data),
      };
    }

    case ASYNC_DATA_FAILURE: {
      const { key, error } = action.payload;
      return {
        ...state,
        [key]: RemoteData.failure(error),
      };
    }

    case ASYNC_DATA_RESET: {
      const { key } = action.payload;
      return {
        ...state,
        [key]: RemoteData.notAsked(),
      };
    }

    default:
      return state;
  }
};
