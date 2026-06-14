import React, { useState, useRef, useEffect } from 'react';
import * as Speech from 'expo-speech';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
    Animated,
    PanResponder,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, Shadows, Typography } from '../theme';
import { useAppContext } from '../context/AppContext';
import { generateVocabForModule, GeneratedVocab, getWordExplanation } from '../services';
import { LessonModule } from '../data/vocabData';
import { LANGUAGE_CONFIG } from '../services/config';

const { width, height } = Dimensions.get('window');

export default function VocabImmersionScreen() {
    const { state, dispatch } = useAppContext();
    const nav = useNavigation();
    const route = useRoute<any>();
    const moduleId = (route.params?.moduleId as LessonModule) || state.regions[0]?.id || 'script';
    const region = state.regions.find((r) => r.id === moduleId) || state.regions[0];
    const ttsLocale = LANGUAGE_CONFIG[state.language].ttsLocale;

    const [vocabWords, setVocabWords] = useState<GeneratedVocab[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [explanation, setExplanation] = useState('');
    const [showExplanation, setShowExplanation] = useState(false);
    const [loadingExplanation, setLoadingExplanation] = useState(false);

    const translateY = useRef(new Animated.Value(0)).current;
    const cardOpacity = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        loadVocab();
    }, [moduleId, state.language]);

    const loadVocab = async () => {
        setLoading(true);
        setCurrentWordIndex(0);
        try {
            const words = await generateVocabForModule(state.language, region.id, 8);
            setVocabWords(words);
        } catch {
            Alert.alert('Error', 'Failed to load vocabulary.');
            setVocabWords(
                region.vocabWords.map((w) => ({
                    id: w.id,
                    language: state.language,
                    module: region.id,
                    script: w.script,
                    transliteration: w.transliteration,
                    english: w.english,
                    tamil: w.tamil || '',
                    tamilTransliteration: '',
                    exampleSentence: '',
                    similarity: 80,
                    category: 'cognate' as const,
                }))
            );
        } finally {
            setLoading(false);
        }
    };

    const word = vocabWords[currentWordIndex];

    const panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: (_, gs) => Math.abs(gs.dy) > 10,
        onPanResponderMove: (_, gs) => {
            if (gs.dy < 0) translateY.setValue(gs.dy);
        },
        onPanResponderRelease: (_, gs) => {
            if (gs.dy < -100) {
                const targetId = word?.id;
                Animated.timing(translateY, { toValue: -height, duration: 300, useNativeDriver: true }).start(() => {
                    (nav as any).navigate('WaveformStudio', { wordId: targetId });
                });
            } else {
                Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
            }
        },
    });

    const playAudio = () => {
        if (word) {
            Speech.speak(word.script, { language: ttsLocale, rate: 0.9 });
        }
    };

    const goNext = () => {
        if (currentWordIndex === vocabWords.length - 1) {
            Alert.alert('Lesson Completed!', 'Great job! You have learned the words in this lesson.', [
                {
                    text: 'Continue',
                    onPress: () => {
                        dispatch({ type: 'COMPLETE_MODULE', moduleId: region.id });
                        nav.goBack();
                    }
                }
            ]);
            return;
        }

        setShowExplanation(false);
        setExplanation('');
        Animated.timing(cardOpacity, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
            setCurrentWordIndex((i) => (i + 1) % vocabWords.length);
            translateY.setValue(0);
            Animated.timing(cardOpacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
        });
    };

    const goPrev = () => {
        setShowExplanation(false);
        setExplanation('');
        setCurrentWordIndex((i) => (i - 1 + vocabWords.length) % vocabWords.length);
    };

    const handleExplain = async () => {
        if (showExplanation) {
            setShowExplanation(false);
            return;
        }
        setShowExplanation(true);
        setLoadingExplanation(true);
        try {
            const exp = await getWordExplanation(state.language, word.script, word.tamil);
            setExplanation(exp);
        } catch {
            setExplanation('Could not load explanation.');
        } finally {
            setLoadingExplanation(false);
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={Colors.accent} />
                <Text style={styles.loadingText}>AI is generating vocabulary for {region.name}...</Text>
            </View>
        );
    }

    if (!word) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.emptyText}>No words available for this region.</Text>
            </SafeAreaView>
        );
    }

    return (
        <View style={styles.container}>
            <Image source={{ uri: region.image }} style={styles.backgroundImage} blurRadius={3} />
            <View style={styles.backgroundOverlay} />

            <SafeAreaView style={styles.topBar}>
                <TouchableOpacity onPress={() => nav.goBack()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back" size={24} color={Colors.white} />
                </TouchableOpacity>
                <Text style={styles.topTitle}>{region.name}</Text>
                <View style={styles.counterRow}>
                    <Text style={styles.wordCounter}>{currentWordIndex + 1}/{vocabWords.length}</Text>
                    <TouchableOpacity onPress={loadVocab} style={{ marginLeft: 8 }}>
                        <MaterialIcons name="refresh" size={20} color={Colors.white + 'BB'} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <Animated.View
                style={[styles.cardOverlay, { transform: [{ translateY }], opacity: cardOpacity }]}
                {...panResponder.panHandlers}
            >
                <View style={styles.swipeIndicator} />
                <Text style={styles.swipeHint}>Swipe up for Waveform Studio</Text>

                <Text style={styles.malayalamWord}>{word.script}</Text>
                <Text style={styles.transliteration}>{word.transliteration}</Text>
                <Text style={styles.englishMeaning}>{word.english}</Text>

                {word.tamil && (
                    <View style={styles.tamilBridge}>
                        <Text style={styles.tamilLabel}>TAMIL</Text>
                        <Text style={styles.tamilWord}>{word.tamil}</Text>
                        {word.tamilTransliteration && (
                            <Text style={styles.tamilTranslit}>({word.tamilTransliteration})</Text>
                        )}
                    </View>
                )}

                {word.exampleSentence && (
                    <Text style={styles.exampleSentence}>📝 {word.exampleSentence}</Text>
                )}

                {/* AI Explanation Button */}
                <TouchableOpacity style={styles.explainBtn} onPress={handleExplain}>
                    <MaterialIcons name="auto-awesome" size={16} color={Colors.accent} />
                    <Text style={styles.explainBtnText}>
                        {showExplanation ? 'Hide AI Explanation' : 'AI Etymology'}
                    </Text>
                </TouchableOpacity>

                {showExplanation && (
                    <View style={styles.explanationBox}>
                        {loadingExplanation ? (
                            <ActivityIndicator size="small" color={Colors.primary} />
                        ) : (
                            <Text style={styles.explanationText}>{explanation}</Text>
                        )}
                    </View>
                )}

                <TouchableOpacity style={styles.audioFab} onPress={playAudio}>
                    <MaterialIcons name="volume-up" size={28} color={Colors.white} />
                </TouchableOpacity>

                <View style={styles.navRow}>
                    <TouchableOpacity style={styles.navBtn} onPress={goPrev}>
                        <MaterialIcons name="arrow-back" size={20} color={Colors.muted} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navBtnPrimary} onPress={goNext}>
                        <Text style={styles.navBtnPrimaryText}>Next Word</Text>
                        <MaterialIcons name="arrow-forward" size={18} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.text },
    emptyText: { ...Typography.body, color: Colors.muted, textAlign: 'center', marginTop: 100 },
    loadingText: { ...Typography.bodySmall, color: Colors.white + 'CC', fontStyle: 'italic', marginTop: 12 },
    backgroundImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', resizeMode: 'cover' },
    backgroundOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
    topBar: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 20, paddingTop: 8,
    },
    backBtn: { padding: 8 },
    topTitle: { ...Typography.h2, color: Colors.white, fontSize: 18 },
    counterRow: { flexDirection: 'row', alignItems: 'center' },
    wordCounter: { ...Typography.label, color: Colors.white + 'B3' },
    cardOverlay: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: 28, paddingTop: 12, paddingBottom: 40,
        minHeight: height * 0.52, ...Shadows.hard,
    },
    swipeIndicator: {
        width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.muted + '66',
        alignSelf: 'center', marginBottom: 4,
    },
    swipeHint: { ...Typography.labelSmall, color: Colors.muted, textAlign: 'center', marginBottom: 16 },
    malayalamWord: {
        fontFamily: 'System', fontSize: 24, fontWeight: '500', color: Colors.muted,
        textAlign: 'center', marginBottom: 4,
    },
    transliteration: {
        fontSize: 48, color: Colors.text, textAlign: 'center',
        fontWeight: '700', marginBottom: 8,
    },
    englishMeaning: { ...Typography.h2, color: Colors.text, textAlign: 'center', marginBottom: 12 },
    tamilBridge: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        backgroundColor: Colors.maduraiMaroon + '15', paddingHorizontal: 16, paddingVertical: 8,
        borderRadius: 8, alignSelf: 'center', marginBottom: 12,
        borderWidth: 1, borderColor: Colors.maduraiMaroon + '33',
    },
    tamilLabel: { ...Typography.labelSmall, color: Colors.maduraiMaroon },
    tamilWord: { fontFamily: 'System', fontSize: 20, fontWeight: '600', color: Colors.maduraiMaroon },
    tamilTranslit: { ...Typography.bodySmall, color: Colors.maduraiMaroon + 'BB', fontStyle: 'italic' },
    exampleSentence: {
        ...Typography.bodySmall, color: Colors.surface, textAlign: 'center',
        fontStyle: 'italic', marginBottom: 12, backgroundColor: Colors.surface + '0A',
        padding: 8, borderRadius: 8,
    },
    explainBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
        paddingVertical: 6, marginBottom: 8,
    },
    explainBtnText: { ...Typography.labelSmall, color: Colors.accent },
    explanationBox: {
        padding: 12, backgroundColor: Colors.accent + '12', borderRadius: 8,
        borderLeftWidth: 3, borderLeftColor: Colors.accent, marginBottom: 12,
    },
    explanationText: { ...Typography.bodySmall, color: Colors.text, lineHeight: 22 },
    audioFab: {
        position: 'absolute', top: -28, right: 28, width: 56, height: 56, borderRadius: 28,
        backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center',
        ...Shadows.hard, borderWidth: 2, borderColor: Colors.text,
    },
    navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    navBtn: {
        width: 44, height: 44, borderRadius: 22, borderWidth: 2,
        borderColor: Colors.muted, alignItems: 'center', justifyContent: 'center',
    },
    navBtnPrimary: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: Colors.surface, paddingVertical: 12, paddingHorizontal: 24,
        borderRadius: 8, ...Shadows.hardSm,
    },
    navBtnPrimaryText: { color: Colors.white, fontWeight: '700', fontSize: 14 },
});
