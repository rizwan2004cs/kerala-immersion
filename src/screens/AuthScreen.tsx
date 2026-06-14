import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    ActivityIndicator,
    Dimensions,
    Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Shadows, Typography } from '../theme';
import { useAuth } from '../context/AuthContext';

const { height } = Dimensions.get('window');

export default function AuthScreen() {
    const { signIn, signUp, signInWithGoogle, error, clearError } = useAuth();
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async () => {
        if (!email.trim() || !password.trim()) return;
        if (mode === 'signup' && !displayName.trim()) return;

        setLoading(true);
        clearError();
        try {
            if (mode === 'login') {
                await signIn(email.trim(), password);
            } else {
                await signUp(email.trim(), password, displayName.trim());
            }
        } catch {
            // Error is set in AuthContext
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setLoading(true);
        clearError();
        try {
            await signInWithGoogle();
        } catch {
            // Error is set in AuthContext
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setMode(mode === 'login' ? 'signup' : 'login');
        clearError();
    };

    return (
        <View style={styles.container}>
            {/* Top decorative section */}
            <View style={styles.heroSection}>
                <View style={styles.heroPattern} />
                <SafeAreaView style={styles.heroContent}>
                    {/* Kerala motif */}
                    <View style={styles.iconContainer}>
                        <View style={styles.iconOuter}>
                            <View style={styles.iconInner}>
                                <Text style={styles.iconEmoji}>🌴</Text>
                            </View>
                        </View>
                    </View>

                    <Text style={styles.appTitle}>Kerala Immersion</Text>
                    <Text style={styles.appSubtitle}>Tamil → Malayalam</Text>

                    {/* Decorative language bridge */}
                    <View style={styles.bridgeRow}>
                        <View style={styles.bridgePill}>
                            <Text style={styles.bridgeScript}>தமிழ்</Text>
                        </View>
                        <MaterialIcons name="compare-arrows" size={20} color={Colors.accent} />
                        <View style={styles.bridgePill}>
                            <Text style={styles.bridgeScript}>മലയാളം</Text>
                        </View>
                    </View>
                </SafeAreaView>
            </View>

            {/* Auth Form */}
            <KeyboardAvoidingView
                style={styles.formContainer}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.formContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Tab Switcher */}
                    <View style={styles.tabRow}>
                        <TouchableOpacity
                            style={[styles.tab, mode === 'login' && styles.tabActive]}
                            onPress={() => toggleMode()}
                        >
                            <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>
                                Sign In
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, mode === 'signup' && styles.tabActive]}
                            onPress={() => toggleMode()}
                        >
                            <Text style={[styles.tabText, mode === 'signup' && styles.tabTextActive]}>
                                Sign Up
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Error */}
                    {error && (
                        <View style={styles.errorBox}>
                            <MaterialIcons name="error-outline" size={18} color={Colors.error} />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    {/* Name field (signup only) */}
                    {mode === 'signup' && (
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>YOUR NAME</Text>
                            <View style={styles.inputContainer}>
                                <MaterialIcons name="person-outline" size={20} color={Colors.muted} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your name"
                                    placeholderTextColor={Colors.muted}
                                    value={displayName}
                                    onChangeText={setDisplayName}
                                    autoCapitalize="words"
                                />
                            </View>
                        </View>
                    )}

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>EMAIL</Text>
                        <View style={styles.inputContainer}>
                            <MaterialIcons name="mail-outline" size={20} color={Colors.muted} />
                            <TextInput
                                style={styles.input}
                                placeholder="you@example.com"
                                placeholderTextColor={Colors.muted}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        </View>
                    </View>

                    {/* Password */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>PASSWORD</Text>
                        <View style={styles.inputContainer}>
                            <MaterialIcons name="lock-outline" size={20} color={Colors.muted} />
                            <TextInput
                                style={styles.input}
                                placeholder={mode === 'signup' ? 'Min. 6 characters' : 'Your password'}
                                placeholderTextColor={Colors.muted}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <MaterialIcons
                                    name={showPassword ? 'visibility-off' : 'visibility'}
                                    size={20}
                                    color={Colors.muted}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Submit */}
                    <TouchableOpacity
                        style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
                        onPress={handleSubmit}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        {loading ? (
                            <ActivityIndicator color={Colors.white} size="small" />
                        ) : (
                            <>
                                <Text style={styles.submitBtnText}>
                                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                                </Text>
                                <MaterialIcons name="arrow-forward" size={20} color={Colors.white} />
                            </>
                        )}
                    </TouchableOpacity>

                    {/* Divider */}
                    <View style={styles.dividerRow}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>OR</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Google Sign In */}
                    <TouchableOpacity
                        style={styles.googleBtn}
                        onPress={handleGoogleSignIn}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.googleIcon}>G</Text>
                        <Text style={styles.googleBtnText}>Continue with Google</Text>
                    </TouchableOpacity>

                    {/* Footer */}
                    <TouchableOpacity style={styles.footer} onPress={toggleMode}>
                        <Text style={styles.footerText}>
                            {mode === 'login'
                                ? "Don't have an account? "
                                : 'Already have an account? '}
                            <Text style={styles.footerLink}>
                                {mode === 'login' ? 'Sign Up' : 'Sign In'}
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    // Hero
    heroSection: {
        height: height * 0.34,
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        overflow: 'hidden',
    },
    heroPattern: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: Colors.surface,
        opacity: 0.05,
    },
    heroContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 20,
    },
    iconContainer: { marginBottom: 12 },
    iconOuter: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: Colors.accent + '33',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconInner: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: Colors.accent,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.hard,
    },
    iconEmoji: { fontSize: 28 },
    appTitle: {
        ...Typography.h1,
        color: Colors.white,
        fontSize: 28,
        marginBottom: 4,
    },
    appSubtitle: {
        ...Typography.label,
        color: Colors.white + 'B3',
        marginBottom: 12,
    },
    bridgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    bridgePill: {
        backgroundColor: Colors.white + '15',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.white + '22',
    },
    bridgeScript: {
        fontFamily: 'System',
        fontSize: 16,
        fontWeight: '600',
        color: Colors.white,
    },

    // Form
    formContainer: { flex: 1, marginTop: -20 },
    formContent: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 40 },
    tabRow: {
        flexDirection: 'row',
        borderWidth: 2,
        borderColor: Colors.text,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: Colors.white,
    },
    tabActive: { backgroundColor: Colors.surface },
    tabText: { ...Typography.label, color: Colors.muted, fontSize: 14 },
    tabTextActive: { color: Colors.white },

    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: Colors.error + '15',
        borderWidth: 1,
        borderColor: Colors.error + '33',
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    errorText: { ...Typography.bodySmall, color: Colors.error, flex: 1 },

    inputGroup: { marginBottom: 16 },
    inputLabel: { ...Typography.labelSmall, color: Colors.muted, marginBottom: 6, marginLeft: 4 },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderWidth: 2,
        borderColor: Colors.text,
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 52,
        gap: 10,
        ...Shadows.hardSm,
    },
    input: {
        flex: 1,
        ...Typography.body,
        color: Colors.text,
        fontSize: 15,
        paddingVertical: 0,
    },

    submitBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: Colors.surface,
        height: 52,
        borderRadius: 12,
        marginTop: 4,
        ...Shadows.hard,
    },
    submitBtnDisabled: { opacity: 0.7 },
    submitBtnText: { color: Colors.white, fontWeight: '700', fontSize: 16 },

    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
        gap: 12,
    },
    dividerLine: { flex: 1, height: 1, backgroundColor: Colors.muted + '33' },
    dividerText: { ...Typography.labelSmall, color: Colors.muted },

    googleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: Colors.white,
        height: 52,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.text,
        ...Shadows.hardSm,
    },
    googleIcon: {
        fontSize: 20,
        fontWeight: '700',
        color: '#4285F4',
    },
    googleBtnText: { color: Colors.text, fontWeight: '600', fontSize: 15 },

    footer: { alignItems: 'center', marginTop: 20 },
    footerText: { ...Typography.bodySmall, color: Colors.muted },
    footerLink: { color: Colors.primary, fontWeight: '700' },
});
