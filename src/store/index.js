import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  return data;
});

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    addUserTop(state, action) {
      state.list.unshift(action.payload);
    },
    updateUser(state, action) {
      const idx = state.list.findIndex(u => u.id === action.payload.id);
      if (idx >= 0) state.list[idx] = action.payload;
    },
    deleteUser(state, action) {
      state.list = state.list.filter(u => u.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message; });
  }
});

export const { addUserTop, updateUser, deleteUser } = usersSlice.actions;

export const store = configureStore({
  reducer: {
    users: usersSlice.reducer,
  }
});
