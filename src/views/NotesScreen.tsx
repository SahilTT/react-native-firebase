import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
    TextInput,
    Alert,
    Modal,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/store';
import {
    fetchNotesData,
    addNoteData,
    updateNoteData,
    deleteNoteData,
} from '../viewmodels/notesSlice';
import { Note } from '../models/NoteModels';

const NotesScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const { notes, loading, error } = useAppSelector(state => state.notes);
    const { user } = useAppSelector(state => state.auth);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (user?.uid) {
            dispatch(fetchNotesData(user.uid));
        }
    }, [dispatch, user]);

    const handleAddNote = () => {
        setEditingNote(null);
        setTitle('');
        setContent('');
        setModalVisible(true);
    };

    const handleEditNote = (note: Note) => {
        setEditingNote(note);
        setTitle(note.title);
        setContent(note.content);
        setModalVisible(true);
    };

    const handleSaveNote = async () => {
        if (!title.trim() || !content.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            if (editingNote) {
                await dispatch(
                    updateNoteData({ id: editingNote.id, title, content }),
                ).unwrap();
            } else {
                if (user?.uid) {
                    await dispatch(addNoteData({ title, content, userId: user.uid })).unwrap();
                }
            }
            setModalVisible(false);
            setTitle('');
            setContent('');
            setEditingNote(null);
        } catch (err: any) {
            Alert.alert('Error', err);
        }
    };

    const handleDeleteNote = (note: Note) => {
        Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await dispatch(deleteNoteData(note.id)).unwrap();
                    } catch (err: any) {
                        Alert.alert('Error', err);
                    }
                },
            },
        ]);
    };

    const renderNoteItem = ({ item }: { item: Note }) => (
        <View style={styles.noteCard}>
            <View style={styles.noteHeader}>
                <Text style={styles.noteTitle}>{item.title}</Text>
                <View style={styles.noteActions}>
                    <TouchableOpacity
                        onPress={() => handleEditNote(item)}
                        style={styles.actionButton}>
                        <Text style={styles.editButton}>✏️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => handleDeleteNote(item)}
                        style={styles.actionButton}>
                        <Text style={styles.deleteButton}>🗑️</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={styles.noteContent}>{item.content}</Text>
            <Text style={styles.noteDate}>
                {item.updatedAt.toLocaleDateString()}
            </Text>
        </View>
    );

    if (loading && notes.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Loading notes...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.container}>
                {error && (
                    <View style={styles.errorBanner}>
                        <Text style={styles.errorText}>❌ {error}</Text>
                    </View>
                )}

                <FlatList
                    data={notes}
                    renderItem={renderNoteItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No notes yet</Text>
                            <Text style={styles.emptySubtext}>
                                Tap the + button to create your first note
                            </Text>
                        </View>
                    }
                />

                <TouchableOpacity style={styles.fab} onPress={handleAddNote}>
                    <Text style={styles.fabText}>+</Text>
                </TouchableOpacity>

                <Modal
                    visible={modalVisible}
                    animationType="slide"
                    transparent={false}
                    onRequestClose={() => setModalVisible(false)}>
                    <KeyboardAvoidingView
                        style={styles.modalContainer}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                        <SafeAreaView style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>
                                    {editingNote ? 'Edit Note' : 'New Note'}
                                </Text>
                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <Text style={styles.cancelButton}>Cancel</Text>
                                </TouchableOpacity>
                            </View>

                            <TextInput
                                style={styles.input}
                                placeholder="Title"
                                value={title}
                                onChangeText={setTitle}
                                placeholderTextColor="#999"
                            />

                            <TextInput
                                style={[styles.input, styles.contentInput]}
                                placeholder="Content"
                                value={content}
                                onChangeText={setContent}
                                multiline
                                numberOfLines={10}
                                textAlignVertical="top"
                                placeholderTextColor="#999"
                            />

                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleSaveNote}>
                                <Text style={styles.saveButtonText}>Save</Text>
                            </TouchableOpacity>
                        </SafeAreaView>
                    </KeyboardAvoidingView>
                </Modal>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    listContainer: {
        padding: 16,
        paddingBottom: 80,
    },
    noteCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    noteHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    noteTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    noteActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 4,
    },
    editButton: {
        fontSize: 18,
    },
    deleteButton: {
        fontSize: 18,
    },
    noteContent: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    noteDate: {
        fontSize: 12,
        color: '#999',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    errorBanner: {
        backgroundColor: '#ffe5e5',
        padding: 12,
    },
    errorText: {
        fontSize: 14,
        color: '#ff3b30',
        textAlign: 'center',
    },
    emptyContainer: {
        paddingVertical: 60,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#999',
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    fabText: {
        fontSize: 32,
        color: '#fff',
        fontWeight: '300',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    modalContent: {
        flex: 1,
        padding: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    cancelButton: {
        fontSize: 16,
        color: '#007AFF',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ddd',
        color: '#333',
    },
    contentInput: {
        height: 200,
        flex: 1,
    },
    saveButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default NotesScreen;
