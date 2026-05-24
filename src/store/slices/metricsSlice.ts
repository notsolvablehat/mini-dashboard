import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchTodos, fetchPosts, type Todo, type Post } from '../../api/metricsApi';

interface MetricsState {
  todos: Todo[];
  posts: Post[];
  totalTasks: number;
  completed: number;
  pending: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: MetricsState = {
  todos: [],
  posts: [],
  totalTasks: 0,
  completed: 0,
  pending: 0,
  status: 'idle',
  error: null,
};

export const fetchMetrics = createAsyncThunk('metrics/fetchMetrics', async () => {
  const [todos, posts] = await Promise.all([fetchTodos(), fetchPosts()]);
  return { todos, posts };
});

const metricsSlice = createSlice({
  name: 'metrics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMetrics.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMetrics.fulfilled, (state, action) => {
        const { todos, posts } = action.payload;
        state.status = 'succeeded';
        state.todos = todos;
        state.posts = posts;
        state.totalTasks = todos.length;
        state.completed = todos.filter((t) => t.completed).length;
        state.pending = todos.filter((t) => !t.completed).length;
      })
      .addCase(fetchMetrics.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch metrics';
      });
  },
});

export default metricsSlice.reducer;
