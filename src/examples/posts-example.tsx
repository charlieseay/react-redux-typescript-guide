import React from 'react';
import { AsyncData, notAsked, loading, success, failure, map } from '../redux/async-data-adt';
import { AsyncDataComponent } from '../components/AsyncDataComponent';

interface Post {
  id: number;
  title: string;
  content: string;
}

interface PostsState {
  posts: AsyncData<Post[], Error>;
}

const initialState: PostsState = {
  posts: notAsked(),
};

// Example reducer
const postsReducer = (
  state: PostsState = initialState,
  action: any
): PostsState => {
  switch (action.type) {
    case 'FETCH_POSTS_REQUEST':
      return { ...state, posts: loading() };
    case 'FETCH_POSTS_SUCCESS':
      return { ...state, posts: success(action.payload) };
    case 'FETCH_POSTS_FAILURE':
      return { ...state, posts: failure(action.payload) };
    default:
      return state;
  }
};

// Example component
interface PostsListProps {
  posts: AsyncData<Post[], Error>;
}

export const PostsList: React.FC<PostsListProps> = ({ posts }) => {
  return (
    <AsyncDataComponent
      asyncData={posts}
      onLoading={() => <div className="spinner">Loading posts...</div>}
      onSuccess={(postList) => (
        <ul>
          {postList.map((post) => (
            <li key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
            </li>
          ))}
        </ul>
      )}
      onFailure={(error) => (
        <div className="error">Failed to load posts: {error.message}</div>
      )}
    />
  );
};

// Example: Transforming async data
const postsCount = (posts: AsyncData<Post[], Error>): AsyncData<number, Error> =>
  map((postList) => postList.length)(posts);

// Example usage
const examplePosts: AsyncData<Post[], Error> = success([
  { id: 1, title: 'First Post', content: 'Content 1' },
  { id: 2, title: 'Second Post', content: 'Content 2' },
]);

const count = postsCount(examplePosts);
console.log('Posts count:', count);
