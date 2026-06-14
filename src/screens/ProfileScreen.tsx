import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Shadows, Typography } from '../theme';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { getSeenWords } from '../services/vocabService';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LANGUAGE_CONFIG, SUPPORTED_LANGUAGES } from '../services/config';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
    const { state, dispatch } = useAppContext();
    const { user, signOut } = useAuth();
    const nav = useNavigation<Nav>();
    const langCfg = LANGUAGE_CONFIG[state.language];
    const completedRegions = state.regions.filter((r) => r.status === 'completed').length;
    const totalRegions = state.regions.length;
    const regionProgress = Math.round((completedRegions / totalRegions) * 100);
    const [learnedWords, setLearnedWords] = useState(0);

    useEffect(() => {
        getSeenWords().then(seen => setLearnedWords(seen.size));
    }, []);

    const handleSignOut = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', style: 'destructive', onPress: signOut },
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <MaterialIcons name="person" size={40} color={Colors.white} />
                        </View>
                    </View>
                    <Text style={styles.userName}>{user?.displayName || 'Learner'}</Text>
                    <Text style={styles.userSubtitle}>{user?.email || 'Tamil Speaker • Malayalam Explorer'}</Text>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <MaterialIcons name="local-fire-department" size={28} color={Colors.accent} />
                        <Text style={styles.statValue}>{state.streakDays}</Text>
                        <Text style={styles.statLabel}>DAY STREAK</Text>
                    </View>
                    <View style={styles.statCard}>
                        <MaterialIcons name="check-circle" size={28} color={Colors.success} />
                        <Text style={styles.statValue}>{completedRegions}</Text>
                        <Text style={styles.statLabel}>REGIONS</Text>
                    </View>
                    <View style={styles.statCard}>
                        <MaterialIcons name="translate" size={28} color={Colors.primary} />
                        <Text style={styles.statValue}>{learnedWords}</Text>
                        <Text style={styles.statLabel}>WORDS</Text>
                    </View>
                    <View style={styles.statCard}>
                        <MaterialIcons name="mic" size={28} color={Colors.accentWater} />
                        <Text style={styles.statValue}>{state.quizResults.length}</Text>
                        <Text style={styles.statLabel}>RECORDINGS</Text>
                    </View>
                </View>

                {/* Journey Progress */}
                <View style={styles.progressContainer}>
                    <Text style={styles.progressTitle}>Journey Progress</Text>
                    <View style={styles.progressRow}>
                        <Text style={styles.progressText}>{completedRegions} of {totalRegions} Regions</Text>
                        <Text style={styles.progressPercent}>{regionProgress}%</Text>
                    </View>
                    <View style={styles.progressTrack}>
                        <View style={[styles.progressFill, { width: `${regionProgress}%` }]} />
                    </View>
                </View>

                {/* Language Selector */}
                <Text style={styles.sectionTitle}>Learning Language</Text>
                <View style={styles.langRow}>
                    {SUPPORTED_LANGUAGES.map((lng) => {
                        const cfg = LANGUAGE_CONFIG[lng];
                        const active = state.language === lng;
                        return (
                            <TouchableOpacity
                                key={lng}
                                style={[styles.langCard, active && styles.langCardActive]}
                                onPress={() => dispatch({ type: 'SET_LANGUAGE', language: lng })}
                                activeOpacity={0.85}
                            >
                                <Text style={[styles.langNative, active && styles.langTextActive]}>{cfg.nativeName}</Text>
                                <Text style={[styles.langName, active && styles.langTextActive]}>{cfg.name}</Text>
                                <Text style={[styles.langRegion, active && styles.langTextActive]}>{cfg.region}</Text>
                                {active && (
                                    <View style={styles.langCheck}>
                                        <MaterialIcons name="check-circle" size={18} color={Colors.accent} />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>

                <TouchableOpacity
                    style={styles.actionCard}
                    onPress={() => nav.navigate('Conversation', { locationName: 'Munnar' })}
                >
                    <View style={[styles.actionIcon, { backgroundColor: Colors.surface + '15' }]}>
                        <MaterialIcons name="chat" size={24} color={Colors.surface} />
                    </View>
                    <View style={styles.actionContent}>
                        <Text style={styles.actionTitle}>Conversation Practice</Text>
                        <Text style={styles.actionDesc}>Practice with a virtual tea shop owner</Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={Colors.muted} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionCard}
                    onPress={() => nav.navigate('CookingMode', { recipeId: 'avial' })}
                >
                    <View style={[styles.actionIcon, { backgroundColor: Colors.primary + '15' }]}>
                        <MaterialIcons name="restaurant" size={24} color={Colors.primary} />
                    </View>
                    <View style={styles.actionContent}>
                        <Text style={styles.actionTitle}>Adukkala Mode</Text>
                        <Text style={styles.actionDesc}>Learn verbs through Kerala cooking</Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={Colors.muted} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionCard}
                    onPress={() => nav.navigate('DravidianBridge')}
                >
                    <View style={[styles.actionIcon, { backgroundColor: Colors.maduraiMaroon + '15' }]}>
                        <MaterialIcons name="compare-arrows" size={24} color={Colors.maduraiMaroon} />
                    </View>
                    <View style={styles.actionContent}>
                        <Text style={styles.actionTitle}>Dravidian Bridges</Text>
                        <Text style={styles.actionDesc}>Explore Tamil-Malayalam shared roots</Text>
                    </View>
                    <MaterialIcons name="chevron-right" size={24} color={Colors.muted} />
                </TouchableOpacity>

                {/* Recent Activity */}
                {state.quizResults.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>Recent Recordings</Text>
                        {state.quizResults.slice(-3).reverse().map((result, i) => (
                            <View key={i} style={styles.activityItem}>
                                <View style={styles.activityDot} />
                                <Text style={styles.activityText}>
                                    Waveform recording — {result.matchPercentage}% match
                                </Text>
                            </View>
                        ))}
                    </>
                )}

                {/* Sign Out */}
                <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
                    <MaterialIcons name="logout" size={20} color={Colors.error} />
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    scrollContent: { paddingBottom: 100 },
    profileHeader: {
        alignItems: 'center', paddingVertical: 32, paddingHorizontal: 20,
        backgroundColor: Colors.surface, borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    avatarContainer: { marginBottom: 12 },
    avatar: {
        width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary,
        alignItems: 'center', justifyContent: 'center', borderWidth: 3,
        borderColor: Colors.accent,
    },
    userName: { ...Typography.h2, color: Colors.white, marginBottom: 4 },
    userSubtitle: { ...Typography.label, color: Colors.white + '99' },
    statsGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 12,
        paddingHorizontal: 20, marginTop: -20,
    },
    statCard: {
        flex: 1, minWidth: '40%', backgroundColor: Colors.white, borderWidth: 2,
        borderColor: Colors.text, borderRadius: 12, padding: 16, alignItems: 'center',
        ...Shadows.hardSm,
    },
    statValue: { ...Typography.h2, color: Colors.text, marginTop: 4 },
    statLabel: { ...Typography.labelSmall, color: Colors.muted, marginTop: 2 },
    sectionTitle: { ...Typography.h3, color: Colors.text, paddingHorizontal: 20, marginTop: 24, marginBottom: 12 },
    langRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 20 },
    langCard: {
        flex: 1, backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 16, alignItems: 'center', ...Shadows.hardSm,
    },
    langCardActive: { backgroundColor: Colors.surface, borderColor: Colors.surface },
    langNative: { fontSize: 22, fontWeight: '700', color: Colors.text },
    langName: { ...Typography.body, color: Colors.text, fontWeight: '700', marginTop: 4 },
    langRegion: { ...Typography.labelSmall, color: Colors.muted, marginTop: 2 },
    langTextActive: { color: Colors.white },
    langCheck: { position: 'absolute', top: 8, right: 8 },
    progressContainer: { paddingHorizontal: 20, marginTop: 24 },
    progressTitle: { ...Typography.h3, color: Colors.text, marginBottom: 8 },
    progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    progressText: { ...Typography.labelSmall, color: Colors.muted },
    progressPercent: { ...Typography.label, color: Colors.primary },
    progressTrack: { height: 12, backgroundColor: Colors.muted + '44', borderRadius: 6, overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 6 },
    actionCard: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.white, marginHorizontal: 20, marginBottom: 12,
        borderWidth: 2, borderColor: Colors.text, borderRadius: 12, padding: 16,
        ...Shadows.hardSm,
    },
    actionIcon: {
        width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    },
    actionContent: { flex: 1 },
    actionTitle: { ...Typography.body, color: Colors.text, fontWeight: '700' },
    actionDesc: { ...Typography.bodySmall, color: Colors.muted, marginTop: 2 },
    activityItem: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        paddingHorizontal: 20, paddingVertical: 8,
    },
    activityDot: {
        width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent,
    },
    activityText: { ...Typography.bodySmall, color: Colors.muted },
    signOutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        marginHorizontal: 20, marginTop: 32, marginBottom: 20, paddingVertical: 14,
        borderWidth: 2, borderColor: Colors.error + '44', borderRadius: 12,
        backgroundColor: Colors.error + '08',
    },
    signOutText: { ...Typography.body, color: Colors.error, fontWeight: '700' },
});
