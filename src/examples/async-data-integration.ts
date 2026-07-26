import { createAsyncDataReducer, AsyncDataAction } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunks';
import {
  selectAsyncData,
  selectAsyncDataIsLoading,
  selectAsyncDataError,
} from '../redux/async-data-selectors';

// Example: Posts data type
interface Post {
  id: number;
  title: string;
  body: string;
}

interface ApiError {
  code: string;
  message: string;
}

// Create reducer
const postsReducer = createAsyncDataReducer<ApiError, Post[]>();

// Create thunk for fetching posts
const fetchPostsThunk = createAsyncDataThunk<ApiError, Post[]>(
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
  (error) => ({
    code: 'FETCH_ERROR',
    message: error instanceof Error ? error.message : 'Unknown error',
  })
);

// Example state shape
interface AppState {
  posts: ReturnType<typeof postsReducer>;
}

// Example selectors usage
const exampleState: AppState = {
  posts: postsReducer(undefined, { type: 'FETCH_START' }),
};

const posts = selectAsyncData(exampleState.posts);
const isLoading = selectAsyncDataIsLoading(exampleState.posts);
const error = selectAsyncDataError(exampleState.posts);

console.log('Posts:', posts);
console.log('Is Loading:', isLoading);
console.log('Error:', error);
