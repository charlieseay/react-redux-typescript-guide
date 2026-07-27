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
 * Type guards for AsyncData ADT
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
 * Constructors for AsyncData ADT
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
 * Fold/Match function for exhaustive pattern matching
 */
export const fold = <E, A, B>({
  onNotAsked,
  onLoading,
  onSuccess,
  onFailure,
}: {
  onNotAsked: () => B;
  onLoading: () => B;
  onSuccess: (value: A) => B;
  onFailure: (error: E) => B;
}) => (data: AsyncData<E, A>): B => {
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
 * Map function to transform the success value
 */
export const map = <E, A, B>(f: (a: A) => B) => (data: AsyncData<E, A>): AsyncData<E, B> => {
  switch (data.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Success':
      return success(f(data.value));
    case 'Failure':
      return failure(data.error);
  }
};

/**
 * MapError function to transform the error
 */
export const mapError = <E, F, A>(f: (e: E) => F) => (data: AsyncData<E, A>): AsyncData<F, A> => {
  switch (data.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Success':
      return success(data.value);
    case 'Failure':
      return failure(f(data.error));
  }
};

/**
 * FlatMap function for chaining async operations
 */
export const flatMap = <E, A, B>(f: (a: A) => AsyncData<E, B>) => (
  data: AsyncData<E, A>
): AsyncData<E, B> => {
  switch (data.type) {
    case 'NotAsked':
      return notAsked();
    case 'Loading':
      return loading();
    case 'Success':
      return f(data.value);
    case 'Failure':
      return failure(data.error);
  }
};

/**
 * GetOrElse function to extract value or provide default
 */
export const getOrElse = <E, A>(defaultValue: A) => (data: AsyncData<E, A>): A => {
  switch (data.type) {
    case 'Success':
      return data.value;
    default:
      return defaultValue;
  }
};
