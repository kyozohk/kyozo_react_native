import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // 2 columns with padding

interface Post {
  id: string;
  title: string;
  type: 'text' | 'image' | 'audio' | 'video';
  content: {
    text?: string;
    mediaUrls?: string[];
  };
  createdAt: any;
  communityHandle: string;
  visibility: string;
}

interface FeedCardProps {
  post: Post;
  onPress: (post: Post) => void;
}

function FeedCard({ post, onPress }: FeedCardProps) {
  const getReadTime = (text?: string) => {
    if (!text) return '1 min read';
    const minutes = Math.max(1, Math.ceil(text.length / 1000));
    return `${minutes} min read`;
  };

  const getPostDate = (createdAt: any) => {
    if (!createdAt?.toDate) return 'Dec 2024';
    return createdAt.toDate().toLocaleDateString('en-US', { 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const getCategoryColor = (type: string) => {
    switch (type) {
      case 'image': return '#433F36';
      case 'audio': return '#926B7F';
      case 'video': return '#23AF98';
      default: return '#433F36';
    }
  };

  const getImageUrl = () => {
    if (post.content.mediaUrls?.[0]) {
      return post.content.mediaUrls[0];
    }
    // Use placeholder images for different types
    switch (post.type) {
      case 'video':
        return 'https://picsum.photos/seed/video-placeholder/400/300';
      case 'audio':
        return 'https://picsum.photos/seed/audio-placeholder/400/300';
      default:
        return 'https://picsum.photos/seed/content-placeholder/400/300';
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(post)}
      activeOpacity={0.8}
    >
      {post.type === 'image' || post.type === 'video' ? (
        <Image source={{ uri: getImageUrl() }} style={styles.cardImage} />
      ) : (
        <View style={[styles.cardPlaceholder, { backgroundColor: getCategoryColor(post.type) }]}>
          <Text style={styles.placeholderIcon}>
            {post.type === 'audio' ? '🎧' : '📝'}
          </Text>
        </View>
      )}
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={[styles.category, { color: getCategoryColor(post.type) }]}>
            {post.type === 'image' ? 'Image' : post.type === 'text' ? 'Text' : post.type.toUpperCase()}
          </Text>
          <Text style={styles.date}>{getPostDate(post.createdAt)}</Text>
        </View>
        
        <Text style={styles.cardTitle} numberOfLines={2}>
          {post.title || 'Untitled'}
        </Text>
        
        {post.content.text && (
          <Text style={styles.cardSummary} numberOfLines={3}>
            {post.content.text}
          </Text>
        )}
        
        <Text style={styles.readTime}>{getReadTime(post.content.text)}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // For demo purposes, let's fetch from a specific community or all public posts
    // You can modify this to fetch from the user's communities
    const postsRef = collection(db, 'blogs');
    const publicQuery = query(
      postsRef,
      where('visibility', '==', 'public'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      publicQuery,
      (snapshot) => {
        const postsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Post[];
        
        setPosts(postsData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching posts:', error);
        setError('Failed to load feed');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handlePostPress = (post: Post) => {
    // For now, let's open the web version
    const url = `https://www.kyozo.com/${post.communityHandle}/${post.id}`;
    Linking.openURL(url).catch(err => 
      console.error('Failed to open URL:', err)
    );
  };

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#433F36" />
      <Text style={styles.loadingText}>Loading feed...</Text>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>No posts yet</Text>
      <Text style={styles.emptySubtitle}>
        Public posts from communities will appear here
      </Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Text style={styles.errorIcon}>⚠️</Text>
      <Text style={styles.errorTitle}>Something went wrong</Text>
      <Text style={styles.errorSubtitle}>{error}</Text>
    </View>
  );

  if (loading) {
    return renderLoadingState();
  }

  if (error) {
    return renderErrorState();
  }

  if (posts.length === 0) {
    return renderEmptyState();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wille Feed</Text>
        <Text style={styles.headerSubtitle}>Discover content from communities</Text>
      </View>

      <ScrollView 
        style={styles.feedContainer}
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.feedGrid}>
          {posts.map((post) => (
            <FeedCard
              key={post.id}
              post={post}
              onPress={handlePostPress}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  header: {
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(79,91,102,0.08)',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#433F36',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  feedContainer: {
    flex: 1,
  },
  feedContent: {
    padding: 12,
  },
  feedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#F5F1E8',
  },
  cardPlaceholder: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 32,
  },
  cardContent: {
    padding: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  date: {
    fontSize: 11,
    color: '#6b7280',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#433F36',
    marginBottom: 6,
    lineHeight: 20,
  },
  cardSummary: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  readTime: {
    fontSize: 11,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F1E8',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#433F36',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#433F36',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 40,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#433F36',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
