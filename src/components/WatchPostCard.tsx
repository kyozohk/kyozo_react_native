import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WatchPostCardProps {
  title: string;
  imageUrl: string;
  category: string;
  isPrivate?: boolean;
}

export function WatchPostCard({ title, imageUrl, category, isPrivate }: WatchPostCardProps) {
  return (
    <View style={styles.card}>
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        {/* Dark overlay */}
        <View style={styles.overlay} />

        <View style={styles.content}>
          {/* Top row */}
          <View style={styles.topRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>Watch</Text>
            </View>
            {isPrivate && (
              <View style={styles.privateBadge}>
                <Ionicons name="lock-closed" size={14} color="#fff" />
              </View>
            )}
          </View>

          {/* Bottom content */}
          <View style={styles.bottomContent}>
            <Text style={styles.title} numberOfLines={3}>{title}</Text>

            <View style={styles.playRow}>
              <TouchableOpacity style={styles.playButton}>
                <Ionicons name="play" size={20} color="#000" style={{ marginLeft: 2 }} />
              </TouchableOpacity>
              <View style={styles.progressContainer}>
                <Text style={styles.timeText}>0:00 / 0:00</Text>
                <View style={styles.progressBar}>
                  <View style={styles.progressFill} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 16,
    minHeight: 280,
  },
  background: {
    flex: 1,
    minHeight: 280,
  },
  backgroundImage: {
    borderRadius: 24,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  categoryBadge: {
    backgroundColor: '#F0C679',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    color: '#000',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  privateBadge: {
    backgroundColor: '#DC2626',
    borderRadius: 20,
    padding: 8,
  },
  bottomContent: {
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -0.5,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  playRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0C679',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    flex: 1,
    gap: 4,
  },
  timeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    width: '0%',
    height: '100%',
    backgroundColor: '#F0C679',
    borderRadius: 3,
  },
});
