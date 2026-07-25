import { createAsyncDataThunk } from '../redux/async-data-thunk';

export interface Comment {
  id: number;
  text: string;
  author: string;
}

export interface NetworkError {
  type: 'NETWORK_ERROR' | 'TIMEOUT' | 'UNKNOWN';
  message: string;
}

// Mock API call
const fetchComments = async (): Promise<Comment[]> => {
  const response = await fetch('/api/comments');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
};

// Create thunk with error handling
export const fetchCommentsThunk = createAsyncDataThunk<NetworkError, Comment[]>(
  fetchComments,
  {
    onError: (error) => {
      if (error instanceof TypeError) {
        return {
          type: 'NETWORK_ERROR',
          message: 'Failed to connect to server',
        };
      }
      return {
        type: 'UNKNOWN',
        message: String(error),
      };
    },
  }
);

// Usage in Redux thunk middleware:
// dispatch(fetchCommentsThunk);
