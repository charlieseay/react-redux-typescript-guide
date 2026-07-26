import { AsyncData } from '../src/redux/async-data-adt';
import { createAsyncDataReducer, AsyncDataReducerState } from '../src/redux/async-data-reducer';

// Example: User data type
export interface User {
  id: number;
  name: string;
  email: string;
}

export type UserError = 'NOT_FOUND' | 'NETWORK_ERROR' | 'UNAUTHORIZED';

// Example: State shape
export interface UserState {
  user: AsyncDataReducerState<User, UserError>;
}

// Example: Reducer
export const userReducer = createAsyncDataReducer<User, UserError>();

// Example: Usage in component
export const exampleUsage = () => {
  const userData: AsyncData<User, UserError> = AsyncData.success({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  });

  // Using fold for pattern matching
  const result = AsyncData.fold(
    () => 'Not asked yet',
    () => 'Loading user...',
    (user) => `User: ${user.name}`,
    (error) => `Error: ${error}`
  )(userData);

  console.log(result); // Output: User: John Doe

  // Using map for transformations
  const userNames = AsyncData.map((user) => user.name)(userData);
  console.log(userNames); // Output: { type: 'Success', data: 'John Doe' }

  // Using getOrElse for default values
  const name = AsyncData.getOrElse<User, UserError>({
    id: 0,
    name: 'Unknown',
    email: '',
  })(userData);
  console.log(name); // Output: { id: 1, name: 'John Doe', email: 'john@example.com' }
};
