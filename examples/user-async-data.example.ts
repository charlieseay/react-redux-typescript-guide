import { AsyncData } from '../src/redux/async-data-adt';
import { createAsyncDataReducer, createAsyncDataActions } from '../src/redux/async-data-reducer';
import { createAsyncDataSelectors } from '../src/redux/async-data-selectors';
import { createAsyncDataThunk } from '../src/redux/async-data-thunk';

// Example: User data async state
interface User {
  id: number;
  name: string;
  email: string;
}

interface UserError {
  code: string;
  message: string;
}

// Initialize async data state
const initialUserState: AsyncData<User, UserError> = { type: 'NotAsked' };

// Create reducer
const userReducer = createAsyncDataReducer<User, UserError>(initialUserState);

// Create actions
const userActions = createAsyncDataActions<User, UserError>();

// Create selectors
const userSelectors = createAsyncDataSelectors<User, UserError>(
  (state: any) => state.user
);

// Create thunk for fetching user
const fetchUser = (userId: number) =>
  createAsyncDataThunk<User, UserError>(
    async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    },
    (error) => ({
      code: 'FETCH_ERROR',
      message: error instanceof Error ? error.message : 'Unknown error',
    })
  )();

// Example usage in component
const exampleUsage = () => {
  // Dispatch thunk
  // dispatch(fetchUser(1));

  // Use selectors
  // const user = userSelectors.selectData(state);
  // const error = userSelectors.selectError(state);
  // const isLoading = userSelectors.selectIsLoading(state);

  // Render with AsyncDataComponent
  // <AsyncDataComponent
  //   data={state.user}
  //   onLoading={() => <Spinner />}
  //   onSuccess={(user) => <UserProfile user={user} />}
  //   onFailure={(error) => <ErrorAlert error={error.message} />}
  // />
};

export { userReducer, userActions, userSelectors, fetchUser };
