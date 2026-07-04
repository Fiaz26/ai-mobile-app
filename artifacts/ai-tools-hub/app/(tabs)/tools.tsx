import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useApp } from '@/contexts/AppContext';
import ToolCard from '@/components/ToolCard';
import EmptyState from '@/components/EmptyState';
import { CATEGORIES, Tool, ToolCategory, TOOLS } from '@/constants/tools';

const ALL_CATS = Object.entries(CATEGORIES) as [ToolCategory, { label: string; color: string; icon: string }][];

export default function ToolsScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useApp();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ToolCategory | null>(null);

  const filtered = useMemo(() => {
    let list = TOOLS;
    if (activeCategory) list = list.filter((t) => t.category === activeCategory);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          CATEGORIES[t.category].label.toLowerCase().includes(q),
      );
    }
    return list;
  }, [query, activeCategory]);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topSection, { paddingTop: topPad + 16 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>All Tools</Text>
        {/* Search */}
        <View style={[styles.searchRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search tools..."
            placeholderTextColor={colors.mutedForeground}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>

        {/* Category chips */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[null, ...ALL_CATS.map(([k]) => k)] as (ToolCategory | null)[]}
          keyExtractor={(item) => item ?? 'all'}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => {
            const isAll = item === null;
            const isActive = activeCategory === item;
            const cat = item ? CATEGORIES[item] : null;
            const count = item ? TOOLS.filter((t) => t.category === item).length : TOOLS.length;
            return (
              <TouchableOpacity
                onPress={() => setActiveCategory(isActive && !isAll ? null : item)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isActive || (isAll && !activeCategory)
                      ? (cat?.color ?? colors.primary)
                      : colors.card,
                    borderColor: isActive || (isAll && !activeCategory)
                      ? (cat?.color ?? colors.primary)
                      : colors.border,
                  },
                ]}
              >
                {cat && (
                  <Ionicons
                    name={cat.icon as any}
                    size={13}
                    color={isActive ? '#fff' : cat.color}
                  />
                )}
                <Text
                  style={[
                    styles.chipText,
                    {
                      color:
                        isActive || (isAll && !activeCategory)
                          ? '#fff'
                          : colors.foreground,
                    },
                  ]}
                >
                  {isAll ? `All (${count})` : `${CATEGORIES[item!].label} (${count})`}
                </Text>
              </TouchableOpacity>
            );
          }}
          style={styles.chipList}
        />
      </View>

      {/* Results */}
      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        contentContainerStyle={[styles.list, { paddingBottom: bottomPad + 16 }]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No tools found"
            subtitle={`Try a different search term or category`}
          />
        }
        renderItem={({ item }) => (
          <ToolCard
            tool={item}
            onPress={() => router.push(`/tool/${item.id}`)}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topSection: { paddingHorizontal: 20, gap: 12, paddingBottom: 8 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
    marginBottom: 4,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  chipList: { marginHorizontal: -20 },
  chips: { paddingHorizontal: 20, gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  list: { paddingHorizontal: 20, paddingTop: 12 },
  separator: { height: 10 },
});
