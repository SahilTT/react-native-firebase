import {configureStore, createSlice} from '@reduxjs/toolkit';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import type {AuthState} from '../models/AuthModels';
import type {UsersState} from '../models/UserModels';
import type {NotesState} from '../models/NoteModels';

// Create typed fallback slices for when imports fail
const createAuthFallback = () => {
  return createSlice({
    name: 'auth',
    initialState: {
      user: null,
      loading: false,
      error: null,
      isAuthenticated: false,
    } as AuthState,
    reducers: {},
  }).reducer;
};

const createUsersFallback = () => {
  return createSlice({
    name: 'users',
    initialState: {
      users: [],
      loading: false,
      error: null,
    } as UsersState,
    reducers: {},
  }).reducer;
};

const createNotesFallback = () => {
  return createSlice({
    name: 'notes',
    initialState: {
      notes: [],
      loading: false,
      error: null,
    } as NotesState,
    reducers: {},
  }).reducer;
};

// Try to import reducers, use fallback if they fail
let authReducer;
let usersReducer;
let notesReducer;

try {
  authReducer = require('../viewmodels/authSlice').default;
} catch (error) {
  console.warn('Failed to load authSlice:', error);
  authReducer = createAuthFallback();
}

try {
  usersReducer = require('../viewmodels/usersSlice').default;
} catch (error) {
  console.warn('Failed to load usersSlice:', error);
  usersReducer = createUsersFallback();
}

try {
  notesReducer = require('../viewmodels/notesSlice').default;
} catch (error) {
  console.warn('Failed to load notesSlice:', error);
  notesReducer = createNotesFallback();
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    notes: notesReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for Date objects in notes
        ignoredActions: ['notes/fetchNotes/fulfilled', 'notes/addNote/fulfilled'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['payload.createdAt', 'payload.updatedAt'],
        // Ignore these paths in the state
        ignoredPaths: ['notes.notes'],
      },
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export typed hooks for usage in components
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
