import { createAsyncDataReducer, AsyncDataActionType, initialAsyncDataState } from '../redux/async-data-reducer';
import { successAsyncData, failureAsyncData, requestAsyncData } from '../redux/async-data-actions';
import { selectData, selectIsLoading, selectError } from '../redux/async-data-selectors';

// Example: Integration with Redux
interface Post {
  id: number;
  title: string;
  content: string;
}

interface ApiError {
  status: number;
  message: string;
}

// Create reducer for posts
const postsReducer = createAsyncDataReducer<Post[], ApiError>();

// Example: Initial state
const initialState = initialAsyncDataState<Post[], ApiError>();

// Example: Dispatching actions
const state1 = postsReducer(initialState, requestAsyncData());
console.log('After request:', state1.data.type); // 'Loading'

const mockPosts: Post[] = [
  { id: 1, title: 'Post 1', content: 'Content 1' },
  { id: 2, title: 'Post 2', content: 'Content 2' },
];

const state2 = postsReducer(state1, successAsyncData(mockPosts));
console.log('After success:', state2.data.type); // 'Success'
console.log('Data:', selectData(state2)); // Posts array

const mockError: ApiError = { status: 500, message: 'Server error' };
const state3 = postsReducer(state2, failureAsyncData(mockError));
console.log('After failure:', state3.data.type); // 'Failure'
console.log('Error:', selectError(state3)); // Error object

// Example: Using selectors
console.log('Is loading:', selectIsLoading(state3)); // false
