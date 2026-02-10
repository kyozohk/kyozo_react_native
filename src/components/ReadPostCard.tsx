import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

interface ReadPostCardProps {
  title: string;
  summary?: string;
  category: string;
  readTime: string;
  date?: string;
  imageUrl?: string;
  isPrivate?: boolean;
}

export function ReadPostCard({ title, summary, category, readTime, date, imageUrl, isPrivate }: ReadPostCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.innerContent}>
        {/* Category badge and metadata */}
        <View style={styles.metaRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <Text style={styles.metaText}>
            {readTime} {date ? `• ${date}` : ''}
          </Text>
          {isPrivate && (
            <View style={styles.privateBadge}>
              <Text style={styles.privateText}>Private</Text>
            </View>
          )}
        </View>

        {/* Image if present */}
        {imageUrl && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
          </View>
        )}

        {/* Title */}
        <Text style={styles.title} numberOfLines={3}>{title}</Text>

        {/* Summary */}
        {summary && (
          <Text style={styles.summary} numberOfLines={2}>{summary}</Text>
        )}

        {/* Read more */}
        <View style={styles.readMoreContainer}>
          <Text style={styles.readMoreText}>Read Full Article →</Text>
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
    backgroundColor: '#926B7F',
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
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    aspectRatio: 16 / 9,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#4b4848',
    letterSpacing: -0.5,
    fontFamily: 'System',
  },
  summary: {
    fontSize: 14,
    color: '#5a5a5a',
    lineHeight: 22,
  },
  readMoreContainer: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
  readMoreText: {
    color: '#504c4c',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.35,
  },
});
