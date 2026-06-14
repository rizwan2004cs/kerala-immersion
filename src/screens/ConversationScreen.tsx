import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Shadows, Typography } from '../theme';
import { sendMessageToThinnai, getConversationStarter, resetConversation, ThinnaiMessage } from '../services/thinnaiTutor';
import { useAppContext } from '../context/AppContext';
import { LANGUAGE_CONFIG } from '../services/config';

export default function ConversationScreen() {
    const nav = useNavigation();
    const { state } = useAppContext();
    const langCfg = LANGUAGE_CONFIG[state.language];
    const scrollRef = useRef<ScrollView>(null);
    const [messages, setMessages] = useState<ThinnaiMessage[]>([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        startConversation();
        return () => {
            resetConversation(state.language);
        };
    }, [state.language]);

    const startConversation = async () => {
        setIsInitializing(true);
        try {
            const greeting = await getConversationStarter(state.language, `ordering food at a ${langCfg.region} restaurant`);
            setMessages([
                {
                    id: '1',
                    role: 'tutor',
                    content: greeting,
                    timestamp: Date.now(),
                },
            ]);
        } catch {
            setMessages([
                {
                    id: '1',
                    role: 'tutor',
                    content: 'வணக்கம்! (Vanakkam!) Welcome to the Thinnai! Let\'s start learning Malayalam together. 😊 What topic interests you?',
                    timestamp: Date.now(),
                },
            ]);
        } finally {
            setIsInitializing(false);
        }
    };

    const sendMessage = async () => {
        if (!inputText.trim() || isLoading) return;

        const userMsg: ThinnaiMessage = {
            id: String(messages.length + 1),
            role: 'user',
            content: inputText.trim(),
            timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputText('');
        setIsLoading(true);

        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

        try {
            const reply = await sendMessageToThinnai(inputText.trim());
            const tutorMsg: ThinnaiMessage = {
                id: String(messages.length + 2),
                role: 'tutor',
                content: reply,
                timestamp: Date.now(),
            };
            setMessages((prev) => [...prev, tutorMsg]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: String(messages.length + 2),
                    role: 'tutor',
                    content: 'Sorry, I had trouble responding. Please try again! 🙏',
                    timestamp: Date.now(),
                },
            ]);
        } finally {
            setIsLoading(false);
            setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 200);
        }
    };

    const quickPrompts = [
        'Teach me greetings',
        'How do I order tea?',
        'Count 1 to 10',
        'Food vocabulary',
    ];

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* Header */}
            <SafeAreaView edges={['top']} style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => nav.goBack()}>
                    <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerLabel}>AI TUTOR</Text>
                    <View style={styles.headerTitleRow}>
                        <MaterialIcons name="smart-toy" size={16} color={Colors.accent} />
                        <Text style={styles.headerTitle}>Thinnai Tutor</Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.headerBtn}
                    onPress={() => {
                        resetConversation(state.language);
                        setMessages([]);
                        startConversation();
                    }}
                >
                    <MaterialIcons name="refresh" size={22} color={Colors.text} />
                </TouchableOpacity>
            </SafeAreaView>

            {/* Messages */}
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={styles.messagesContainer}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
            >
                {isInitializing ? (
                    <View style={styles.initBox}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                        <Text style={styles.initText}>Thinnai Tutor is preparing...</Text>
                    </View>
                ) : (
                    <>
                        {/* Quick prompts (show only at start) */}
                        {messages.length <= 1 && (
                            <View style={styles.quickPromptsRow}>
                                {quickPrompts.map((prompt, i) => (
                                    <TouchableOpacity
                                        key={i}
                                        style={styles.quickPrompt}
                                        onPress={() => {
                                            setInputText(prompt);
                                        }}
                                    >
                                        <Text style={styles.quickPromptText}>{prompt}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {messages.map((msg) => (
                            <View
                                key={msg.id}
                                style={msg.role === 'tutor' ? styles.tutorRow : styles.userRow}
                            >
                                {msg.role === 'tutor' && (
                                    <View style={styles.tutorAvatar}>
                                        <MaterialIcons name="smart-toy" size={20} color={Colors.white} />
                                    </View>
                                )}
                                <View
                                    style={msg.role === 'tutor' ? styles.tutorBubble : styles.userBubble}
                                >
                                    <Text
                                        style={
                                            msg.role === 'tutor' ? styles.tutorText : styles.userText
                                        }
                                    >
                                        {msg.content}
                                    </Text>
                                </View>
                                {msg.role === 'user' && (
                                    <View style={styles.userAvatar}>
                                        <MaterialIcons name="person" size={20} color={Colors.white} />
                                    </View>
                                )}
                            </View>
                        ))}

                        {isLoading && (
                            <View style={styles.tutorRow}>
                                <View style={styles.tutorAvatar}>
                                    <MaterialIcons name="smart-toy" size={20} color={Colors.white} />
                                </View>
                                <View style={styles.typingBubble}>
                                    <ActivityIndicator size="small" color={Colors.primary} />
                                    <Text style={styles.typingText}>Typing...</Text>
                                </View>
                            </View>
                        )}
                    </>
                )}
            </ScrollView>

            {/* Input Area */}
            <SafeAreaView edges={['bottom']} style={styles.inputArea}>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.textInput}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder={`Ask in Tamil, English, or try ${langCfg.name}...`}
                        placeholderTextColor={Colors.muted}
                        multiline
                        maxLength={500}
                        onSubmitEditing={sendMessage}
                    />
                    <TouchableOpacity
                        style={[styles.sendBtn, (!inputText.trim() || isLoading) && styles.sendBtnDisabled]}
                        onPress={sendMessage}
                        disabled={!inputText.trim() || isLoading}
                    >
                        <MaterialIcons
                            name="send"
                            size={22}
                            color={!inputText.trim() || isLoading ? Colors.muted : Colors.white}
                        />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FAF7F2' },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 16, paddingVertical: 12, backgroundColor: Colors.background,
        borderBottomWidth: 2, borderBottomColor: Colors.text,
    },
    headerBtn: {
        width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: Colors.text,
        alignItems: 'center', justifyContent: 'center',
    },
    headerCenter: { alignItems: 'center' },
    headerLabel: { ...Typography.labelSmall, color: Colors.muted },
    headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
    headerTitle: { ...Typography.h3, fontSize: 17 },
    messagesContainer: { padding: 16, paddingBottom: 16 },
    initBox: { alignItems: 'center', paddingVertical: 80, gap: 12 },
    initText: { ...Typography.bodySmall, color: Colors.muted, fontStyle: 'italic' },
    quickPromptsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
    quickPrompt: {
        backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.primary,
        borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8,
    },
    quickPromptText: { ...Typography.bodySmall, color: Colors.primary, fontWeight: '600' },
    tutorRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 16, maxWidth: '88%' },
    userRow: {
        flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 16,
        alignSelf: 'flex-end', maxWidth: '88%',
    },
    tutorAvatar: {
        width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.accent,
        alignItems: 'center', justifyContent: 'center',
    },
    userAvatar: {
        width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surface,
        alignItems: 'center', justifyContent: 'center',
    },
    tutorBubble: {
        flex: 1, backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 16, borderBottomLeftRadius: 4, padding: 14, ...Shadows.hardSm,
    },
    userBubble: {
        flex: 1, backgroundColor: Colors.surface, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 16, borderBottomRightRadius: 4, padding: 14, ...Shadows.hardSm,
    },
    tutorText: { ...Typography.body, color: Colors.text, lineHeight: 24, fontSize: 15 },
    userText: { ...Typography.body, color: Colors.white, lineHeight: 24, fontSize: 15 },
    typingBubble: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, ...Shadows.hardSm,
    },
    typingText: { ...Typography.bodySmall, color: Colors.muted, fontStyle: 'italic' },
    inputArea: {
        backgroundColor: Colors.background, borderTopWidth: 2, borderTopColor: Colors.text,
        paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8,
    },
    inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
    textInput: {
        flex: 1, backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.text,
        borderRadius: 12, padding: 12, paddingTop: 12, maxHeight: 100,
        ...Typography.body, fontSize: 15, color: Colors.text,
    },
    sendBtn: {
        width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary,
        alignItems: 'center', justifyContent: 'center', ...Shadows.hardSm,
    },
    sendBtnDisabled: { backgroundColor: Colors.muted + '44' },
});
