import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Animated,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Shadows, Typography } from '../theme';
import { useAppContext } from '../context/AppContext';
import { getCookingVerbs, getRecipes, CookingVerb, Recipe } from '../data/cookingData';

export default function CookingModeScreen() {
    const nav = useNavigation();
    const { state, dispatch } = useAppContext();
    const [verbs, setVerbs] = useState<CookingVerb[]>([]);
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentVerbIndex, setCurrentVerbIndex] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongFlash, setWrongFlash] = useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const steamAnims = useRef([
        new Animated.Value(0),
        new Animated.Value(0),
        new Animated.Value(0),
    ]).current;

    useEffect(() => {
        loadVerbs();
    }, [state.language]);

    useEffect(() => {
        steamAnims.forEach((anim, i) => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(anim, { toValue: 1, duration: 1500 + i * 300, useNativeDriver: true }),
                    Animated.timing(anim, { toValue: 0, duration: 1500 + i * 300, useNativeDriver: true }),
                ])
            ).start();
        });
    }, []);

    const loadVerbs = async () => {
        setLoading(true);
        try {
            await new Promise(r => setTimeout(r, 400)); // Smooth UI transition
            const recipeList = getRecipes(state.language);
            const chosenRecipe = recipeList[Math.floor(Math.random() * recipeList.length)] || null;
            const shuffled = [...getCookingVerbs(state.language)].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 6);

            setRecipe(chosenRecipe);
            setVerbs(selected);
            setCurrentVerbIndex(0);
            setCorrectCount(0);
        } catch {
            Alert.alert('Error', 'Failed to load cooking verbs.');
        } finally {
            setLoading(false);
        }
    };

    const currentVerb = verbs[currentVerbIndex];

    const handleActionTap = (verb: CookingVerb) => {
        if (verb.id === currentVerb?.id) {
            // Correct!
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 1.15, duration: 150, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
            ]).start();

            setCorrectCount((c) => c + 1);
            const newProgress = Math.min(100, Math.round(((correctCount + 1) / verbs.length) * 100));
            dispatch({ type: 'UPDATE_COOKING_PROGRESS', recipeId: recipe?.id || 'recipe', progress: newProgress });

            if (currentVerbIndex < verbs.length - 1) {
                setCurrentVerbIndex((i) => i + 1);
            } else {
                Alert.alert('🎉 Recipe Complete!', `You mastered ${verbs.length} cooking verbs!`, [
                    { text: 'New Recipe', onPress: loadVerbs },
                    { text: 'Done', onPress: () => nav.goBack() },
                ]);
            }
        } else {
            // Wrong — flash
            setWrongFlash(true);
            setTimeout(() => setWrongFlash(false), 500);
        }
    };

    const iconMap: Record<string, string> = {
        'soup-kitchen': 'soup-kitchen',
        'content-cut': 'content-cut',
        'local-fire-department': 'local-fire-department',
        'water-drop': 'water-drop',
        'blender': 'blender',
        'restaurant': 'restaurant',
    };

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={Colors.primary} />
                <Text style={styles.loadingText}>AI is preparing the recipe...</Text>
            </SafeAreaView>
        );
    }

    if (!currentVerb) return null;

    const computedProgress = Math.round((correctCount / verbs.length) * 100);

    return (
        <View style={styles.container}>
            {/* Header */}
            <SafeAreaView edges={['top']} style={styles.header}>
                <TouchableOpacity onPress={() => nav.goBack()} style={styles.backBtn}>
                    <MaterialIcons name="arrow-back" size={24} color={Colors.woodDark} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Cooking Mode</Text>
                <TouchableOpacity onPress={loadVerbs}>
                    <MaterialIcons name="refresh" size={22} color={Colors.primary} />
                </TouchableOpacity>
            </SafeAreaView>

            {/* Progress */}
            <View style={styles.progressSection}>
                <View style={styles.progressRow}>
                    <Text style={styles.progressLabel}>Recipe: {recipe?.name || 'Kerala Dish'} • {correctCount}/{verbs.length} verbs</Text>
                    <Text style={styles.progressPercent}>{computedProgress}%</Text>
                </View>
                <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${computedProgress}%` }]} />
                </View>
                <Text style={styles.progressHint}>Tap the matching action below!</Text>
            </View>

            {/* Main Area */}
            <View style={styles.mainArea}>
                <Image
                    source={{
                        uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtcLaI0g5l_P5sCBssd3yiNvAfJyERdvrBc8AyTvyQjkckgJDXLnKNi-lgDw5HHFzl8NfSVTa1t15WngfwromyH0a6Fs-6RApXe9dZeP-s1ZpVT6oaKq6d_QlE8OkXaXbXcQyQxeleHiy206OpgvGoHEuzJG1MlLNrcyDW8xypKvA958G4p3A6u0RCa_--AuzA91LZyoGGwXr1Nlvhyy7kKS-C9N_UuhOioM4J8YS8VsrdbAhWdYiMLBhtyNeWwDRb0M5rFLBWkdZ7',
                    }}
                    style={styles.kitchenBg}
                    blurRadius={2}
                />
                <View style={styles.kitchenOverlay} />

                {/* Verb prompt */}
                <View style={[styles.verbPrompt, wrongFlash && styles.verbPromptWrong]}>
                    <Text style={styles.verbMalayalam}>{currentVerb.malayalam}</Text>
                    <Text style={styles.verbTranslit}>{currentVerb.transliteration}</Text>
                    <Text style={{ ...Typography.labelSmall, color: Colors.muted, marginTop: 4 }}>What does this mean?</Text>
                    {currentVerb.tamil && (
                        <Text style={styles.verbTamil}>Tamil: {currentVerb.tamil}</Text>
                    )}
                </View>

                {/* Pot */}
                <Animated.View style={[styles.potContainer, { transform: [{ scale: scaleAnim }] }]}>
                    <View style={styles.steamRow}>
                        {steamAnims.map((anim, i) => (
                            <Animated.View
                                key={i}
                                style={[
                                    styles.steam,
                                    {
                                        height: 24 + i * 12,
                                        opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.3, 0.6, 0.3] }),
                                        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) }],
                                    },
                                ]}
                            />
                        ))}
                    </View>
                    <View style={styles.pot} />
                    <View style={styles.dropZone} />
                </Animated.View>
            </View>

            {/* Actions Tray */}
            <View style={styles.actionsTray}>
                <View style={styles.trayHandle} />
                <Text style={styles.trayTitle}>TAP THE CORRECT ACTION</Text>
                <View style={styles.actionsGrid}>
                    {verbs.map((verb) => (
                        <TouchableOpacity
                            key={verb.id}
                            style={styles.actionItem}
                            onPress={() => handleActionTap(verb)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.actionIconBox}>
                                <MaterialIcons
                                    name={(verb.icon || 'restaurant') as any}
                                    size={26}
                                    color={Colors.primary}
                                />
                            </View>
                            <Text style={styles.actionLabel}>{verb.english}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.kasavuCream },
    loadingText: { ...Typography.bodySmall, color: Colors.muted, fontStyle: 'italic', marginTop: 12 },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 16, paddingVertical: 12, backgroundColor: Colors.kasavuCream,
        borderBottomWidth: 1, borderBottomColor: Colors.muted + '33',
    },
    backBtn: { padding: 8 },
    headerTitle: { ...Typography.h3, color: Colors.woodDark },
    progressSection: { paddingHorizontal: 24, paddingVertical: 12, backgroundColor: Colors.white },
    progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 },
    progressLabel: { ...Typography.bodySmall, color: Colors.woodDark, fontWeight: '600' },
    progressPercent: { ...Typography.label, color: Colors.primary, fontSize: 13 },
    progressTrack: { height: 10, borderRadius: 5, backgroundColor: Colors.muted + '33', overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 5, backgroundColor: Colors.primary },
    progressHint: { ...Typography.labelSmall, color: Colors.muted, textAlign: 'center', marginTop: 6 },
    mainArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    kitchenBg: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', resizeMode: 'cover' },
    kitchenOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.5)' },
    verbPrompt: {
        backgroundColor: Colors.kasavuCream + 'E6', paddingHorizontal: 24, paddingVertical: 14,
        borderRadius: 16, ...Shadows.soft, borderWidth: 2, borderColor: Colors.primary + '33',
        marginBottom: 24, alignItems: 'center', zIndex: 10,
    },
    verbPromptWrong: { borderColor: Colors.error, backgroundColor: Colors.error + '15' },
    verbMalayalam: { fontFamily: 'System', fontSize: 28, fontWeight: '700', color: Colors.woodDark },
    verbTranslit: { ...Typography.label, color: Colors.primary, marginTop: 4 },
    verbTamil: { ...Typography.bodySmall, color: Colors.maduraiMaroon, marginTop: 4, fontStyle: 'italic' },
    potContainer: { alignItems: 'center', zIndex: 5 },
    steamRow: { flexDirection: 'row', gap: 8, marginBottom: -4, justifyContent: 'center' },
    steam: { width: 6, backgroundColor: Colors.white + '66', borderRadius: 3 },
    pot: {
        width: 180, height: 120, borderBottomLeftRadius: 90, borderBottomRightRadius: 90,
        borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: Colors.woodDark,
        ...Shadows.hard,
    },
    dropZone: {
        position: 'absolute', width: 220, height: 220, borderRadius: 110,
        borderWidth: 3, borderColor: Colors.primary + '44', borderStyle: 'dashed',
    },
    actionsTray: {
        backgroundColor: Colors.white + 'F2', borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28,
        borderTopWidth: 1, borderTopColor: Colors.primary + '1A',
    },
    trayHandle: {
        width: 48, height: 5, borderRadius: 3, backgroundColor: Colors.muted + '55',
        alignSelf: 'center', marginBottom: 12,
    },
    trayTitle: { ...Typography.labelSmall, color: Colors.muted, textAlign: 'center', marginBottom: 16 },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
    actionItem: { alignItems: 'center', gap: 6, width: 80 },
    actionIconBox: {
        width: 60, height: 60, borderRadius: 16, backgroundColor: '#FFF5EE',
        borderWidth: 2, borderColor: '#FFE0CC', alignItems: 'center', justifyContent: 'center',
    },
    actionLabel: { ...Typography.labelSmall, color: Colors.woodDark, fontSize: 10 },
});
