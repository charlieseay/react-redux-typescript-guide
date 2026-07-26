import { RemoteData, success, loading, failure, fold, map } from '../redux/async-data-adt';

// Example: User data modeling
interface User {
  id: number;
  name: string;
  email: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Example state
type UserRemoteData = RemoteData<ApiError, User>;

// Example: Creating different states
const notAskedState: UserRemoteData = { type: 'NotAsked' };
const loadingState: UserRemoteData = loading();
const failureState: UserRemoteData = failure({
  code: 'USER_NOT_FOUND',
  message: 'User not found',
});
const successState: UserRemoteData = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example: Pattern matching
const renderUserUI = (userRemoteData: UserRemoteData): string => {
  return fold(
    () => 'Please load user data',
    () => 'Loading user...',
    (error) => `Error: ${error.message}`,
    (user) => `User: ${user.name} (${user.email})`
  )(userRemoteData);
};

// Example: Mapping
const getUserName = (userRemoteData: UserRemoteData): RemoteData<ApiError, string> => {
  return map((user) => user.name)(userRemoteData);
};

// Example: Usage
console.log(renderUserUI(notAskedState)); // 'Please load user data'
console.log(renderUserUI(loadingState)); // 'Loading user...'
console.log(renderUserUI(failureState)); // 'Error: User not found'
console.log(renderUserUI(successState)); // 'User: John Doe (john@example.com)'

const userNameData = getUserName(successState);
console.log(renderUserUI(userNameData)); // 'User: John Doe (john@example.com)'
