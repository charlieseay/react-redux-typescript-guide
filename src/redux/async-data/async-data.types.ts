import { Action } from 'redux';

/**
 * Algebraic Data Type (ADT) for modeling async data states
 * Represents the four possible states of an async operation
 */

export interface Pending {
  type: 'PENDING';
}

export interface Success<T> {
  type: 'SUCCESS';
  payload: T;
}

export interface Failure {
  type: 'FAILURE';
  error: Error | string;
}

export interface Initial {
  type: 'INITIAL';
}

/**
 * Union type representing all possible states of async data
 */
export type AsyncData<T> = Initial | Pending | Success<T> | Failure;

/**
 * Type guards for discriminating AsyncData union type
 */
export const isInitial = <T,>(data: AsyncData<T>): data is Initial =>
  data.type === 'INITIAL';

export const isPending = <T,>(data: AsyncData<T>): data is Pending =>
  data.type === 'PENDING';

export const isSuccess = <T,>(data: AsyncData<T>): data is Success<T> =>
  data.type === 'SUCCESS';

export const isFailure = <T,>(data: AsyncData<T>): data is Failure =>
  data.type === 'FAILURE';

/**
 * Helper function to create initial state
 */
export const createInitial = (): Initial => ({
  type: 'INITIAL',
});

/**
 * Helper function to create pending state
 */
export const createPending = (): Pending => ({
  type: 'PENDING',
});

/**
 * Helper function to create success state
 */
export const createSuccess = <T,>(payload: T): Success<T> => ({
  type: 'SUCCESS',
  payload,
});

/**
 * Helper function to create failure state
 */
export const createFailure = (error: Error | string): Failure => ({
  type: 'FAILURE',
  error: error instanceof Error ? error.message : error,
});
