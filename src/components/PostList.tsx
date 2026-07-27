import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, Post } from '../redux/store';
import {
  selectPostsData,
  selectPostsLoading,
  selectPostsError,
} from '../redux/selectors';
import { createAsyncThunk } from '../redux/async-data-thunk';
import { fold } from '../redux/async-data-adt';

const fetchPostsThunk = createAsyncThunk<Post[]>(() =>
  fetch('/api/posts').then((res) => {
    if (!res.ok) throw new Error('Failed to fetch posts');
    return res.json();
  })
);

export const PostList: React.FC = () => {
  const dispatch = useDispatch();
  const remotePosts = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    dispatch(fetchPostsThunk);
  }, [dispatch]);

  return (
    <div className="post-list">
      <h2>Posts</h2>
      {fold(
        () => <p>No posts loaded</p>,
        () => <p>Loading posts...</p>,
        (err) => <p className="error">Error loading posts: {err.message}</p>,
        (data) => (
          <ul>
            {data.map((post) => (
              <li key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
              </li>
            ))}
          </ul>
        )
      )(remotePosts)}
    </div>
  );
};
