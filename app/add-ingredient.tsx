import { router } from 'expo-router';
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
import { useFridge } from '@/contexts/fridge-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { addDays, formatDisplayDate, parseFRDateInput, todayISO } from '@/lib/date-utils';
import { UNITS, type Unit } from '@/types/ingredient';

const QUICK_OFFSETS = [
  { label: "Aujourd'hui", days: 0 },
  { label: '+3 jours', days: 3 },
  { label: '+1 semaine', days: 7 },
  { label: '+2 semaines', days: 14 },
];

export default function AddIngredientScreen() {
  const { addIngredient } = useFridge();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState<Unit>('pièce(s)');
  const [dateInput, setDateInput] = useState(formatDisplayDate(addDays(todayISO(), 3)));

  function handleQuickDate(days: number) {
    setDateInput(formatDisplayDate(addDays(todayISO(), days)));
  }

  function handleSubmit() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Nom manquant', "Merci d'indiquer le nom de l'ingrédient.");
      return;
    }

    const parsedQuantity = Number(quantity.replace(',', '.'));
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      Alert.alert('Quantité invalide', "Merci d'indiquer une quantité valide.");
      return;
    }

    const expiryDate = parseFRDateInput(dateInput);
    if (!expiryDate) {
      Alert.alert('Date invalide', "Merci d'indiquer une date au format JJ/MM/AAAA.");
      return;
    }

    addIngredient({ name: trimmedName, quantity: parsedQuantity, unit, expiryDate });
    router.back();
  }

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Nom</ThemedText>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Ex: Tomates"
              placeholderTextColor={theme.icon}
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Quantité</ThemedText>
            <TextInput
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="decimal-pad"
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Unité</ThemedText>
            <View style={styles.chips}>
              {UNITS.map((u) => (
                <Pressable
                  key={u}
                  onPress={() => setUnit(u)}
                  style={[
                    styles.chip,
                    { borderColor: theme.primary, backgroundColor: theme.surface },
                    unit === u && { backgroundColor: theme.primary },
                  ]}>
                  <ThemedText style={unit === u ? { color: theme.onPrimary, fontWeight: '600' } : undefined}>
                    {u}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Date de péremption</ThemedText>
            <TextInput
              value={dateInput}
              onChangeText={setDateInput}
              placeholder="JJ/MM/AAAA"
              placeholderTextColor={theme.icon}
              keyboardType="numbers-and-punctuation"
              style={[
                styles.input,
                { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface },
              ]}
            />
            <View style={styles.chips}>
              {QUICK_OFFSETS.map((option) => (
                <Pressable
                  key={option.label}
                  onPress={() => handleQuickDate(option.days)}
                  style={[styles.chip, { borderColor: theme.primary, backgroundColor: theme.surface }]}>
                  <ThemedText>{option.label}</ThemedText>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable
            style={[styles.submit, { backgroundColor: theme.primary }]}
            onPress={handleSubmit}>
            <ThemedText style={[styles.submitText, { color: theme.onPrimary }]}>
              Ajouter au frigo
            </ThemedText>
          </Pressable>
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
    paddingBottom: 60,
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
  submit: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    fontWeight: '700',
    fontSize: 16,
  },
});
