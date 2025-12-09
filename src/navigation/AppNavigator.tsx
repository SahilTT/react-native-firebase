import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/store';
import { setUser } from '../viewmodels/authSlice';
import authService from '../services/authService';

// Screens
import LoginScreen from '../views/LoginScreen';
import RegisterScreen from '../views/RegisterScreen';
import HomeScreen from '../views/HomeScreen';
import UsersScreen from '../views/UsersScreen';
import NotesScreen from '../views/NotesScreen';

// Navigation types
export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type MainStackParamList = {
    Home: undefined;
    Users: undefined;
    Notes: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainStack = createNativeStackNavigator<MainStackParamList>();

const AuthNavigator = () => {
    return (
        <AuthStack.Navigator
            screenOptions={{
                headerShown: false,
            }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Register" component={RegisterScreen} />
        </AuthStack.Navigator>
    );
};

const MainNavigator = () => {
    return (
        <MainStack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#007AFF',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}>
            <MainStack.Screen
                name="Home"
                component={HomeScreen}
                options={{ title: 'Home' }}
            />
            <MainStack.Screen
                name="Users"
                component={UsersScreen}
                options={{ title: 'Users from API' }}
            />
            <MainStack.Screen
                name="Notes"
                component={NotesScreen}
                options={{ title: 'My Notes' }}
            />
        </MainStack.Navigator>
    );
};

const AppNavigator = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated } = useAppSelector((state: any) => state.auth);

    useEffect(() => {
        // Listen to auth state changes
        const unsubscribe = authService.onAuthStateChanged(user => {
            dispatch(setUser(user));
        });

        return unsubscribe;
    }, [dispatch]);

    return (
        <NavigationContainer>
            {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
        </NavigationContainer>
    );
};

export default AppNavigator;
