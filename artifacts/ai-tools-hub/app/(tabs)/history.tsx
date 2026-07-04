import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Share } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useApp, HistoryItem } from '@/contexts/AppContext';
import EmptyState from '@/components/EmptyState';
import { CATEGORIES, getToolById } from '@/constants/tools';

function formatRelativeTime(ts: number) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function HistoryCard({
  item,
  onDelete,
  onPress,
}: {
  item: HistoryItem;
  onDelete: () => void;
  onPress: () => void;
}) {
  const colors = useColors();
  const tool = getToolById(item.toolId);
  const cat = tool ? CATEGORIES[tool.category] : null;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.histCard, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.histCardTop}>
        <View style={styles.histMeta}>
          {cat && (
            <View style={[styles.histBadge, { backgroundColor: cat.color + '18' }]}>
              <Ionicons name={cat.icon as any} size={12} color={cat.color} />
              <Text style={[styles.histBadgeText, { color: cat.color }]}>{cat.label}</Text>
            </View>
          )}
          <Text style={[styles.histTime, { color: colors.mutedForeground }]}>
            {formatRelativeTime(item.createdAt)}
          </Text>
        </View>
        <TouchableOpacity onPress={onDelete} hitSlop={10}>
          <Ionicons name="trash-outline" size={18} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>
      <Text style={[styles.histToolName, { color: colors.foreground }]}>{item.toolName}</Text>
      <Text style={[styles.histPreview, { color: colors.mutedForeground }]} numberOfLines={3}>
        {item.output}
      </Text>
    </TouchableOpacity>
  );
}

export default function HistoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { history, deleteHistory, clearHistory } = useApp();
  const [selected, setSelected] = useState<HistoryItem | null>(null);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 80);

  const handleClearAll = () => {
    Alert.alert('Clear History', 'Delete all history items?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearHistory },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={history}
        keyExtractor={(h) => h.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.list,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 16 },
          history.length === 0 && styles.emptyList,
        ]}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={[styles.title, { color: colors.foreground }]}>History</Text>
            {history.length > 0 && (
              <TouchableOpacity onPress={handleClearAll} hitSlop={8}>
                <Text style={[styles.clearText, { color: colors.destructive }]}>Clear all</Text>
              </TouchableOpacity>
            )}
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <EmptyState
            icon="time-outline"
            title="No history yet"
            subtitle="Your AI-generated outputs will appear here after you use a tool."
          />
        }
        renderItem={({ item }) => (
          <HistoryCard
            item={item}
            onDelete={() => deleteHistory(item.id)}
            onPress={() => setSelected(item)}
          />
        )}
      />

      {/* Detail Modal */}
      <Modal visible={!!selected} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setSelected(null)}>
        {selected && (
          <View style={[styles.modal, { backgroundColor: colors.background }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <TouchableOpacity onPress={() => setSelected(null)} hitSlop={8}>
                <Ionicons name="close" size={24} color={colors.foreground} />
              </TouchableOpacity>
              <Text style={[styles.modalTitle, { color: colors.foreground }]} numberOfLines={1}>
                {selected.toolName}
              </Text>
              <TouchableOpacity
                onPress={async () => {
                  await Share.share({ message: selected.output });
                }}
                hitSlop={8}
              >
                <Ionicons name="copy-outline" size={22} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalContent}
              showsVerticalScrollIndicator={false}
            >
              <Text style={[styles.modalOutput, { color: colors.foreground }]}>{selected.output}</Text>
            </ScrollView>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingHorizontal: 20 },
  emptyList: { flex: 1 },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  histCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  histCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  histMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  histBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  histBadgeText: { fontSize: 11, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  histTime: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  histToolName: { fontSize: 15, fontWeight: '600', fontFamily: 'Inter_600SemiBold' },
  histPreview: { fontSize: 13, lineHeight: 19, fontFamily: 'Inter_400Regular' },
  modal: { flex: 1 },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    marginHorizontal: 12,
  },
  modalScroll: { flex: 1 },
  modalContent: { padding: 20, paddingBottom: 40 },
  modalOutput: { fontSize: 15, lineHeight: 24, fontFamily: 'Inter_400Regular' },
});
