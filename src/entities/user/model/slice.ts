import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createUser, deleteUser, fetchUserById, fetchUsers, updateUser } from '../api';
import type { User } from '../types';

export interface UsersState {
  items: User[];
  byId: Record<string, User | undefined>;
  loadingList: boolean;
  loadingItem: boolean;
  error?: string;
  page: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

const initialState: UsersState = {
  items: [],
  byId: {},
  loadingList: false,
  loadingItem: false,
  page: 1,
  limit: 10,
  hasNextPage: false,
  hasPrevPage: false,
};

export const loadUsers = createAsyncThunk(
  'users/loadUsers',
  async (args: { page?: number; limit?: number } | undefined) => {
    const page = args?.page ?? 1;
    const limit = args?.limit ?? 10;
    const users = await fetchUsers({ page, limit });
    return { users, page, limit };
  }
);

export const loadUserById = createAsyncThunk('users/loadUserById', async (id: string) => {
  const user = await fetchUserById(id);
  return user;
});

export const createUserThunk = createAsyncThunk('users/create', async (payload: Omit<User, 'id'>) => {
  const user = await createUser(payload);
  return user;
});

export const updateUserThunk = createAsyncThunk(
  'users/update',
  async ({ id, payload }: { id: string; payload: Partial<Omit<User, 'id'>> }) => {
    const user = await updateUser(id, payload);
    return user;
  }
);

export const deleteUserThunk = createAsyncThunk('users/delete', async (id: string) => {
  await deleteUser(id);
  return id;
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.loadingList = true;
        state.error = undefined;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.loadingList = false;
        state.items = action.payload.users;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.hasNextPage = action.payload.users.length === action.payload.limit;
        state.hasPrevPage = action.payload.page > 1;
        for (const u of action.payload.users) state.byId[u.id] = u;
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.loadingList = false;
        state.error = action.error.message;
      })
      .addCase(loadUserById.pending, (state) => {
        state.loadingItem = true;
        state.error = undefined;
      })
      .addCase(loadUserById.fulfilled, (state, action: PayloadAction<User>) => {
        state.loadingItem = false;
        const user = action.payload;
        state.byId[user.id] = user;
        const idx = state.items.findIndex((u) => u.id === user.id);
        if (idx >= 0) state.items[idx] = user; else state.items.push(user);
      })
      .addCase(loadUserById.rejected, (state, action) => {
        state.loadingItem = false;
        state.error = action.error.message;
      })
      .addCase(createUserThunk.fulfilled, (state, action) => {
        const user = action.payload;
        state.items.unshift(user);
        state.byId[user.id] = user;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        const user = action.payload;
        state.byId[user.id] = user;
        const idx = state.items.findIndex((u) => u.id === user.id);
        if (idx >= 0) state.items[idx] = user;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action: PayloadAction<string>) => {
        const id = action.payload;
        delete state.byId[id];
        state.items = state.items.filter((u) => u.id !== id);
      });
  },
});

export const usersReducer = usersSlice.reducer;


