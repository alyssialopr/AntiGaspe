import { Link } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (!email.trim() || !password) {
      Alert.alert('Champs manquants', 'Merci de renseigner votre email et votre mot de passe.');
      return;
    }

    setSubmitting(true);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);

    if (error) {
      Alert.alert('Connexion impossible', error);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <ThemedText type="title">Bon retour !</ThemedText>
          <ThemedText style={styles.subtitle}>Connectez-vous à votre compte AntiGaspe</ThemedText>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Email</ThemedText>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="vous@exemple.com"
              placeholderTextColor={theme.icon}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Mot de passe</ThemedText>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Votre mot de passe"
              placeholderTextColor={theme.icon}
              secureTextEntry
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
          </View>

          <Pressable
            style={[styles.submit, { backgroundColor: theme.primary }, submitting && styles.disabled]}
            onPress={handleSubmit}
            disabled={submitting}>
            <ThemedText style={[styles.submitText, { color: theme.onPrimary }]}>
              {submitting ? 'Connexion...' : 'Se connecter'}
            </ThemedText>
          </Pressable>

          <Link href="/signup" style={styles.link}>
            <ThemedText type="link">Pas encore de compte ? En créer un</ThemedText>
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  form: {
    padding: 20,
    gap: 20,
    paddingTop: 80,
    paddingBottom: 60,
  },
  subtitle: {
    opacity: 0.6,
    marginTop: -12,
  },
  field: {
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  submit: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  disabled: {
    opacity: 0.6,
  },
  submitText: {
    fontWeight: '700',
    fontSize: 16,
  },
  link: {
    alignSelf: 'center',
    marginTop: 4,
  },
});
