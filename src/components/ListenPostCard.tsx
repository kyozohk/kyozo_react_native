import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ListenPostCardProps {
  title: string;
  summary?: string;
  category: string;
  duration: string;
  isPrivate?: boolean;
}

export function ListenPostCard({ title, summary, category, duration, isPrivate }: ListenPostCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.innerContent}>
        {/* Category badge and metadata */}
        <View style={styles.metaRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <Text style={styles.metaText}>Listen • {duration}</Text>
          {isPrivate && (
            <View style={styles.privateBadge}>
              <Text style={styles.privateText}>Private</Text>
            </View>
          )}
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={3}>{title}</Text>

        {/* Summary */}
        {summary && (
          <Text style={styles.summary} numberOfLines={2}>{summary}</Text>
        )}

        {/* Playback controls */}
        <View style={styles.playbackRow}>
          <TouchableOpacity style={styles.playButton}>
            <Ionicons name="play" size={20} color="#fff" style={{ marginLeft: 2 }} />
          </TouchableOpacity>
          {/* Waveform placeholder */}
          <View style={styles.waveformContainer}>
            {Array.from({ length: 30 }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.waveformBar,
                  { height: 8 + Math.random() * 20 },
                ]}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgb(245, 241, 232)',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 16,
  },
  innerContent: {
    padding: 20,
    gap: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  categoryBadge: {
    backgroundColor: '#6E94B1',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  categoryText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metaText: {
    color: '#999',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  privateBadge: {
    backgroundColor: '#FEE2E2',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  privateText: {
    color: '#DC2626',
    fontSize: 10,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#4b4848',
    letterSpacing: -0.5,
  },
  summary: {
    fontSize: 14,
    color: '#5a5a5a',
    lineHeight: 22,
  },
  playbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6E94B1',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  waveformContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    height: 36,
  },
  waveformBar: {
    width: 3,
    backgroundColor: '#6E94B1',
    borderRadius: 2,
    opacity: 0.5,
  },
});
