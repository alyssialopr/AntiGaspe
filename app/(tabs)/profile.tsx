import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useColorSchemeContext } from '@/contexts/color-scheme-context';
import { usePreferences } from '@/contexts/preferences-context';
import { ALLERGY_OPTIONS, DIET_OPTIONS } from '@/types/preferences';

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const { colorScheme, toggleColorScheme } = useColorSchemeContext();
  const { diet, allergies, setDiet, toggleAllergy } = usePreferences();
  const theme = Colors[colorScheme];

  function confirmSignOut() {
    Alert.alert('Se déconnecter', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Se déconnecter', style: 'destructive', onPress: signOut },
    ]);
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title">Profil</ThemedText>

          <View style={[styles.card, { backgroundColor: theme.surface }]}>
            <View style={styles.accountRow}>
              <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
                <Ionicons name="person" size={22} color={theme.onPrimary} />
              </View>
              <ThemedText style={styles.email} numberOfLines={1}>
                {session?.user.email ?? 'Compte'}
              </ThemedText>
            </View>

            <Pressable style={styles.settingRow} onPress={toggleColorScheme}>
              <View style={styles.settingLabel}>
                <Ionicons
                  name={colorScheme === 'dark' ? 'moon-outline' : 'sunny-outline'}
                  size={20}
                  color={theme.icon}
                />
                <ThemedText>Thème</ThemedText>
              </View>
              <ThemedText style={{ color: theme.tint }}>
                {colorScheme === 'dark' ? 'Sombre' : 'Clair'}
              </ThemedText>
            </Pressable>

            <Pressable style={styles.settingRow} onPress={confirmSignOut}>
              <View style={styles.settingLabel}>
                <Ionicons name="log-out-outline" size={20} color={theme.danger} />
                <ThemedText style={{ color: theme.danger }}>Se déconnecter</ThemedText>
              </View>
            </Pressable>
          </View>

          <View style={styles.section}>
            <ThemedText type="subtitle">Régime alimentaire</ThemedText>
            <ThemedText style={styles.sectionHint}>
              Utilisé pour repérer les recettes incompatibles
            </ThemedText>
            <View style={styles.chips}>
              {DIET_OPTIONS.map((option) => {
                const active = diet === option;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setDiet(option)}
                    style={[
                      styles.chip,
                      { borderColor: theme.primary, backgroundColor: theme.surface },
                      active && { backgroundColor: theme.primary },
                    ]}>
                    <ThemedText style={active ? { color: theme.onPrimary, fontWeight: '600' } : undefined}>
                      {option}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <ThemedText type="subtitle">Allergies</ThemedText>
            <ThemedText style={styles.sectionHint}>Sélectionnez tout ce qui s&apos;applique</ThemedText>
            <View style={styles.chips}>
              {ALLERGY_OPTIONS.map((option) => {
                const active = allergies.includes(option);
                return (
                  <Pressable
                    key={option}
                    onPress={() => toggleAllergy(option)}
                    style={[
                      styles.chip,
                      { borderColor: theme.warning, backgroundColor: theme.surface },
                      active && { backgroundColor: theme.warning },
                    ]}>
                    <ThemedText style={active ? { color: '#fff', fontWeight: '600' } : undefined}>
                      {option}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 24,
    paddingBottom: 60,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  email: {
    flex: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(128,128,128,0.2)',
  },
  settingLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  section: {
    gap: 4,
  },
  sectionHint: {
    opacity: 0.6,
    fontSize: 13,
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
