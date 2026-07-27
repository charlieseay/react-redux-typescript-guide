import {
  RemoteData,
  notAsked,
  loading,
  failure,
  success,
  fold,
  map,
  chain,
  getOrElse,
  isSuccess,
  isFailure,
  isLoading,
} from '../redux/async-data-adt';

// Example 1: Basic usage with type guards
const exampleBasicUsage = () => {
  const data: RemoteData<string, number> = success(42);

  if (isSuccess(data)) {
    console.log('Value:', data.data); // 42
  }

  if (isFailure(data)) {
    console.log('Error:', data.error);
  }

  if (isLoading(data)) {
    console.log('Loading...');
  }
};

// Example 2: Using fold for pattern matching
const exampleFold = () => {
  const data: RemoteData<string, number> = success(42);

  const result = fold(
    () => 'Not asked',
    () => 'Loading',
    (error) => `Error: ${error}`,
    (value) => `Success: ${value}`
  )(data);

  console.log(result); // "Success: 42"
};

// Example 3: Using map to transform success value
const exampleMap = () => {
  const data: RemoteData<string, number> = success(42);
  const mapped = map((x) => x * 2)(data);

  if (isSuccess(mapped)) {
    console.log(mapped.data); // 84
  }
};

// Example 4: Using chain for dependent operations
const exampleChain = () => {
  const data: RemoteData<string, number> = success(42);

  const chained = chain((x) => {
    if (x > 50) {
      return failure('Value too large');
    }
    return success(x * 2);
  })(data);

  if (isSuccess(chained)) {
    console.log(chained.data); // 84
  }
};

// Example 5: Using getOrElse for default values
const exampleGetOrElse = () => {
  const data1: RemoteData<string, number> = success(42);
  const data2: RemoteData<string, number> = failure('Error');

  console.log(getOrElse(0)(data1)); // 42
  console.log(getOrElse(0)(data2)); // 0
};

// Example 6: Composing multiple operations
const exampleComposition = () => {
  const data: RemoteData<string, number> = success(10);

  const result = chain((x) => {
    if (x < 0) return failure('Negative number');
    return success(x * 2);
  })(map((x) => x + 5)(data));

  const finalValue = getOrElse(-1)(result);
  console.log(finalValue); // 30
};

export {
  exampleBasicUsage,
  exampleFold,
  exampleMap,
  exampleChain,
  exampleGetOrElse,
  exampleComposition,
};
