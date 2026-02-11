import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

// Screens
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CreateTicketScreen from '../screens/CreateTicketScreen';
import MyTicketsScreen from '../screens/MyTicketsScreen';
import TicketDetailsScreen from '../screens/TicketDetailsScreen';
import { View, ActivityIndicator } from 'react-native';

const AuthStack = createNativeStackNavigator();
const AppStack = createNativeStackNavigator();

function AuthNavigator() {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="Signup" component={SignupScreen} />
        </AuthStack.Navigator>
    );
}

function AppNavigatorStack() {
    return (
        <AppStack.Navigator screenOptions={{ headerShown: false }}>
            <AppStack.Screen name="Dashboard" component={DashboardScreen} />
            <AppStack.Screen name="CreateTicket" component={CreateTicketScreen} />
            <AppStack.Screen name="MyTickets" component={MyTicketsScreen} />
            <AppStack.Screen name="TicketDetails" component={TicketDetailsScreen} />
        </AppStack.Navigator>
    );
}

export default function AppNavigator() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {user ? <AppNavigatorStack /> : <AuthNavigator />}
        </NavigationContainer>
    );
}
