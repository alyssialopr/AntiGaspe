import { Link, router } from 'expo-router';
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (!EMAIL_REGEX.test(email.trim())) {
      Alert.alert('Email invalide', "Merci d'indiquer une adresse email valide.");
      return;
    }
    if (password.length < 6) {
      Alert.alert('Mot de passe trop court', 'Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Mots de passe différents', 'Les deux mots de passe ne correspondent pas.');
      return;
    }

    setSubmitting(true);
    const { error, needsEmailConfirmation } = await signUp(email.trim(), password);
    setSubmitting(false);

    if (error) {
      Alert.alert('Inscription impossible', error);
      return;
    }

    if (needsEmailConfirmation) {
      Alert.alert(
        'Vérifiez votre email',
        'Un email de confirmation vous a été envoyé. Confirmez votre compte puis connectez-vous.'
      );
      router.replace('/login');
    }
  }

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <ThemedText type="title">Créer un compte</ThemedText>
          <ThemedText style={styles.subtitle}>Rejoignez AntiGaspe pour gérer votre frigo</ThemedText>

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
              placeholder="6 caractères minimum"
              placeholderTextColor={theme.icon}
              secureTextEntry
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Confirmer le mot de passe</ThemedText>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Retapez votre mot de passe"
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
              {submitting ? 'Création...' : 'Créer mon compte'}
            </ThemedText>
          </Pressable>

          <Link href="/login" style={styles.link}>
            <ThemedText type="link">Déjà un compte ? Se connecter</ThemedText>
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
