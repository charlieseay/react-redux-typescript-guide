import { Either } from 'fp-ts/lib/Either';

/**
 * Algebraic Data Type for modeling async data states
 * Represents the four possible states of an async operation:
 * - NotAsked: Operation hasn't been initiated
 * - Loading: Operation is in progress
 * - Success: Operation completed successfully with data
 * - Failure: Operation failed with an error
 */
export type AsyncData<E, A> =
  | { type: 'NotAsked' }
  | { type: 'Loading' }
  | { type: 'Success'; value: A }
  | { type: 'Failure'; error: E };

/**
 * Type guards for AsyncData
 */
export const isNotAsked = <E, A>(data: AsyncData<E, A>): data is { type: 'NotAsked' } =>
  data.type === 'NotAsked';

export const isLoading = <E, A>(data: AsyncData<E, A>): data is { type: 'Loading' } =>
  data.type === 'Loading';

export const isSuccess = <E, A>(data: AsyncData<E, A>): data is { type: 'Success'; value: A } =>
  data.type === 'Success';

export const isFailure = <E, A>(data: AsyncData<E, A>): data is { type: 'Failure'; error: E } =>
  data.type === 'Failure';

/**
 * Constructors for AsyncData
 */
export const notAsked = <E, A>(): AsyncData<E, A> => ({ type: 'NotAsked' });

export const loading = <E, A>(): AsyncData<E, A> => ({ type: 'Loading' });

export const success = <E, A>(value: A): AsyncData<E, A> => ({
  type: 'Success',
  value,
});

export const failure = <E, A>(error: E): AsyncData<E, A> => ({
  type: 'Failure',
  error,
});

/**
 * Fold/Pattern matching for AsyncData
 */
export const fold = <E, A, B>(
  onNotAsked: () => B,
  onLoading: () => B,
  onSuccess: (value: A) => B,
  onFailure: (error: E) => B
) => (data: AsyncData<E, A>): B => {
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
 * Map over the success value
 */
export const map = <E, A, B>(f: (a: A) => B) => (data: AsyncData<E, A>): AsyncData<E, B> => {
  switch (data.type) {
    case 'Success':
      return success(f(data.value));
    default:
      return data as AsyncData<E, B>;
  }
};

/**
 * FlatMap for chaining async operations
 */
export const flatMap = <E, A, B>(f: (a: A) => AsyncData<E, B>) => (
  data: AsyncData<E, A>
): AsyncData<E, B> => {
  switch (data.type) {
    case 'Success':
      return f(data.value);
    default:
      return data as AsyncData<E, B>;
  }
};

/**
 * Map over the error value
 */
export const mapError = <E, F, A>(f: (e: E) => F) => (data: AsyncData<E, A>): AsyncData<F, A> => {
  switch (data.type) {
    case 'Failure':
      return failure(f(data.error));
    default:
      return data as AsyncData<F, A>;
  }
};

/**
 * Get the value if Success, otherwise return a default
 */
export const getOrElse = <E, A>(defaultValue: A) => (data: AsyncData<E, A>): A => {
  switch (data.type) {
    case 'Success':
      return data.value;
    default:
      return defaultValue;
  }
};

/**
 * Convert AsyncData to Either for compatibility
 */
export const toEither = <E, A>(data: AsyncData<E, A>): Either<E, A> => {
  switch (data.type) {
    case 'Success':
      return { _tag: 'Right', right: data.value };
    case 'Failure':
      return { _tag: 'Left', left: data.error };
    default:
      throw new Error('Cannot convert NotAsked or Loading to Either');
  }
};
