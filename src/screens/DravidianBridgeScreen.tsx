import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Shadows, Typography } from '../theme';
import { RootStackParamList } from '../navigation/AppNavigator';
import {
    generateSharedRoots,
    GeneratedVocab,
    getWordExplanation,
    generateBridgeQuiz,
    QuizQuestion,
} from '../services';
import { useAppContext } from '../context/AppContext';
import { LANGUAGE_CONFIG } from '../services/config';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function DravidianBridgeScreen() {
    const nav = useNavigation<Nav>();
    const { state } = useAppContext();
    const langCfg = LANGUAGE_CONFIG[state.language];
    const [activeTab, setActiveTab] = useState<'roots' | 'script' | 'quiz'>('roots');
    const [sharedRoots, setSharedRoots] = useState<GeneratedVocab[]>([]);
    const [loadingRoots, setLoadingRoots] = useState(false);
    const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
    const [loadingQuiz, setLoadingQuiz] = useState(false);
    const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [quizScore, setQuizScore] = useState(0);
    const [expandedWord, setExpandedWord] = useState<string | null>(null);
    const [wordExplanation, setWordExplanation] = useState<string>('');
    const [loadingExplanation, setLoadingExplanation] = useState(false);

    useEffect(() => {
        if (activeTab === 'roots') {
            loadSharedRoots();
        }
    }, [activeTab, state.language]);

    const loadSharedRoots = async () => {
        setLoadingRoots(true);
        try {
            const roots = await generateSharedRoots(state.language, 8);
            setSharedRoots(roots);
        } catch (e) {
            Alert.alert('Error', 'Failed to load vocabulary. Check your internet connection.');
        } finally {
            setLoadingRoots(false);
        }
    };

    const loadQuiz = async () => {
        setLoadingQuiz(true);
        setCurrentQuizIndex(0);
        setQuizScore(0);
        setSelectedAnswer(null);
        try {
            const questions = await generateBridgeQuiz(state.language, 'beginner', 5);
            setQuizQuestions(questions);
        } catch (e) {
            Alert.alert('Error', 'Failed to generate quiz. Please try again.');
        } finally {
            setLoadingQuiz(false);
        }
    };

    const handleExplainWord = async (item: GeneratedVocab) => {
        if (expandedWord === item.id) {
            setExpandedWord(null);
            return;
        }
        setExpandedWord(item.id);
        setLoadingExplanation(true);
        try {
            const explanation = await getWordExplanation(state.language, item.script, item.tamil);
            setWordExplanation(explanation);
        } catch {
            setWordExplanation('Could not load explanation.');
        } finally {
            setLoadingExplanation(false);
        }
    };

    const handleQuizAnswer = (optionIndex: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(optionIndex);
        const question = quizQuestions[currentQuizIndex];
        if (question.options[optionIndex].isCorrect) {
            setQuizScore((s) => s + 1);
        }
    };

    const nextQuestion = () => {
        setSelectedAnswer(null);
        setCurrentQuizIndex((i) => i + 1);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Dravidian Bridges</Text>
                <Text style={styles.headerSubtitle}>Tamil → {langCfg.name} • AI Powered</Text>
            </View>

            <View style={styles.tabBar}>
                {(['roots', 'script', 'quiz'] as const).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.tabActive]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                            {tab === 'roots' ? 'Shared Roots' : tab === 'script' ? 'Script Bridge' : 'Quiz'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* SHARED ROOTS TAB */}
            {activeTab === 'roots' && (
                <ScrollView contentContainerStyle={styles.cardsContainer} showsVerticalScrollIndicator={false}>
                    {loadingRoots ? (
                        <View style={styles.loadingBox}>
                            <ActivityIndicator size="large" color={Colors.primary} />
                            <Text style={styles.loadingText}>AI is finding Tamil-Malayalam cognates...</Text>
                        </View>
                    ) : (
                        <>
                            <TouchableOpacity style={styles.refreshBtn} onPress={loadSharedRoots}>
                                <MaterialIcons name="refresh" size={16} color={Colors.primary} />
                                <Text style={styles.refreshText}>Generate New Words</Text>
                            </TouchableOpacity>

                            {sharedRoots.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.bridgeCard}
                                    onPress={() => handleExplainWord(item)}
                                    activeOpacity={0.85}
                                >
                                    <View
                                        style={[
                                            styles.simBadge,
                                            {
                                                backgroundColor:
                                                    item.similarity > 80
                                                        ? Colors.success + '22'
                                                        : item.similarity > 50
                                                            ? Colors.warning + '22'
                                                            : Colors.error + '22',
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.simText,
                                                {
                                                    color:
                                                        item.similarity > 80
                                                            ? Colors.success
                                                            : item.similarity > 50
                                                                ? Colors.warning
                                                                : Colors.error,
                                                },
                                            ]}
                                        >
                                            {item.similarity}% Match
                                        </Text>
                                    </View>

                                    <View style={styles.bridgeRow}>
                                        <View style={[styles.langCard, styles.tamilCard]}>
                                            <Text style={styles.langLabel}>TAMIL</Text>
                                            <Text style={styles.scriptText}>{item.tamil}</Text>
                                            <Text style={styles.translitText}>{item.tamilTransliteration}</Text>
                                        </View>
                                        <View style={styles.bridgeConnector}>
                                            <MaterialIcons name="compare-arrows" size={24} color={Colors.accent} />
                                        </View>
                                        <View style={[styles.langCard, styles.malayalamCard]}>
                                            <Text style={styles.langLabel}>{langCfg.name.toUpperCase()}</Text>
                                            <Text style={styles.scriptText}>{item.script}</Text>
                                            <Text style={styles.translitText}>{item.transliteration}</Text>
                                        </View>
                                    </View>

                                    <Text style={styles.englishMeaning}>{item.english}</Text>

                                    {item.exampleSentence && (
                                        <Text style={styles.exampleSentence}>📝 {item.exampleSentence}</Text>
                                    )}

                                    {expandedWord === item.id && (
                                        <View style={styles.explanationBox}>
                                            {loadingExplanation ? (
                                                <ActivityIndicator size="small" color={Colors.primary} />
                                            ) : (
                                                <Text style={styles.explanationText}>{wordExplanation}</Text>
                                            )}
                                        </View>
                                    )}

                                    <View style={styles.tapHint}>
                                        <MaterialIcons
                                            name={expandedWord === item.id ? 'expand-less' : 'expand-more'}
                                            size={16}
                                            color={Colors.muted}
                                        />
                                        <Text style={styles.tapHintText}>
                                            {expandedWord === item.id ? 'Hide' : 'Tap for AI explanation'}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </>
                    )}
                </ScrollView>
            )}

            {/* SCRIPT BRIDGE TAB */}
            {activeTab === 'script' && (
                <ScrollView contentContainerStyle={styles.cardsContainer}>
                    <View style={styles.scriptBridgeCard}>
                        <Text style={styles.scriptBridgeTitle}>Script Evolution</Text>
                        <Text style={styles.scriptBridgeDesc}>
                            Both Tamil and {langCfg.name} scripts evolved from the ancient Grantha script. Many
                            characters share structural and phonetic similarities.
                        </Text>
                        {(state.language === 'malayalam'
                            ? [
                                { tamil: 'அ', target: 'അ', name: 'A' },
                                { tamil: 'க', target: 'ക', name: 'Ka' },
                                { tamil: 'ம', target: 'മ', name: 'Ma' },
                                { tamil: 'ந', target: 'ന', name: 'Na' },
                            ]
                            : [
                                { tamil: 'அ', target: 'ಅ', name: 'A' },
                                { tamil: 'க', target: 'ಕ', name: 'Ka' },
                                { tamil: 'ம', target: 'ಮ', name: 'Ma' },
                                { tamil: 'ந', target: 'ನ', name: 'Na' },
                            ]
                        ).map((pair, i) => (
                            <View key={i} style={styles.charCompare}>
                                <View style={styles.charBox}>
                                    <Text style={styles.charLabel}>TAMIL</Text>
                                    <Text style={styles.charLarge}>{pair.tamil}</Text>
                                    <Text style={styles.charName}>{pair.name}</Text>
                                </View>
                                <MaterialIcons name="trending-flat" size={32} color={Colors.accent} />
                                <View style={styles.charBox}>
                                    <Text style={styles.charLabel}>{langCfg.name.toUpperCase()}</Text>
                                    <Text style={styles.charLarge}>{pair.target}</Text>
                                    <Text style={styles.charName}>{pair.name}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            )}

            {/* QUIZ TAB */}
            {activeTab === 'quiz' && (
                <ScrollView contentContainerStyle={styles.cardsContainer}>
                    {quizQuestions.length === 0 ? (
                        <View style={styles.quizCard}>
                            <MaterialIcons name="quiz" size={48} color={Colors.accent} />
                            <Text style={styles.quizTitle}>Bridge Master Quiz</Text>
                            <Text style={styles.quizDesc}>
                                AI generates unique questions each time. Match Tamil words with their Malayalam
                                cognates!
                            </Text>
                            {loadingQuiz ? (
                                <View style={{ alignItems: 'center', gap: 8, marginTop: 12 }}>
                                    <ActivityIndicator size="large" color={Colors.primary} />
                                    <Text style={styles.loadingText}>AI is creating your quiz...</Text>
                                </View>
                            ) : (
                                <TouchableOpacity style={styles.startQuizBtn} onPress={loadQuiz}>
                                    <Text style={styles.startQuizText}>Start Quiz</Text>
                                    <MaterialIcons name="arrow-forward" size={18} color={Colors.white} />
                                </TouchableOpacity>
                            )}
                        </View>
                    ) : currentQuizIndex < quizQuestions.length ? (
                        <View style={styles.quizCard}>
                            <Text style={styles.quizProgress}>
                                Question {currentQuizIndex + 1}/{quizQuestions.length}
                            </Text>
                            <Text style={styles.quizQuestion}>
                                {quizQuestions[currentQuizIndex].question}
                            </Text>

                            {quizQuestions[currentQuizIndex].options.map((opt, i) => {
                                const isSelected = selectedAnswer === i;
                                const showResult = selectedAnswer !== null;
                                const isCorrect = opt.isCorrect;

                                return (
                                    <TouchableOpacity
                                        key={i}
                                        style={[
                                            styles.quizOption,
                                            showResult && isCorrect && styles.quizOptionCorrect,
                                            showResult && isSelected && !isCorrect && styles.quizOptionWrong,
                                        ]}
                                        onPress={() => handleQuizAnswer(i)}
                                        disabled={selectedAnswer !== null}
                                    >
                                        <Text
                                            style={[
                                                styles.quizOptionText,
                                                showResult && isCorrect && { color: Colors.success },
                                                showResult && isSelected && !isCorrect && { color: Colors.error },
                                            ]}
                                        >
                                            {opt.text}
                                        </Text>
                                        {showResult && isCorrect && (
                                            <MaterialIcons name="check-circle" size={20} color={Colors.success} />
                                        )}
                                        {showResult && isSelected && !isCorrect && (
                                            <MaterialIcons name="cancel" size={20} color={Colors.error} />
                                        )}
                                    </TouchableOpacity>
                                );
                            })}

                            {selectedAnswer !== null && (
                                <View style={{ marginTop: 12, gap: 12 }}>
                                    <Text style={styles.quizExplanation}>
                                        💡 {quizQuestions[currentQuizIndex].explanation}
                                    </Text>
                                    <TouchableOpacity style={styles.startQuizBtn} onPress={nextQuestion}>
                                        <Text style={styles.startQuizText}>
                                            {currentQuizIndex < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                                        </Text>
                                        <MaterialIcons name="arrow-forward" size={18} color={Colors.white} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    ) : (
                        <View style={styles.quizCard}>
                            <MaterialIcons
                                name={quizScore >= 3 ? 'emoji-events' : 'refresh'}
                                size={48}
                                color={quizScore >= 3 ? Colors.accent : Colors.primary}
                            />
                            <Text style={styles.quizTitle}>
                                {quizScore >= 4 ? 'Excellent!' : quizScore >= 3 ? 'Good Job!' : 'Keep Practicing!'}
                            </Text>
                            <Text style={styles.quizDesc}>
                                You scored {quizScore}/{quizQuestions.length}
                            </Text>
                            <TouchableOpacity
                                style={styles.startQuizBtn}
                                onPress={() => {
                                    setQuizQuestions([]);
                                    loadQuiz();
                                }}
                            >
                                <Text style={styles.startQuizText}>Try New Quiz</Text>
                                <MaterialIcons name="refresh" size={18} color={Colors.white} />
                            </TouchableOpacity>
                        </View>
                    )}

                    <TouchableOpacity
                        style={styles.cookingLink}
                        onPress={() => nav.navigate('CookingMode', { recipeId: 'avial' })}
                    >
                        <MaterialIcons name="restaurant" size={24} color={Colors.primary} />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.cookingLinkTitle}>Adukkala Cooking Mode</Text>
                            <Text style={styles.cookingLinkDesc}>Learn action verbs through cooking!</Text>
                        </View>
                        <MaterialIcons name="chevron-right" size={24} color={Colors.muted} />
                    </TouchableOpacity>
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
    headerTitle: { ...Typography.h1, color: Colors.surface, fontSize: 26 },
    headerSubtitle: { ...Typography.label, color: Colors.maduraiMaroon, marginTop: 4 },
    tabBar: {
        flexDirection: 'row', marginHorizontal: 20, marginBottom: 16,
        borderWidth: 2, borderColor: Colors.text, borderRadius: 10, overflow: 'hidden',
    },
    tab: { flex: 1, paddingVertical: 10, alignItems: 'center', backgroundColor: Colors.white },
    tabActive: { backgroundColor: Colors.surface },
    tabText: { ...Typography.label, color: Colors.muted, fontSize: 11 },
    tabTextActive: { color: Colors.white },
    cardsContainer: { paddingHorizontal: 20, paddingBottom: 100 },
    loadingBox: { alignItems: 'center', paddingVertical: 60, gap: 12 },
    loadingText: { ...Typography.bodySmall, color: Colors.muted, fontStyle: 'italic' },
    refreshBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 6, paddingVertical: 8, marginBottom: 16,
    },
    refreshText: { ...Typography.label, color: Colors.primary, fontSize: 12 },
    bridgeCard: {
        backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 16, marginBottom: 16, ...Shadows.hard,
    },
    simBadge: { alignSelf: 'flex-end', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 8 },
    simText: { ...Typography.labelSmall, fontWeight: '700' },
    bridgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    langCard: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
    tamilCard: { backgroundColor: Colors.maduraiMaroon + '0F' },
    malayalamCard: { backgroundColor: Colors.surface + '0F' },
    langLabel: { ...Typography.labelSmall, color: Colors.muted },
    scriptText: { fontFamily: 'System', fontSize: 28, fontWeight: '700', color: Colors.text, marginVertical: 4 },
    translitText: { ...Typography.bodySmall, color: Colors.muted, fontStyle: 'italic' },
    bridgeConnector: { alignItems: 'center', justifyContent: 'center' },
    englishMeaning: { ...Typography.body, color: Colors.text, textAlign: 'center', fontWeight: '600', marginTop: 12 },
    exampleSentence: {
        ...Typography.bodySmall, color: Colors.surface, textAlign: 'center',
        fontStyle: 'italic', marginTop: 8, backgroundColor: Colors.background,
        padding: 8, borderRadius: 8,
    },
    explanationBox: {
        marginTop: 12, padding: 12, backgroundColor: Colors.accent + '15',
        borderRadius: 8, borderLeftWidth: 3, borderLeftColor: Colors.accent,
    },
    explanationText: { ...Typography.bodySmall, color: Colors.text, lineHeight: 22 },
    tapHint: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        gap: 4, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.muted + '22',
    },
    tapHintText: { ...Typography.labelSmall, color: Colors.muted },
    scriptBridgeCard: {
        backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 20, ...Shadows.hard,
    },
    scriptBridgeTitle: { ...Typography.h2, color: Colors.text, marginBottom: 8 },
    scriptBridgeDesc: { ...Typography.bodySmall, color: Colors.muted, marginBottom: 20, lineHeight: 22 },
    charCompare: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginBottom: 20 },
    charBox: {
        alignItems: 'center', backgroundColor: Colors.background, padding: 16,
        borderRadius: 12, borderWidth: 1, borderColor: Colors.muted + '33', width: 120,
    },
    charLabel: { ...Typography.labelSmall, color: Colors.muted, marginBottom: 4 },
    charLarge: { fontFamily: 'System', fontSize: 40, fontWeight: '700', color: Colors.text },
    charName: { ...Typography.bodySmall, color: Colors.muted, marginTop: 4 },
    quizCard: {
        backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 24, marginBottom: 16, alignItems: 'center', ...Shadows.hard,
    },
    quizTitle: { ...Typography.h3, color: Colors.text, marginTop: 12, marginBottom: 8 },
    quizDesc: { ...Typography.bodySmall, color: Colors.muted, textAlign: 'center', marginBottom: 20 },
    startQuizBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: Colors.surface, paddingVertical: 12, paddingHorizontal: 24,
        borderRadius: 8, ...Shadows.hardSm,
    },
    startQuizText: { color: Colors.white, fontWeight: '700', fontSize: 14 },
    quizProgress: { ...Typography.label, color: Colors.muted, marginBottom: 8, alignSelf: 'flex-start' },
    quizQuestion: { ...Typography.h3, color: Colors.text, textAlign: 'center', marginBottom: 20, lineHeight: 28 },
    quizOption: {
        width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: Colors.background, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 10, padding: 14, marginBottom: 10,
    },
    quizOptionCorrect: { borderColor: Colors.success, backgroundColor: Colors.success + '15' },
    quizOptionWrong: { borderColor: Colors.error, backgroundColor: Colors.error + '15' },
    quizOptionText: { fontFamily: 'System', fontSize: 20, fontWeight: '600', color: Colors.text },
    quizExplanation: { ...Typography.bodySmall, color: Colors.surface, fontStyle: 'italic', textAlign: 'center' },
    cookingLink: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 16, ...Shadows.hard,
    },
    cookingLinkTitle: { ...Typography.body, color: Colors.text, fontWeight: '700' },
    cookingLinkDesc: { ...Typography.bodySmall, color: Colors.muted },
});
