export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface NotesState {
  notes: Note[];
  loading: boolean;
  error: string | null;
}
