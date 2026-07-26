import { RemoteData, success, failure, loading, notAsked, fold, map, chain } from '../redux/async-data-adt';

// Example: User type
interface User {
  id: number;
  name: string;
  email: string;
}

type UserError = 'NetworkError' | 'NotFound' | 'ServerError';

// Example: Creating RemoteData instances
const userNotAsked: RemoteData<UserError, User> = notAsked();
const userLoading: RemoteData<UserError, User> = loading();
const userFailure: RemoteData<UserError, User> = failure('NetworkError');
const userSuccess: RemoteData<UserError, User> = success({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
});

// Example: Using fold for pattern matching
const displayUser = (rd: RemoteData<UserError, User>): string =>
  fold(
    () => 'Not asked yet',
    () => 'Loading user...',
    (error) => `Error loading user: ${error}`,
    (user) => `User: ${user.name} (${user.email})`,
  )(rd);

console.log(displayUser(userNotAsked)); // 'Not asked yet'
console.log(displayUser(userLoading)); // 'Loading user...'
console.log(displayUser(userFailure)); // 'Error loading user: NetworkError'
console.log(displayUser(userSuccess)); // 'User: John Doe (john@example.com)'

// Example: Using map to transform data
const userNameOnly = map((user: User) => user.name)(userSuccess);
console.log(userNameOnly); // { type: 'Success', data: 'John Doe' }

// Example: Using chain for dependent operations
const fetchUserPosts = (userId: number): RemoteData<UserError, string[]> =>
  success(['Post 1', 'Post 2', 'Post 3']);

const userWithPosts = chain(
  (user: User) => map((posts: string[]) => `${user.name} has ${posts.length} posts`)(fetchUserPosts(user.id)),
)(userSuccess);

console.log(userWithPosts); // { type: 'Success', data: 'John Doe has 3 posts' }
