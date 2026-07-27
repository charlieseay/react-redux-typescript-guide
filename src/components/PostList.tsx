import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import { createAsyncDataActions } from '../redux/async-data-reducer';
import { createAsyncDataThunk } from '../redux/async-data-thunk';
import { fold } from '../redux/async-data-adt';

interface Post {
  id: number;
  title: string;
  content: string;
}

interface ApiError {
  message: string;
  code: number;
}

const postActions = createAsyncDataActions<ApiError, Post[]>();

const fetchPosts = createAsyncDataThunk<ApiError, Post[]>(
  async () => {
    const response = await fetch('/api/posts');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
  (error) => ({
    message: error instanceof Error ? error.message : 'Unknown error',
    code: 500,
  })
);

export const PostList: React.FC = () => {
  const dispatch = useDispatch();
  const remoteData = useSelector((state: AppState) => state.posts.data);

  useEffect(() => {
    dispatch(fetchPosts);
  }, [dispatch]);

  return (
    <div className="post-list">
      {fold<ApiError, Post[], React.ReactNode>(
        () => <div>Click to load posts</div>,
        () => <div>Loading posts...</div>,
        (error) => <div className="error">Error: {error.message}</div>,
        (posts) => (
          <ul>
            {posts.map((post) => (
              <li key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
              </li>
            ))}
          </ul>
        )
      )(remoteData)}
    </div>
  );
};
