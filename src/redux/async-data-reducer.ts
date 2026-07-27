import { AsyncData, asyncData } from './async-data-adt';

export interface AsyncDataAction<T, E = string> {
  type: string;
  payload?: T;
  error?: E;
}

export const createAsyncDataReducer = <T, E = string>(
  initialState: AsyncData<T, E> = asyncData.notAsked()
) => {
  return (
    state: AsyncData<T, E> = initialState,
    action: AsyncDataAction<T, E>
  ): AsyncData<T, E> => {
    switch (action.type) {
      case 'REQUEST':
        return asyncData.loading<T, E>();
      case 'SUCCESS':
        if (action.payload === undefined) {
          console.error('SUCCESS action requires payload');
          return state;
        }
        return asyncData.success<T, E>(action.payload);
      case 'FAILURE':
        if (action.error === undefined) {
          console.error('FAILURE action requires error');
          return state;
        }
        return asyncData.failure<T, E>(action.error);
      case 'RESET':
        return asyncData.notAsked<T, E>();
      default:
        return state;
    }
  };
};

export const createAsyncDataActions = <T, E = string>(prefix: string) => ({
  request: (): AsyncDataAction<T, E> => ({
    type: `${prefix}_REQUEST`,
  }),
  success: (payload: T): AsyncDataAction<T, E> => ({
    type: `${prefix}_SUCCESS`,
    payload,
  }),
  failure: (error: E): AsyncDataAction<T, E> => ({
    type: `${prefix}_FAILURE`,
    error,
  }),
  reset: (): AsyncDataAction<T, E> => ({
    type: `${prefix}_RESET`,
  }),
});
