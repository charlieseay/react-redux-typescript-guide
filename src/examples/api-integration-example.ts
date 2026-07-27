import { AsyncData, asyncData } from '../redux/async-data-adt';
import { createAsyncDataThunk, createAsyncDataActions } from '../redux/async-data-middleware';
import { createAsyncDataReducer } from '../redux/async-data-reducer';

interface Post {
  id: number;
  title: string;
  body: string;
}

// Mock API call
const fetchPosts = async (): Promise<Post[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Create actions
const postActions = createAsyncDataActions<Post[]>();

// Create reducer
const postsReducer = createAsyncDataReducer<Post[]>(asyncData.notAsked());

// Create thunk action
const fetchPostsThunk = createAsyncDataThunk(
  fetchPosts,
  (posts) => postActions.success(posts),
  (error) => postActions.failure(error)
);

// Example dispatch
const exampleDispatch = async () => {
  let state: AsyncData<Post[], string> = asyncData.notAsked();

  // Dispatch request
  state = postsReducer(state, postActions.request());
  console.log('State after request:', state);

  try {
    // Simulate middleware handling
    const posts = await fetchPosts();
    state = postsReducer(state, postActions.success(posts));
    console.log('State after success:', state);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    state = postsReducer(state, postActions.failure(errorMessage));
    console.log('State after failure:', state);
  }
};

export { fetchPostsThunk, postsReducer, postActions, exampleDispatch };
