import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
    SafeAreaView,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchUsersData } from '../viewmodels/usersSlice';
import { ApiUser } from '../models/UserModels';

const UsersScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const { users, loading, error } = useAppSelector(state => state.users);

    useEffect(() => {
        dispatch(fetchUsersData());
    }, [dispatch]);

    const handleRefresh = () => {
        dispatch(fetchUsersData());
    };

    const renderUserItem = ({ item }: { item: ApiUser }) => (
        <View style={styles.userCard}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userEmail}>📧 {item.email}</Text>
            <Text style={styles.userPhone}>📱 {item.phone}</Text>
            <Text style={styles.userCompany}>🏢 {item.company.name}</Text>
            <Text style={styles.userAddress}>
                📍 {item.address.city}, {item.address.street}
            </Text>
        </View>
    );

    if (loading && users.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Loading users...</Text>
            </View>
        );
    }

    if (error && users.length === 0) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>❌ {error}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={users}
                renderItem={renderUserItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={handleRefresh}
                        tintColor="#007AFF"
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No users found</Text>
                    </View>
                }
            />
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
    },
    userCard: {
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
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    userEmail: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    userPhone: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    userCompany: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    userAddress: {
        fontSize: 14,
        color: '#666',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    errorText: {
        fontSize: 16,
        color: '#ff3b30',
        textAlign: 'center',
    },
    emptyContainer: {
        paddingVertical: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
    },
});

export default UsersScreen;
