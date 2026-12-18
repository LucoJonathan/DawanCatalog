import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { fetchTrainings } from '../api/trainingsApi';

/**
 * Affiche le catalogue des formations Dawan sans cache local.
 * @param {object} props
 * @param {(slug: string, item: object) => void} props.onSelectTraining
 */
export function TrainingsListScreen({ onSelectTraining }) {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadTrainings(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      const items = await fetchTrainings();
      setTrainings(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les formations.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadTrainings(false);
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Chargement du catalogue...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={() => loadTrainings(false)}>
          <Text style={styles.retryLabel}>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={trainings}
      keyExtractor={(item, index) => String(item?.slug ?? item?.id ?? index)}
      contentContainerStyle={styles.list}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => loadTrainings(true)} />
      }
      ListEmptyComponent={
        <Text style={styles.muted}>Aucune formation disponible pour le moment.</Text>
      }
      renderItem={({ item }) => {
        const title = item?.title ?? item?.name ?? 'Formation sans titre';
        const slug = item?.slug ?? '';
        const duration = item?.duration ? `${item.duration} h` : null;

        return (
          <Pressable
            style={styles.card}
            disabled={!slug}
            onPress={() => onSelectTraining?.(slug, item)}
          >
            <Text style={styles.title}>{title}</Text>
            {duration ? <Text style={styles.meta}>Durée : {duration}</Text> : null}
            <Text style={styles.link}>{slug ? 'Voir le détail →' : 'Slug indisponible'}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  meta: {
    fontSize: 13,
    color: '#475569',
  },
  link: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
  },
  muted: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 14,
    color: '#b91c1c',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryLabel: {
    color: '#ffffff',
    fontWeight: '600',
  },
});