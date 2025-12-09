import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {NotesState} from '../models/NoteModels';
import firestoreService from '../services/firestoreService';

const initialState: NotesState = {
  notes: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchNotesData = createAsyncThunk(
  'notes/fetchNotes',
  async (userId: string, {rejectWithValue}) => {
    try {
      const notes = await firestoreService.fetchNotes(userId);
      return notes;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const addNoteData = createAsyncThunk(
  'notes/addNote',
  async (
    {title, content, userId}: {title: string; content: string; userId: string},
    {rejectWithValue},
  ) => {
    try {
      const note = await firestoreService.addNote(title, content, userId);
      return note;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const updateNoteData = createAsyncThunk(
  'notes/updateNote',
  async (
    {id, title, content}: {id: string; title: string; content: string},
    {rejectWithValue},
  ) => {
    try {
      await firestoreService.updateNote(id, title, content);
      return {id, title, content};
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const deleteNoteData = createAsyncThunk(
  'notes/deleteNote',
  async (id: string, {rejectWithValue}) => {
    try {
      await firestoreService.deleteNote(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// Slice
const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    clearNotesError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    // Fetch notes
    builder.addCase(fetchNotesData.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchNotesData.fulfilled, (state, action) => {
      state.loading = false;
      state.notes = action.payload;
      state.error = null;
    });
    builder.addCase(fetchNotesData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add note
    builder.addCase(addNoteData.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addNoteData.fulfilled, (state, action) => {
      state.loading = false;
      state.notes.unshift(action.payload);
      state.error = null;
    });
    builder.addCase(addNoteData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update note
    builder.addCase(updateNoteData.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateNoteData.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.notes.findIndex(
        note => note.id === action.payload.id,
      );
      if (index !== -1) {
        state.notes[index] = {
          ...state.notes[index],
          title: action.payload.title,
          content: action.payload.content,
          updatedAt: new Date(),
        };
      }
      state.error = null;
    });
    builder.addCase(updateNoteData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Delete note
    builder.addCase(deleteNoteData.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(deleteNoteData.fulfilled, (state, action) => {
      state.loading = false;
      state.notes = state.notes.filter(note => note.id !== action.payload);
      state.error = null;
    });
    builder.addCase(deleteNoteData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const {clearNotesError} = notesSlice.actions;
export default notesSlice.reducer;
