import React, { useState } from 'react';
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/contexts/AppContext';
import ToolCard from '@/components/ToolCard';
import { CATEGORIES, FEATURED_TOOL_IDS, getToolById, ToolCategory, TOOLS } from '@/constants/tools';

const ALL_CATEGORIES = Object.entries(CATEGORIES) as [ToolCategory, { label: string; color: string; icon: string }][];

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | null>(null);

  const featuredTools = FEATURED_TOOL_IDS.map(getToolById).filter(Boolean) as ReturnType<typeof getToolById>[];
  const displayedTools = selectedCategory
    ? TOOLS.filter((t) => t.category === selectedCategory)
    : TOOLS;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>AI Tools Hub</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            {TOOLS.length} AI-powered tools
          </Text>
        </View>
        <View style={[styles.headerIcon, { backgroundColor: colors.primary + '20' }]}>
          <Ionicons name="sparkles" size={22} color={colors.primary} />
        </View>
      </View>

      {/* Search shortcut */}
      <TouchableOpacity
        style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => router.push('/(tabs)/tools')}
        activeOpacity={0.8}
      >
        <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
        <Text style={[styles.searchPlaceholder, { color: colors.mutedForeground }]}>
          Search all tools...
        </Text>
      </TouchableOpacity>

      {/* Category filter */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
        <TouchableOpacity
          onPress={() => setSelectedCategory(null)}
          style={[
            styles.catChip,
            {
              backgroundColor: !selectedCategory ? colors.primary : colors.card,
              borderColor: !selectedCategory ? colors.primary : colors.border,
            },
          ]}
        >
          <Text style={[styles.catChipText, { color: !selectedCategory ? '#fff' : colors.foreground }]}>
            All ({TOOLS.length})
          </Text>
        </TouchableOpacity>
        {ALL_CATEGORIES.map(([key, cat]) => {
          const isActive = selectedCategory === key;
          const count = TOOLS.filter((t) => t.category === key).length;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => setSelectedCategory(isActive ? null : key)}
              style={[
                styles.catChip,
                {
                  backgroundColor: isActive ? cat.color : colors.card,
                  borderColor: isActive ? cat.color : colors.border,
                },
              ]}
            >
              <Ionicons name={cat.icon as any} size={14} color={isActive ? '#fff' : cat.color} />
              <Text style={[styles.catChipText, { color: isActive ? '#fff' : colors.foreground }]}>
                {cat.label} ({count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Featured or filtered tools */}
      {!selectedCategory && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Featured Tools</Text>
          <View style={styles.featuredGrid}>
            {featuredTools.map((tool) =>
              tool ? (
                <View key={tool.id} style={styles.featuredItem}>
                  <ToolCard
                    tool={tool}
                    onPress={() => router.push(`/tool/${tool.id}`)}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={() => toggleFavorite(tool.id)}
                  />
                </View>
              ) : null,
            )}
          </View>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>All Tools</Text>
        </>
      )}

      {selectedCategory && (
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          {CATEGORIES[selectedCategory].label}
        </Text>
      )}

      {/* Tools list */}
      <View style={styles.toolsList}>
        {displayedTools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            onPress={() => router.push(`/tool/${tool.id}`)}
            isFavorite={isFavorite(tool.id)}
            onToggleFavorite={() => toggleFavorite(tool.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  headerSub: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 24,
  },
  searchPlaceholder: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  catScroll: { marginBottom: 24 },
  catContent: { paddingHorizontal: 20, gap: 8 },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  featuredGrid: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 8,
  },
  featuredItem: { width: '100%' },
  toolsList: {
    paddingHorizontal: 20,
    gap: 10,
  },
});
