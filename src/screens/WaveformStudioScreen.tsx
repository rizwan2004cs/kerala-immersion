import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Animated,
    Dimensions,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import { Colors, Shadows, Typography } from '../theme';
import { useAppContext } from '../context/AppContext';
import { transcribeAudio } from '../services/groqClient';
import { getVocabByLanguage } from '../data/vocabData';
import { LANGUAGE_CONFIG } from '../services/config';
import { scorePronunciation } from '../services/pronunciation';

const { width } = Dimensions.get('window');

type RecordingState = 'idle' | 'recording' | 'analyzing' | 'result';

export default function WaveformStudioScreen() {
    const nav = useNavigation();
    const route = useRoute<any>();
    const { state, dispatch } = useAppContext();
    const [recordingState, setRecordingState] = useState<RecordingState>('idle');
    const [matchPercent, setMatchPercent] = useState(0);
    const [recording, setRecording] = useState<Audio.Recording | null>(null);

    const langWords = getVocabByLanguage(state.language);
    const wordId = route.params?.wordId;
    const targetWord = langWords.find((w) => w.id === wordId) || langWords[0];
    const langCfg = LANGUAGE_CONFIG[state.language];

    // Animated wave bars for teacher
    const teacherBars = useRef(
        Array.from({ length: 8 }, () => new Animated.Value(0))
    ).current;

    // Animated wave bars for user
    const userBars = useRef(
        Array.from({ length: 8 }, () => new Animated.Value(0))
    ).current;

    // Ripple animations for record button
    const ripple1 = useRef(new Animated.Value(1)).current;
    const ripple1Opacity = useRef(new Animated.Value(0.4)).current;
    const ripple2 = useRef(new Animated.Value(1)).current;
    const ripple2Opacity = useRef(new Animated.Value(0.2)).current;

    useEffect(() => {
        // Teacher wave animation
        const teacherHeights = [0.3, 0.5, 0.65, 1, 0.55, 0.8, 0.4, 0.25];
        teacherBars.forEach((bar, i) => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(bar, {
                        toValue: teacherHeights[i],
                        duration: 1800 + (i % 2 === 0 ? 400 : 0),
                        useNativeDriver: false,
                    }),
                    Animated.timing(bar, {
                        toValue: teacherHeights[i] * 0.6,
                        duration: 1800 + (i % 2 === 0 ? 400 : 0),
                        useNativeDriver: false,
                    }),
                ])
            ).start();
        });
    }, []);

    useEffect(() => {
        if (recordingState === 'recording') {
            // User wave animation
            const userHeights = [0.2, 0.4, 0.6, 0.9, 0.7, 0.5, 0.35, 0.15];
            userBars.forEach((bar, i) => {
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(bar, {
                            toValue: userHeights[i],
                            duration: 400 + Math.random() * 300,
                            useNativeDriver: false,
                        }),
                        Animated.timing(bar, {
                            toValue: userHeights[i] * 0.3,
                            duration: 400 + Math.random() * 300,
                            useNativeDriver: false,
                        }),
                    ])
                ).start();
            });

            // Ripple animation
            Animated.loop(
                Animated.parallel([
                    Animated.sequence([
                        Animated.timing(ripple1, { toValue: 1.5, duration: 2000, useNativeDriver: true }),
                        Animated.timing(ripple1, { toValue: 1, duration: 0, useNativeDriver: true }),
                    ]),
                    Animated.sequence([
                        Animated.timing(ripple1Opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
                        Animated.timing(ripple1Opacity, { toValue: 0.4, duration: 0, useNativeDriver: true }),
                    ]),
                ])
            ).start();
        } else {
            userBars.forEach((bar) => bar.setValue(0));
            ripple1.setValue(1);
            ripple1Opacity.setValue(0);
        }
    }, [recordingState]);

    const handleRecordPress = useCallback(async () => {
        if (recordingState === 'idle' || recordingState === 'result') {
            try {
                const perm = await Audio.requestPermissionsAsync();
                if (perm.status === 'granted') {
                    await Audio.setAudioModeAsync({
                        allowsRecordingIOS: true,
                        playsInSilentModeIOS: true,
                    });
                    const { recording: newRec } = await Audio.Recording.createAsync(
                        Audio.RecordingOptionsPresets.HIGH_QUALITY
                    );
                    setRecording(newRec);
                    setRecordingState('recording');
                } else {
                    Alert.alert('Permission needed', 'Please grant microphone access.');
                }
            } catch (err) {
                console.error('Failed to start recording', err);
            }
        } else if (recordingState === 'recording') {
            setRecordingState('analyzing');
            try {
                if (recording) {
                    await recording.stopAndUnloadAsync();
                    const uri = recording.getURI();
                    if (uri) {
                        const transcript = await transcribeAudio(uri, langCfg.whisperHint);
                        // Real scoring: compare what Whisper heard against the target
                        // using character-level similarity (handles partial matches).
                        const score = scorePronunciation(targetWord.script, transcript);

                        setMatchPercent(score);
                        dispatch({
                            type: 'ADD_QUIZ_RESULT',
                            result: { wordId: targetWord.id, matchPercentage: score, timestamp: Date.now() },
                        });
                    }
                }
            } catch (err) {
                console.error('Transcription failed', err);
                // Fallback score if API fails so they don't get softlocked
                setMatchPercent(60);
            } finally {
                setRecordingState('result');
                setRecording(null);
            }
        }
    }, [recordingState, recording, targetWord, dispatch]);

    return (
        <View style={styles.container}>
            {/* Top Half - Teacher Section (Dark) */}
            <View style={styles.teacherSection}>
                <View style={styles.dotsOverlay} />
                <SafeAreaView style={styles.teacherHeader}>
                    <TouchableOpacity onPress={() => nav.goBack()}>
                        <MaterialIcons name="arrow-back" size={28} color={Colors.background} />
                    </TouchableOpacity>
                    <Text style={styles.studioLabel}>KETTUVALLAM STUDIO</Text>
                    <TouchableOpacity>
                        <MaterialIcons name="settings" size={24} color={Colors.background} />
                    </TouchableOpacity>
                </SafeAreaView>

                {/* Teacher Avatar */}
                <View style={styles.avatarRow}>
                    <View style={styles.avatarBorder}>
                        <Image
                            source={{
                                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6HUfaWVxEcruddfr5Xr4u9eAz71KmIkk45hvIDB9NXvoNAChq211Zem1zGNOz1qtFE2r6PYbHrXujEDGMUh0EnW8Ar2dIoKWzj0jl52il3zxj7jvu21tL7xLXNcet40VqshEIiFn9RQwHqcC79Pc2cGTHFkdZsE3PkdJ0gbbgNx8EYNHu9blqJ0UVt5CURRnYSJZEN5AtbNrmriydYn2V3al06OT4X1wMA0WvIV9eUNY2rcWrJOFSlmNEWAjy58xiyhcDGfmTNvIF',
                            }}
                            style={styles.avatar}
                        />
                        <View style={styles.avatarBadge}>
                            <MaterialIcons name="graphic-eq" size={14} color={Colors.surface} />
                        </View>
                    </View>
                    <View style={styles.avatarInfo}>
                        <Text style={styles.avatarName}>{langCfg.name} Coach</Text>
                        <Text style={styles.avatarRole}>NATIVE SPEAKER</Text>
                    </View>
                </View>

                {/* Word Display */}
                <Text style={styles.wordMalayalam}>{targetWord.script}</Text>
                <Text style={styles.wordTranslit}>{targetWord.transliteration}</Text>
                <View style={styles.divider} />
                <Text style={styles.wordEnglish}>{targetWord.english.toUpperCase()}</Text>

                {/* Teacher Waveform */}
                <View style={styles.waveformRow}>
                    <TouchableOpacity style={styles.playBtn} onPress={() => Speech.speak(targetWord.script, { language: langCfg.ttsLocale, rate: 0.8 })}>
                        <MaterialIcons name="play-arrow" size={28} color={Colors.surface} />
                    </TouchableOpacity>
                    <View style={styles.waveformBars}>
                        {teacherBars.map((bar, i) => (
                            <Animated.View
                                key={i}
                                style={[
                                    styles.teacherBar,
                                    {
                                        height: bar.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [8, 96],
                                        }),
                                        opacity: 0.4 + i * 0.08,
                                    },
                                ]}
                            />
                        ))}
                    </View>
                </View>
            </View>

            {/* Bottom Half - User Section (Light) */}
            <View style={styles.userSection}>
                {/* Result Badge (Wood texture) */}
                {recordingState === 'result' && (
                    <View style={styles.resultBadge}>
                        <MaterialIcons name="verified" size={20} color={Colors.success} />
                        <View>
                            <Text style={styles.resultPercent}>{matchPercent}% Match</Text>
                            <Text style={styles.resultLabel}>
                                {matchPercent >= 85 ? 'EXCELLENT TONE' : matchPercent >= 60 ? 'GOOD ATTEMPT' : 'KEEP PRACTICING'}
                            </Text>
                        </View>
                    </View>
                )}

                {/* Analyzing overlay */}
                {recordingState === 'analyzing' && (
                    <View style={styles.analyzingOverlay}>
                        <Text style={styles.analyzingText}>Comparing phonemes...</Text>
                    </View>
                )}

                {/* User Waveform */}
                <View style={styles.userWaveformContainer}>
                    <View style={styles.userWaveformBars}>
                        {userBars.map((bar, i) => (
                            <Animated.View
                                key={i}
                                style={[
                                    styles.userBar,
                                    {
                                        height: bar.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [4, 96],
                                        }),
                                    },
                                ]}
                            />
                        ))}
                    </View>
                    <Text style={styles.speakHint}>
                        {recordingState === 'idle'
                            ? 'Speak clearly into the ripples...'
                            : recordingState === 'recording'
                                ? 'Listening...'
                                : recordingState === 'analyzing'
                                    ? 'Analyzing...'
                                    : 'Tap to try again'}
                    </Text>
                </View>

                {/* Controls Row */}
                <View style={styles.controlsRow}>
                    <TouchableOpacity
                        style={styles.secondaryBtn}
                        onPress={() => { setRecordingState('idle'); setMatchPercent(0); }}
                    >
                        <MaterialIcons name="replay" size={24} color={Colors.muted} />
                        <Text style={styles.secondaryBtnLabel}>RETRY</Text>
                    </TouchableOpacity>

                    {/* Record Button with ripple */}
                    <View style={styles.recordBtnContainer}>
                        {recordingState === 'recording' && (
                            <>
                                <Animated.View
                                    style={[
                                        styles.ripple,
                                        { transform: [{ scale: ripple1 }], opacity: ripple1Opacity },
                                    ]}
                                />
                            </>
                        )}
                        <TouchableOpacity
                            style={[
                                styles.recordBtn,
                                recordingState === 'recording' && styles.recordBtnActive,
                            ]}
                            onPress={handleRecordPress}
                            activeOpacity={0.85}
                        >
                            <MaterialIcons
                                name={recordingState === 'recording' ? 'stop' : 'mic'}
                                size={40}
                                color={Colors.background}
                            />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.secondaryBtn}
                        onPress={() => {
                            const idx = langWords.findIndex((w) => w.id === targetWord.id);
                            const next = langWords[(idx + 1) % langWords.length];
                            (nav as any).setParams({ wordId: next.id });
                            setRecordingState('idle');
                            setMatchPercent(0);
                        }}
                    >
                        <MaterialIcons name="arrow-forward" size={24} color={Colors.muted} />
                        <Text style={styles.secondaryBtnLabel}>NEXT</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.holdLabel}>HOLD TO RECORD</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    // Teacher (top dark section)
    teacherSection: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 48,
        borderBottomRightRadius: 48,
        paddingHorizontal: 24,
        paddingBottom: 24,
        overflow: 'hidden',
        ...Shadows.hard,
        zIndex: 10,
    },
    dotsOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
    },
    teacherHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    studioLabel: { ...Typography.labelSmall, color: Colors.background + '99' },
    avatarRow: { alignItems: 'center', gap: 8, marginBottom: 8 },
    avatarBorder: {
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 3,
        borderColor: Colors.accent,
        padding: 3,
        backgroundColor: Colors.surface,
    },
    avatar: { width: '100%', height: '100%', borderRadius: 30 },
    avatarBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: Colors.accent,
        borderRadius: 10,
        padding: 3,
    },
    avatarInfo: { alignItems: 'center' },
    avatarName: { ...Typography.body, color: Colors.background, fontWeight: '600', fontSize: 15 },
    avatarRole: { ...Typography.labelSmall, color: Colors.background + '99' },
    wordMalayalam: {
        fontFamily: 'System',
        fontSize: 56,
        fontWeight: '700',
        color: Colors.background,
        textAlign: 'center',
    },
    wordTranslit: {
        ...Typography.h2,
        color: Colors.accent,
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: 4,
    },
    divider: {
        width: 48,
        height: 1,
        backgroundColor: Colors.accent + '80',
        alignSelf: 'center',
        marginVertical: 6,
    },
    wordEnglish: { ...Typography.label, color: Colors.background + 'CC', textAlign: 'center' },
    waveformRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        height: 96,
    },
    playBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.accent,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    waveformBars: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        height: 96,
    },
    teacherBar: {
        width: 6,
        backgroundColor: Colors.accent,
        borderRadius: 3,
    },
    // User (bottom light section)
    userSection: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 24,
        paddingTop: 32,
        justifyContent: 'space-between',
        paddingBottom: 32,
    },
    resultBadge: {
        position: 'absolute',
        top: -20,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: Colors.woodDark,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.woodDark,
        ...Shadows.hard,
        zIndex: 30,
    },
    resultPercent: { ...Typography.h3, color: Colors.background, fontSize: 18 },
    resultLabel: { ...Typography.labelSmall, color: Colors.background + 'B3' },
    analyzingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.background + 'E6',
        zIndex: 20,
    },
    analyzingText: { ...Typography.body, color: Colors.muted, fontStyle: 'italic' },
    userWaveformContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    userWaveformBars: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 8,
        height: 96,
        marginBottom: 16,
    },
    userBar: {
        width: 8,
        backgroundColor: Colors.primary,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
    },
    speakHint: {
        ...Typography.bodySmall,
        color: Colors.muted,
        fontStyle: 'italic',
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        marginBottom: 12,
    },
    secondaryBtn: { alignItems: 'center', gap: 4 },
    secondaryBtnLabel: { ...Typography.labelSmall, color: Colors.muted },
    recordBtnContainer: { alignItems: 'center', justifyContent: 'center' },
    ripple: {
        position: 'absolute',
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 1,
        borderColor: Colors.primary + '55',
    },
    recordBtn: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: Colors.woodDark,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 6,
        borderColor: Colors.background,
        ...Shadows.hard,
    },
    recordBtnActive: {
        backgroundColor: Colors.primary,
    },
    holdLabel: { ...Typography.labelSmall, color: Colors.muted + '99', textAlign: 'center' },
});
