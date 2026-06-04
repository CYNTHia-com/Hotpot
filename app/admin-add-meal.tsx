import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ScreenHeader } from '../components/ScreenHeader';
import { Field } from './(auth)/login';
import { CATEGORIES } from '../data/menu';
import { useAdmin } from '../context/AdminContext';
import { createMenuItem } from '../lib/api/admin';

export default function AddMeal() {
  const c = useColors();
  const router = useRouter();
  const { addMeal } = useAdmin();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const priceNum = parseInt(price.replace(/[^\d]/g, ''), 10);
  const canSubmit = name.trim().length > 1 && priceNum > 0 && !saving;

  const submit = async () => {
    if (!canSubmit) return;
    setSaving(true);
    // Optimistic local update so it works offline / in the demo immediately.
    addMeal({ name: name.trim(), price: priceNum, category, description: description.trim() });
    // Best-effort backend write (needs admin token + backend online).
    try {
      await createMenuItem({ name: name.trim(), price: priceNum, description: description.trim(), category });
    } catch {
      // ignore — local state already reflects the new meal
    }
    setSaving(false);
    Alert.alert('Meal added', `"${name.trim()}" was added to the menu.`, [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title="Add Meal" />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.form}>
            <Field label="Meal name">
              <Input placeholder="e.g. Pepperoni Pizza" value={name} onChangeText={setName} />
            </Field>
            <Field label="Price (RWF)">
              <Input placeholder="11000" keyboardType="number-pad" value={price} onChangeText={setPrice} />
            </Field>
            <Field label="Category">
              <View style={styles.chips}>
                {CATEGORIES.map((cat) => {
                  const on = category === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      onPress={() => setCategory(cat.id)}
                      style={[styles.chip, { backgroundColor: on ? c.red : c.card, borderColor: on ? c.red : c.border }]}
                      activeOpacity={0.85}
                    >
                      <AppText variant="caption" color={on ? c.onBrand : c.textBrown}>{cat.name}</AppText>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Field>
            <Field label="Description">
              <Input placeholder="Short description" value={description} onChangeText={setDescription} multiline style={styles.multiline} />
            </Field>
          </View>

          <Button label="Add Meal" icon="material-symbols:add-rounded" onPress={submit} disabled={!canSubmit} loading={saving} style={{ marginTop: spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl },
  form: { gap: spacing.lg },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: 999, borderWidth: 1 },
  multiline: { minHeight: 72, textAlignVertical: 'top' },
});
