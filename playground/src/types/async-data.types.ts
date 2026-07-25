/**
 * Algebraic Data Type for representing async data states
 */
export type AsyncData<T, E = Error> =
  | { type: 'NOT_ASKED' }
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; data: T }
  | { type: 'FAILURE'; error: E };

/**
 * Constructor function for NOT_ASKED state
 */
export const notAsked = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'NOT_ASKED',
});

/**
 * Constructor function for LOADING state
 */
export const loading = <T, E = Error>(): AsyncData<T, E> => ({
  type: 'LOADING',
});

/**
 * Constructor function for SUCCESS state
 */
export const success = <T, E = Error>(data: T): AsyncData<T, E> => ({
  type: 'SUCCESS',
  data,
});

/**
 * Constructor function for FAILURE state
 */
export const failure = <T, E = Error>(error: E): AsyncData<T, E> => ({
  type: 'FAILURE',
  error,
});
