import { AnyAction } from 'redux';
import { AsyncData, AsyncDataUtils } from './async-data.types';

/**
 * Higher-order reducer for handling async data
 */
export const createAsyncDataReducer = <T, E = Error>(
  actionTypes: {
    REQUEST: string;
    SUCCESS: string;
    FAILURE: string;
  },
  initialState: AsyncData<T, E> = AsyncDataUtils.notAsked<T, E>()
) => {
  return (state: AsyncData<T, E> = initialState, action: AnyAction): AsyncData<T, E> => {
    switch (action.type) {
      case actionTypes.REQUEST:
        return AsyncDataUtils.loading<T, E>();

      case actionTypes.SUCCESS:
        return AsyncDataUtils.success<T, E>(action.payload);

      case actionTypes.FAILURE:
        return AsyncDataUtils.failure<T, E>(action.error);

      default:
        return state;
    }
  };
};

/**
 * Combine multiple async data reducers
 */
export const combineAsyncDataReducers = <T extends Record<string, AsyncData<any, any>>>(
  reducers: Record<keyof T, (state: any, action: AnyAction) => any>
) => {
  return (state: T = {} as T, action: AnyAction): T => {
    const nextState = { ...state };

    Object.keys(reducers).forEach((key) => {
      nextState[key as keyof T] = reducers[key as keyof T](state[key as keyof T], action);
    });

    return nextState;
  };
};
