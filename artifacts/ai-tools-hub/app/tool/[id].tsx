import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Share } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/contexts/AppContext';
import { useGenerate } from '@/hooks/useGenerate';
import { CATEGORIES, getToolById } from '@/constants/tools';

export default function ToolScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tool = getToolById(id);
  const colors = useColors();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite, addHistory } = useApp();
  const { text, isLoading, error, generate, reset } = useGenerate();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const scrollRef = useRef<ScrollView>(null);
  const isDark = useColorScheme() === 'dark';

  useEffect(() => {
    if (tool) {
      navigation.setOptions({
        title: tool.name,
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.foreground,
        headerRight: () => (
          <TouchableOpacity
            onPress={() => {
              toggleFavorite(tool.id);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
            style={{ marginRight: Platform.OS === 'web' ? 8 : 0 }}
          >
            <Ionicons
              name={isFavorite(tool.id) ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite(tool.id) ? '#EF4444' : colors.foreground}
            />
          </TouchableOpacity>
        ),
      });
    }
  }, [tool, colors, isFavorite]);

  if (!tool) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Tool not found</Text>
      </View>
    );
  }

  const cat = CATEGORIES[tool.category];

  const canGenerate = tool.inputs
    .filter((i) => i.required)
    .every((i) => (inputs[i.id] ?? '').trim().length > 0);

  const handleGenerate = async () => {
    if (!canGenerate || isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    reset();

    // Build the user message from inputs
    const userParts = tool.inputs
      .map((inp) => {
        const val = (inputs[inp.id] ?? '').trim();
        return val ? `${inp.label}: ${val}` : null;
      })
      .filter(Boolean)
      .join('\n');

    const result = await generate([
      { role: 'system', content: tool.systemPrompt },
      { role: 'user', content: userParts },
    ]);

    if (result) {
      addHistory({
        toolId: tool.id,
        toolName: tool.name,
        inputs,
        output: result,
      });
      // scroll to result
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 300);
    }
  };

  const handleCopy = async () => {
    if (!text) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await Share.share({ message: text });
  };

  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 16);

  return (
    <ScrollView
      ref={scrollRef}
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 24 }]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Tool info card */}
      <View style={[styles.infoCard, { backgroundColor: cat.color + '15', borderColor: cat.color + '40' }]}>
        <View style={[styles.toolIconWrap, { backgroundColor: cat.color + '25' }]}>
          <Ionicons name={tool.icon as any} size={28} color={cat.color} />
        </View>
        <View style={styles.toolInfo}>
          <View style={[styles.catBadge, { backgroundColor: cat.color + '20' }]}>
            <Text style={[styles.catBadgeText, { color: cat.color }]}>{cat.label}</Text>
          </View>
          <Text style={[styles.toolDescription, { color: colors.foreground }]}>{tool.description}</Text>
        </View>
      </View>

      {/* Input fields */}
      <View style={styles.form}>
        {tool.inputs.map((inp) => (
          <View key={inp.id} style={styles.field}>
            <View style={styles.fieldLabel}>
              <Text style={[styles.label, { color: colors.foreground }]}>{inp.label}</Text>
              {inp.required && (
                <Text style={[styles.required, { color: colors.primary }]}>*</Text>
              )}
            </View>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.input,
                  color: colors.foreground,
                  borderColor: colors.border,
                  height: inp.multiline ? 100 : 48,
                  textAlignVertical: inp.multiline ? 'top' : 'center',
                  paddingTop: inp.multiline ? 12 : 0,
                },
              ]}
              placeholder={inp.placeholder}
              placeholderTextColor={colors.mutedForeground}
              value={inputs[inp.id] ?? ''}
              onChangeText={(v) => setInputs((prev) => ({ ...prev, [inp.id]: v }))}
              multiline={inp.multiline}
              numberOfLines={inp.multiline ? 4 : 1}
              returnKeyType={inp.multiline ? 'default' : 'next'}
            />
          </View>
        ))}
      </View>

      {/* Generate button */}
      <TouchableOpacity
        onPress={handleGenerate}
        disabled={!canGenerate || isLoading}
        activeOpacity={0.8}
        style={[
          styles.generateBtn,
          {
            backgroundColor: canGenerate && !isLoading ? colors.primary : colors.muted,
          },
        ]}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Ionicons name="sparkles" size={18} color={canGenerate ? '#fff' : colors.mutedForeground} />
        )}
        <Text
          style={[
            styles.generateText,
            { color: canGenerate && !isLoading ? '#fff' : colors.mutedForeground },
          ]}
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </Text>
      </TouchableOpacity>

      {/* Error state */}
      {error && (
        <View style={[styles.errorBox, { backgroundColor: '#FEF2F2', borderColor: '#FECACA' }]}>
          <Ionicons name="alert-circle-outline" size={18} color="#EF4444" />
          <Text style={[styles.errorText, { color: '#DC2626' }]}>{error}</Text>
        </View>
      )}

      {/* Result */}
      {(text || isLoading) && (
        <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.resultHeader}>
            <View style={styles.resultLabelRow}>
              <View style={[styles.resultDot, { backgroundColor: isLoading ? colors.primary : '#10B981' }]} />
              <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>
                {isLoading ? 'Generating...' : 'Result'}
              </Text>
            </View>
            {text.length > 0 && (
              <TouchableOpacity onPress={handleCopy} style={styles.copyBtn} hitSlop={8}>
                <Ionicons name="copy-outline" size={18} color={colors.primary} />
                <Text style={[styles.copyText, { color: colors.primary }]}>Copy</Text>
              </TouchableOpacity>
            )}
          </View>
          <Text style={[styles.resultText, { color: colors.foreground }]}>{text}</Text>
          {isLoading && (
            <View style={[styles.cursor, { backgroundColor: colors.primary }]} />
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, gap: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  toolIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  toolInfo: { flex: 1, gap: 8 },
  catBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  catBadgeText: { fontSize: 12, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  toolDescription: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter_400Regular',
  },
  form: { gap: 14 },
  field: { gap: 6 },
  fieldLabel: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  label: { fontSize: 14, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  required: { fontSize: 16, fontWeight: '700', lineHeight: 18 },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 14,
  },
  generateText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  errorText: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular' },
  resultCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  resultDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  resultLabel: { fontSize: 13, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  copyBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  copyText: { fontSize: 13, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  resultText: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: 'Inter_400Regular',
  },
  cursor: {
    width: 2,
    height: 18,
    borderRadius: 1,
    marginTop: 4,
  },
});
