import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Shadows, Typography } from '../theme';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LANGUAGE_CONFIG, SUPPORTED_LANGUAGES } from '../services/config';

const { width } = Dimensions.get('window');

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function JourneyMapScreen() {
    const { state, dispatch } = useAppContext();
    const nav = useNavigation<Nav>();
    const langCfg = LANGUAGE_CONFIG[state.language];
    const spinAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.timing(spinAnim, { toValue: 1, duration: 8000, useNativeDriver: true })
        ).start();
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.15, duration: 1500, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
            ])
        ).start();
    }, []);

    const spin = spinAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

    const activeRegion = state.regions.find((r) => r.status === 'active');

    return (
        <SafeAreaView style={styles.container}>
            {/* Sticky Header */}
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerLabel}>Learning • {langCfg.region}</Text>
                    <Text style={styles.headerTitle} numberOfLines={1}>{langCfg.nativeName}</Text>
                </View>
                <View style={styles.langSwitcher}>
                    {SUPPORTED_LANGUAGES.map((lng) => {
                        const cfg = LANGUAGE_CONFIG[lng];
                        const active = state.language === lng;
                        return (
                            <TouchableOpacity
                                key={lng}
                                style={[styles.langChip, active && styles.langChipActive]}
                                onPress={() => dispatch({ type: 'SET_LANGUAGE', language: lng })}
                                activeOpacity={0.85}
                            >
                                <Text style={[styles.langChipText, active && styles.langChipTextActive]}>
                                    {cfg.tag}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            {/* Scrollable Journey Map */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Topo grid background */}
                <View style={styles.topoBackground} />

                {state.regions.map((region, index) => {
                    const isCompleted = region.status === 'completed';
                    const isActive = region.status === 'active';
                    const isLocked = region.status === 'locked';

                    return (
                        <View key={region.id} style={styles.nodeContainer}>
                            {/* Connecting dashed line */}
                            {index > 0 && <View style={styles.connectorLine} />}

                            {/* Active spinning ring */}
                            {isActive && (
                                <Animated.View
                                    style={[
                                        styles.spinningRing,
                                        { transform: [{ rotate: spin }] },
                                    ]}
                                />
                            )}

                            {/* Active pulse glow */}
                            {isActive && (
                                <Animated.View
                                    style={[
                                        styles.pulseGlow,
                                        { transform: [{ scale: pulseAnim }] },
                                    ]}
                                />
                            )}

                            {/* Node circle */}
                            <TouchableOpacity
                                style={[
                                    styles.nodeCircle,
                                    isActive && styles.nodeCircleActive,
                                    isLocked && styles.nodeCircleLocked,
                                    isCompleted && styles.nodeCircleCompleted,
                                ]}
                                onPress={() => {
                                    if (!isLocked) {
                                        nav.navigate('VocabImmersion', { moduleId: region.id });
                                    }
                                }}
                                activeOpacity={isLocked ? 1 : 0.8}
                            >
                                <Image source={{ uri: region.image }} style={[styles.nodeImage, isLocked && styles.nodeImageLocked]} />
                                {isCompleted && (
                                    <View style={styles.completedOverlay}>
                                        <MaterialIcons name="check-circle" size={32} color={Colors.white} />
                                    </View>
                                )}
                                {isLocked && (
                                    <View style={styles.lockedOverlay}>
                                        <MaterialIcons name="lock" size={24} color={Colors.text} />
                                    </View>
                                )}
                            </TouchableOpacity>

                            {/* Current badge */}
                            {isActive && (
                                <View style={styles.currentBadge}>
                                    <Text style={styles.currentBadgeText}>CURRENT</Text>
                                </View>
                            )}

                            {/* Label */}
                            <View style={[styles.nodeLabel, isActive && styles.nodeLabelActive]}>
                                <Text style={[styles.nodeName, isLocked && { color: Colors.muted }]}>
                                    {region.name}
                                </Text>
                                <Text style={styles.nodeSubtitle}>{region.subtitle}</Text>
                            </View>

                            {/* Active Expanded Card */}
                            {isActive && (
                                <View style={styles.expandedCard}>
                                    <View style={styles.expandedCardAccent} />
                                    <Text style={styles.expandedTitle}>{region.name}</Text>
                                    <Text style={styles.expandedSubtitle}>{region.subtitle}</Text>

                                    <View style={styles.vocabPreview}>
                                        <View style={styles.vocabIcon}>
                                            <Text style={styles.vocabMalayalam}>{region.vocabWords[0]?.script || '✦'}</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.vocabLabel}>NEW VOCAB</Text>
                                            <Text style={styles.vocabWords}>
                                                {region.vocabWords.map((w) => `${w.transliteration} (${w.english})`).join(', ')}
                                            </Text>
                                        </View>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.resumeButton}
                                        onPress={() => nav.navigate('VocabImmersion', { moduleId: region.id })}
                                    >
                                        <Text style={styles.resumeButtonText}>Resume Journey</Text>
                                        <MaterialIcons name="arrow-forward" size={18} color={Colors.white} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    );
                })}

                {/* Hidden future node */}
                <View style={styles.hiddenNode}>
                    <View style={styles.hiddenCircle}>
                        <Text style={styles.hiddenText}>?</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Floating Stats Pill */}
            <View style={styles.statsPill}>
                <MaterialIcons name="local-fire-department" size={20} color={Colors.accent} />
                <View>
                    <Text style={styles.statsLabel}>STREAK</Text>
                    <Text style={styles.statsValue}>{state.streakDays} Days in Kerala</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: Colors.background + 'E6',
        borderBottomWidth: 2,
        borderBottomColor: Colors.text + '1A',
    },
    headerLabel: { ...Typography.labelSmall, color: Colors.muted },
    headerTitle: { ...Typography.h1, color: Colors.surface, fontSize: 28 },
    headerIcon: {
        width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: Colors.text,
        backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center',
        ...Shadows.hardSm,
    },
    langSwitcher: {
        flexDirection: 'row', borderWidth: 2, borderColor: Colors.text, borderRadius: 20,
        overflow: 'hidden', ...Shadows.hardSm,
    },
    langChip: {
        paddingHorizontal: 14, paddingVertical: 8, backgroundColor: Colors.white,
        alignItems: 'center', justifyContent: 'center', minWidth: 44,
    },
    langChipActive: { backgroundColor: Colors.primary },
    langChipText: { ...Typography.label, color: Colors.muted, fontSize: 13, fontWeight: '700' },
    langChipTextActive: { color: Colors.white },
    scrollContent: { paddingVertical: 32, alignItems: 'center', paddingBottom: 120 },
    topoBackground: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.08,
        backgroundColor: Colors.muted,
    },
    nodeContainer: { alignItems: 'center', marginBottom: 40, width: width * 0.85 },
    connectorLine: {
        width: 2, height: 40, borderStyle: 'dashed', borderWidth: 1,
        borderColor: Colors.text + '66', marginBottom: 8,
    },
    spinningRing: {
        position: 'absolute', top: 30, width: 130, height: 130, borderRadius: 65,
        borderWidth: 1, borderColor: Colors.accent, borderStyle: 'dashed',
    },
    pulseGlow: {
        position: 'absolute', top: 45, width: 100, height: 100, borderRadius: 50,
        backgroundColor: Colors.accent + '33',
    },
    nodeCircle: {
        width: 96, height: 96, borderRadius: 48, borderWidth: 2, borderColor: Colors.text,
        overflow: 'hidden', backgroundColor: Colors.white, ...Shadows.hard, zIndex: 10,
    },
    nodeCircleActive: { width: 112, height: 112, borderRadius: 56, borderWidth: 2 },
    nodeCircleLocked: { borderColor: Colors.muted, borderStyle: 'dashed', ...Shadows.soft },
    nodeCircleCompleted: {},
    nodeImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    nodeImageLocked: { opacity: 0.5 },
    completedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: Colors.surface + '33',
        alignItems: 'center', justifyContent: 'center',
    },
    lockedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: Colors.white + '55',
        alignItems: 'center', justifyContent: 'center',
    },
    currentBadge: {
        position: 'absolute', top: 38, right: width * 0.85 / 2 - 75,
        backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 4,
        borderRadius: 12, borderWidth: 1, borderColor: Colors.text, zIndex: 20,
    },
    currentBadgeText: { ...Typography.labelSmall, color: Colors.white, fontSize: 9 },
    nodeLabel: {
        marginTop: 12, alignItems: 'center', backgroundColor: Colors.white,
        borderWidth: 1, borderColor: Colors.text, paddingHorizontal: 12,
        paddingVertical: 6, borderRadius: 8, ...Shadows.hardSm,
    },
    nodeLabelActive: { backgroundColor: Colors.white },
    nodeName: { ...Typography.h3, color: Colors.surface, fontSize: 18 },
    nodeSubtitle: { ...Typography.labelSmall, color: Colors.muted, marginTop: 2 },
    expandedCard: {
        marginTop: 16, width: '100%', maxWidth: 320, backgroundColor: Colors.white,
        borderWidth: 2, borderColor: Colors.text, borderRadius: 12,
        padding: 20, ...Shadows.hard, overflow: 'hidden',
    },
    expandedCardAccent: {
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        backgroundColor: Colors.accent,
    },
    expandedTitle: { ...Typography.h3, color: Colors.text, marginBottom: 4 },
    expandedSubtitle: { ...Typography.bodySmall, color: Colors.muted, fontWeight: '500', marginBottom: 16 },
    vocabPreview: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 20 },
    vocabIcon: {
        width: 40, height: 40, borderRadius: 8, backgroundColor: Colors.background,
        alignItems: 'center', justifyContent: 'center', borderWidth: 1,
        borderColor: Colors.text + '1A',
    },
    vocabMalayalam: { fontFamily: 'System', fontSize: 18, fontWeight: '700', color: Colors.surface },
    vocabLabel: { ...Typography.labelSmall, color: Colors.muted },
    vocabWords: { ...Typography.bodySmall, color: Colors.text, fontWeight: '600', marginTop: 2 },
    resumeButton: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        backgroundColor: Colors.surface, paddingVertical: 14, paddingHorizontal: 16,
        borderRadius: 8, gap: 8, ...Shadows.hardSm,
    },
    resumeButtonText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
    hiddenNode: { alignItems: 'center', opacity: 0.4, marginTop: 24 },
    hiddenCircle: {
        width: 64, height: 64, borderRadius: 32, borderWidth: 1,
        borderColor: Colors.muted, borderStyle: 'dashed',
        alignItems: 'center', justifyContent: 'center',
    },
    hiddenText: { fontWeight: '700', color: Colors.muted, fontSize: 14 },
    dashedLine: {
        width: 1, height: 48, borderLeftWidth: 1,
        borderColor: Colors.muted, borderStyle: 'dashed', marginTop: 8,
    },
    statsPill: {
        position: 'absolute', bottom: 90, right: 16, flexDirection: 'row',
        alignItems: 'center', gap: 10, backgroundColor: Colors.surface,
        paddingHorizontal: 16, paddingVertical: 12, borderRadius: 24,
        borderWidth: 2, borderColor: Colors.text, ...Shadows.hard,
    },
    statsLabel: { ...Typography.labelSmall, color: Colors.white + 'B3' },
    statsValue: { color: Colors.white, fontWeight: '700', fontSize: 13 },
});
