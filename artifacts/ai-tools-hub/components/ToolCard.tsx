import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { CATEGORIES, Tool } from '@/constants/tools';

type Props = {
  tool: Tool;
  onPress: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  compact?: boolean;
};

export default function ToolCard({ tool, onPress, isFavorite, onToggleFavorite, compact }: Props) {
  const colors = useColors();
  const cat = CATEGORIES[tool.category];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          ...(compact ? styles.compact : styles.full),
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: cat.color + '20' }]}>
        <Ionicons name={tool.icon as any} size={compact ? 20 : 24} color={cat.color} />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={[styles.name, { color: colors.foreground }]}
          numberOfLines={1}
        >
          {tool.name}
        </Text>
        {!compact && (
          <Text
            style={[styles.description, { color: colors.mutedForeground }]}
            numberOfLines={2}
          >
            {tool.description}
          </Text>
        )}
        <View style={[styles.badge, { backgroundColor: cat.color + '18' }]}>
          <Text style={[styles.badgeText, { color: cat.color }]}>{cat.label}</Text>
        </View>
      </View>
      {onToggleFavorite && (
        <TouchableOpacity onPress={onToggleFavorite} style={styles.favBtn} hitSlop={12}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#EF4444' : colors.mutedForeground}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  full: {
    padding: 14,
  },
  compact: {
    padding: 10,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: 'Inter_400Regular',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  favBtn: {
    padding: 4,
    flexShrink: 0,
  },
});
