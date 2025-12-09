import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {UsersState} from '../models/UserModels';
import apiService from '../services/apiService';

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchUsersData = createAsyncThunk(
  'users/fetchUsers',
  async (_, {rejectWithValue}) => {
    try {
      const users = await apiService.fetchUsers();
      return users;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// Slice
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsersError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchUsersData.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUsersData.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload;
      state.error = null;
    });
    builder.addCase(fetchUsersData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const {clearUsersError} = usersSlice.actions;
export default usersSlice.reducer;
