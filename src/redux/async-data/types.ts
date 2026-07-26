import { Either } from 'fp-ts/lib/Either';

/**
 * Algebraic Data Type for modeling async data states
 * Represents the four possible states of an async operation:
 * - NotAsked: Operation has not been initiated
 * - Loading: Operation is in progress
 * - Success: Operation completed successfully with data
 * - Failure: Operation failed with an error
 */

export type RemoteData<E, A> =
  | { readonly type: 'NotAsked' }
  | { readonly type: 'Loading' }
  | { readonly type: 'Success'; readonly value: A }
  | { readonly type: 'Failure'; readonly error: E };

/**
 * Smart constructors for RemoteData ADT
 */
export const RemoteData = {
  notAsked: <E, A>(): RemoteData<E, A> => ({
    type: 'NotAsked',
  }),

  loading: <E, A>(): RemoteData<E, A> => ({
    type: 'Loading',
  }),

  success: <E, A>(value: A): RemoteData<E, A> => ({
    type: 'Success',
    value,
  }),

  failure: <E, A>(error: E): RemoteData<E, A> => ({
    type: 'Failure',
    error,
  }),

  /**
   * Map over the success value
   */
  map: <E, A, B>(f: (a: A) => B, rd: RemoteData<E, A>): RemoteData<E, B> => {
    switch (rd.type) {
      case 'NotAsked':
        return RemoteData.notAsked();
      case 'Loading':
        return RemoteData.loading();
      case 'Success':
        return RemoteData.success(f(rd.value));
      case 'Failure':
        return RemoteData.failure(rd.error);
    }
  },

  /**
   * FlatMap (bind) over the success value
   */
  flatMap: <E, A, B>(
    f: (a: A) => RemoteData<E, B>,
    rd: RemoteData<E, A>
  ): RemoteData<E, B> => {
    switch (rd.type) {
      case 'NotAsked':
        return RemoteData.notAsked();
      case 'Loading':
        return RemoteData.loading();
      case 'Success':
        return f(rd.value);
      case 'Failure':
        return RemoteData.failure(rd.error);
    }
  },

  /**
   * Fold/Pattern match over all cases
   */
  fold: <E, A, B>(
    onNotAsked: () => B,
    onLoading: () => B,
    onSuccess: (a: A) => B,
    onFailure: (e: E) => B,
    rd: RemoteData<E, A>
  ): B => {
    switch (rd.type) {
      case 'NotAsked':
        return onNotAsked();
      case 'Loading':
        return onLoading();
      case 'Success':
        return onSuccess(rd.value);
      case 'Failure':
        return onFailure(rd.error);
    }
  },

  /**
   * Get the value if Success, otherwise return default
   */
  getOrElse: <E, A>(defaultValue: A, rd: RemoteData<E, A>): A => {
    return rd.type === 'Success' ? rd.value : defaultValue;
  },

  /**
   * Check if RemoteData is in Success state
   */
  isSuccess: <E, A>(rd: RemoteData<E, A>): rd is RemoteData<E, A> & { type: 'Success' } => {
    return rd.type === 'Success';
  },

  /**
   * Check if RemoteData is in Failure state
   */
  isFailure: <E, A>(rd: RemoteData<E, A>): rd is RemoteData<E, A> & { type: 'Failure' } => {
    return rd.type === 'Failure';
  },

  /**
   * Check if RemoteData is in Loading state
   */
  isLoading: <E, A>(rd: RemoteData<E, A>): boolean => {
    return rd.type === 'Loading';
  },

  /**
   * Check if RemoteData is in NotAsked state
   */
  isNotAsked: <E, A>(rd: RemoteData<E, A>): boolean => {
    return rd.type === 'NotAsked';
  },
};
