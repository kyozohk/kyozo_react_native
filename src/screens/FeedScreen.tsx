import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';
import { ReadPostCard } from '../components/ReadPostCard';
import { ListenPostCard } from '../components/ListenPostCard';
import { WatchPostCard } from '../components/WatchPostCard';

const logo = require('../assets/logo.png');

const COMMUNITY_HANDLE = 'willer';

interface Post {
  id: string;
  title?: string;
  type: 'text' | 'image' | 'audio' | 'video' | 'poll';
  content: {
    text?: string;
    mediaUrls?: string[];
    thumbnailUrl?: string;
    fileType?: string;
  };
  authorId: string;
  communityHandle: string;
  communityId?: string;
  likes: number;
  comments: number;
  createdAt: any;
  visibility: 'public' | 'private' | 'members-only';
}

export default function FeedScreen() {
  const { user, signOut } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [communityName, setCommunityName] = useState('Community');

  useEffect(() => {
    fetchCommunityName();
  }, []);

  useEffect(() => {
    const postsRef = collection(db, 'blogs');
    const publicQuery = query(
      postsRef,
      where('communityHandle', '==', COMMUNITY_HANDLE),
      where('visibility', '==', 'public'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      publicQuery,
      (snapshot) => {
        const postsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Post[];
        setPosts(postsData);
        setLoading(false);
        setRefreshing(false);
      },
      (error) => {
        console.error('Error fetching posts:', error);
        setLoading(false);
        setRefreshing(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const fetchCommunityName = async () => {
    try {
      const communitiesRef = collection(db, 'communities');
      const q = query(communitiesRef, where('handle', '==', COMMUNITY_HANDLE));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const data = snapshot.docs[0].data();
        setCommunityName(data.name || 'Community');
      }
    } catch (error) {
      console.error('Error fetching community:', error);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    // The onSnapshot listener will handle the refresh
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getReadTime = (text?: string) => {
    if (!text) return '1 min read';
    const minutes = Math.max(1, Math.ceil(text.length / 1000));
    return `${minutes} min read`;
  };

  const renderPost = ({ item }: { item: Post }) => {
    const postDate = formatDate(item.createdAt);
    const readTime = getReadTime(item.content?.text);

    switch (item.type) {
      case 'text':
      case 'image':
        return (
          <ReadPostCard
            title={item.title || 'Untitled'}
            summary={item.content.text}
            category={item.type === 'image' ? 'Image' : 'Text'}
            readTime={readTime}
            date={postDate}
            imageUrl={item.content.mediaUrls?.[0]}
            isPrivate={item.visibility === 'private'}
          />
        );
      case 'audio':
        return (
          <ListenPostCard
            title={item.title || 'Untitled Audio'}
            summary={item.content.text}
            category="Audio"
            duration="0:00"
            isPrivate={item.visibility === 'private'}
          />
        );
      case 'video':
        return (
          <WatchPostCard
            title={item.title || 'Untitled Video'}
            imageUrl={
              item.content.thumbnailUrl ||
              item.content.mediaUrls?.[0] ||
              'https://picsum.photos/seed/video-placeholder/800/600'
            }
            category="Video"
            isPrivate={item.visibility === 'private'}
          />
        );
      default:
        return null;
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
        <Text style={styles.headerTitle}>{communityName}</Text>
      </View>
      <TouchableOpacity onPress={signOut} style={styles.signOutButton}>
        <Ionicons name="log-out-outline" size={22} color="#93adae" />
      </TouchableOpacity>
    </View>
  );

  const renderSubheader = () => (
    <View style={styles.subheader}>
      <Text style={styles.feedTitle}>Feed</Text>
      <Text style={styles.feedSubtitle}>Latest posts from the community.</Text>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="newspaper-outline" size={48} color="#ccc" />
      <Text style={styles.emptyTitle}>No posts to display</Text>
      <Text style={styles.emptySubtitle}>
        There are no posts in this community yet.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        {renderHeader()}
        <View style={styles.loadingContent}>
          <ActivityIndicator size="large" color="#93adae" />
          <Text style={styles.loadingText}>Loading feed...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderSubheader}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#93adae"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8f4',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#faf8f4',
  },
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#999',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 12,
    backgroundColor: 'rgba(245,241,232,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(79,91,102,0.08)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerLogo: {
    width: 32,
    height: 32,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#93adae',
    letterSpacing: -1,
    fontFamily: Platform.OS === 'ios' ? 'DM Sans' : 'sans-serif',
  },
  signOutButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(147,173,174,0.1)',
  },
  subheader: {
    paddingBottom: 16,
  },
  feedTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4b4848',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  feedSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4b4848',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
