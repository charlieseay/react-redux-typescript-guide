import { createAsyncDataReducer, AsyncDataState, AsyncDataAction } from '../redux/async-data-reducer';
import { notAsked } from '../redux/async-data-adt';

export interface Post {
  id: number;
  title: string;
  content: string;
}

export interface PostError {
  status: number;
  message: string;
}

// Create a reducer for posts
const initialState: AsyncDataState<PostError, Post[]> = {
  data: notAsked(),
};

export const postsReducer = createAsyncDataReducer<PostError, Post[]>(notAsked());

// Example: Dispatching actions
const state1 = postsReducer(initialState, { type: 'FETCH_START' });
console.log(state1.data.type); // 'Loading'

const state2 = postsReducer(state1, {
  type: 'FETCH_SUCCESS',
  payload: [
    { id: 1, title: 'Post 1', content: 'Content 1' },
    { id: 2, title: 'Post 2', content: 'Content 2' },
  ],
});
console.log(state2.data.type); // 'Success'

const state3 = postsReducer(state2, {
  type: 'FETCH_FAILURE',
  payload: { status: 500, message: 'Server error' },
});
console.log(state3.data.type); // 'Failure'

const state4 = postsReducer(state3, { type: 'RESET' });
console.log(state4.data.type); // 'NotAsked'
