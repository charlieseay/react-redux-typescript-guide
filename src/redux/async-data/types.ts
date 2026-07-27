import { Either } from 'fp-ts/lib/Either';

/**
 * Algebraic Data Type for modeling async data states
 * Represents the four possible states of an async operation:
 * - NotAsked: Initial state, no request has been made
 * - Loading: Request is in progress
 * - Success: Request completed successfully with data
 * - Failure: Request failed with an error
 */
export type AsyncData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; value: A }
  | { type: 'Failure'; error: E };

/**
 * Type guard for NotAsked state
 */
export const isNotAsked = <E, A>(data: AsyncData<E, A>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

/**
 * Type guard for Loading state
 */
export const isLoading = <E, A>(data: AsyncData<E, A>): data is { type: 'Loading' } =>
  data.type === 'Loading';

/**
 * Type guard for Success state
 */
export const isSuccess = <E, A>(data: AsyncData<E, A>): data is { type: 'Success'; value: A } =>
  data.type === 'Success';

/**
 * Type guard for Failure state
 */
export const isFailure = <E, A>(data: AsyncData<E, A>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';

/**
 * Map over the success value
 */
export const map = <E, A, B>(f: (a: A) => B) => (data: AsyncData<E, A>): AsyncData<E, B> => {
  if (isSuccess(data)) {
    return { type: 'Success', value: f(data.value) };
  }
  return data as AsyncData<E, B>;
};

/**
 * Fold/pattern match over all states
 */
export const fold = <E, A, R>({
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: {
  onNotAsked: () => R;
  onLoading: () => R;
  onSuccess: (value: A) => R;
  onFailure: (error: E) => R;
}) => (data: AsyncData<E, A>): R => {
  switch (data.type) {
    case 'NotAsked':
      return onNotAsked();
    case 'Loading':
      return onLoading();
    case 'Success':
      return onSuccess(data.value);
    case 'Failure':
      return onFailure(data.error);
  }
};

/**
 * Get the value if in Success state, otherwise return default
 */
export const getOrElse = <E, A>(defaultValue: A) => (data: AsyncData<E, A>): A =>
  isSuccess(data) ? data.value : defaultValue;

/**
 * Convert AsyncData to Either for fp-ts compatibility
 */
export const toEither = <E, A>(data: AsyncData<E, A>): Either<E, A> => {
  if (isSuccess(data)) {
    return { _tag: 'Right', right: data.value };
  }
  if (isFailure(data)) {
    return { _tag: 'Left', left: data.error };
  }
  // For NotAsked and Loading, we return a default error
  return { _tag: 'Left', left: new Error('Data not ready') as any };
};
