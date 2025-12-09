import firestore from '@react-native-firebase/firestore';
import {Note} from '../models/NoteModels';

class FirestoreService {
  private notesCollection = firestore().collection('notes');

  /**
   * Fetch all notes for a specific user
   */
  async fetchNotes(userId: string): Promise<Note[]> {
    try {
      const snapshot = await this.notesCollection
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .get();

      const notes: Note[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<Note, 'id'>),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      }));

      return notes;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch notes');
    }
  }

  /**
   * Add a new note
   */
  async addNote(
    title: string,
    content: string,
    userId: string,
  ): Promise<Note> {
    try {
      const now = new Date();
      const noteData = {
        title,
        content,
        userId,
        createdAt: firestore.Timestamp.fromDate(now),
        updatedAt: firestore.Timestamp.fromDate(now),
      };

      const docRef = await this.notesCollection.add(noteData);
      
      return {
        id: docRef.id,
        title,
        content,
        userId,
        createdAt: now,
        updatedAt: now,
      };
    } catch (error: any) {
      throw new Error(error.message || 'Failed to add note');
    }
  }

  /**
   * Update an existing note
   */
  async updateNote(
    id: string,
    title: string,
    content: string,
  ): Promise<void> {
    try {
      await this.notesCollection.doc(id).update({
        title,
        content,
        updatedAt: firestore.Timestamp.fromDate(new Date()),
      });
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update note');
    }
  }

  /**
   * Delete a note
   */
  async deleteNote(id: string): Promise<void> {
    try {
      await this.notesCollection.doc(id).delete();
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete note');
    }
  }

  /**
   * Subscribe to real-time updates for notes
   */
  subscribeToNotes(
    userId: string,
    callback: (notes: Note[]) => void,
  ): () => void {
    const unsubscribe = this.notesCollection
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        snapshot => {
          const notes: Note[] = snapshot.docs.map(doc => ({
            id: doc.id,
            ...(doc.data() as Omit<Note, 'id'>),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
            updatedAt: doc.data().updatedAt?.toDate() || new Date(),
          }));
          callback(notes);
        },
        error => {
          console.error('Error listening to notes:', error);
        },
      );

    return unsubscribe;
  }
}

export default new FirestoreService();
