import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Shadows, Typography } from '../theme';
import { useAuth } from '../context/AuthContext';

// Screens
import AuthScreen from '../screens/AuthScreen';
import JourneyMapScreen from '../screens/JourneyMapScreen';
import DravidianBridgeScreen from '../screens/DravidianBridgeScreen';
import WaveformStudioScreen from '../screens/WaveformStudioScreen';
import ProfileScreen from '../screens/ProfileScreen';
import VocabImmersionScreen from '../screens/VocabImmersionScreen';
import ConversationScreen from '../screens/ConversationScreen';
import CookingModeScreen from '../screens/CookingModeScreen';

// Types
export type RootStackParamList = {
    MainTabs: undefined;
    VocabImmersion: { wordId?: string; moduleId?: string };
    WaveformStudio: { wordId?: string };
    Conversation: { locationName?: string };
    CookingMode: { recipeId?: string };
    DravidianBridge: undefined;
};

export type TabParamList = {
    Journey: undefined;
    Learn: undefined;
    Studio: undefined;
    Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const AuthStack = createNativeStackNavigator();

function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: Colors.white,
                    borderTopWidth: 2,
                    borderTopColor: Colors.text,
                    height: 72,
                    paddingTop: 8,
                    paddingBottom: 12,
                    ...Shadows.hard,
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.muted,
                tabBarLabelStyle: { fontWeight: '700', fontSize: 10 },
            }}
        >
            <Tab.Screen
                name="Journey"
                component={JourneyMapScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="map" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Learn"
                component={DravidianBridgeScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="school" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Studio"
                component={WaveformStudioScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="mic" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="person" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {user ? (
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="MainTabs" component={TabNavigator} />
                    <Stack.Screen name="VocabImmersion" component={VocabImmersionScreen} />
                    <Stack.Screen name="WaveformStudio" component={WaveformStudioScreen} />
                    <Stack.Screen name="Conversation" component={ConversationScreen} />
                    <Stack.Screen name="CookingMode" component={CookingModeScreen} />
                    <Stack.Screen name="DravidianBridge" component={DravidianBridgeScreen} />
                </Stack.Navigator>
            ) : (
                <AuthStack.Navigator screenOptions={{ headerShown: false }}>
                    <AuthStack.Screen name="Auth" component={AuthScreen} />
                </AuthStack.Navigator>
            )}
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.background,
    },
});
