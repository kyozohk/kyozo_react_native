import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../config/theme';

const PLAY_AREAS = [
  {
    name: 'Lohas Park',
    location: 'Tseung Kwan O, New Territories',
    distance: '1.2 km',
    features: ['Dog Run Area', 'Water Station', 'Shaded Seating'],
    rating: 4.8,
    popular: true,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Tamar Park',
    location: 'Admiralty, Hong Kong Island',
    distance: '2.5 km',
    features: ['Waterfront Views', 'Large Open Space', 'Pet Friendly'],
    rating: 4.5,
    popular: false,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Kai Tak Runway Park',
    location: 'Kowloon City, Kowloon',
    distance: '3.1 km',
    features: ['Long Walking Path', 'Victoria Harbour View', 'Pet Events'],
    rating: 4.7,
    popular: true,
    image: 'https://images.unsplash.com/photo-1587502536575-6dfba0a6e017?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Sai Kung Waterfront Park',
    location: 'Sai Kung, New Territories',
    distance: '8.5 km',
    features: ['Seafront Promenade', 'Dog Beach Access', 'Weekend Markets'],
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&q=80&w=600',
  },
];

export default function CommunityScreen() {
  const openDirections = (name: string, location: string) => {
    const query = encodeURIComponent(`${name} ${location}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pet Social</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Upcoming Meetup */}
        <View style={styles.meetupCard}>
          <Text style={styles.meetupTitle}>Upcoming Meetup</Text>
          <Text style={styles.meetupDesc}>Central Park Paws Run - Tomorrow, 2 PM</Text>
          <TouchableOpacity style={styles.meetupButton} activeOpacity={0.8}>
            <Text style={styles.meetupButtonText}>Join 12 Others</Text>
          </TouchableOpacity>
        </View>

        {/* Nearby Friends */}
        <View style={styles.friendsCard}>
          <View style={styles.friendsIcon}>
            <Ionicons name="people" size={24} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.friendsTitle}>Nearby Friends</Text>
            <Text style={styles.friendsSub}>8 Pets within 1 mile</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#FFD0E0" />
        </View>

        {/* Nearby Play Areas */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Play Areas</Text>
          <View style={styles.parksBadge}>
            <Text style={styles.parksText}>{PLAY_AREAS.length} Parks</Text>
          </View>
        </View>

        {PLAY_AREAS.map((park, i) => (
          <View key={i} style={styles.parkCard}>
            <View style={styles.parkImageContainer}>
              <Image source={{ uri: park.image }} style={styles.parkImage} />
              <View style={styles.parkImageOverlay} />
              {park.popular && (
                <View style={styles.popularBadge}>
                  <Ionicons name="heart" size={10} color="#fff" />
                  <Text style={styles.popularText}>Popular</Text>
                </View>
              )}
              <View style={styles.parkImageInfo}>
                <Text style={styles.parkName}>{park.name}</Text>
                <View style={styles.parkLocationRow}>
                  <Ionicons name="location" size={12} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.parkLocation}>{park.location}</Text>
                </View>
              </View>
            </View>
            <View style={styles.parkDetails}>
              <View style={styles.parkStatsRow}>
                <View style={styles.parkStat}>
                  <Ionicons name="paw" size={14} color={COLORS.primary} />
                  <Text style={styles.parkStatText}>{park.distance} away</Text>
                </View>
                <View style={styles.parkStat}>
                  <Ionicons name="heart" size={14} color="#F43F5E" />
                  <Text style={styles.parkStatText}>{park.rating}</Text>
                </View>
              </View>
              <View style={styles.featuresRow}>
                {park.features.map((feature, j) => (
                  <View key={j} style={styles.featureBadge}>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={styles.directionsButton}
                onPress={() => openDirections(park.name, park.location)}
                activeOpacity={0.8}
              >
                <Ionicons name="navigate" size={14} color="#fff" />
                <Text style={styles.directionsText}>Get Directions</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5F7' },
  header: { paddingHorizontal: SPACING.lg, paddingVertical: 12 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: COLORS.primary },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: SPACING.lg, paddingTop: 8 },
  meetupCard: {
    backgroundColor: COLORS.primary, borderRadius: 24, padding: 20, marginBottom: 12,
  },
  meetupTitle: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 4 },
  meetupDesc: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.9)', marginBottom: 16 },
  meetupButton: {
    backgroundColor: '#fff', borderRadius: 16, paddingVertical: 12, alignItems: 'center',
  },
  meetupButtonText: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  friendsCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#fff', borderRadius: 24, padding: 16, marginBottom: 20,
    borderWidth: 1, borderColor: 'rgba(255,192,203,0.3)',
  },
  friendsIcon: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF0F5',
    alignItems: 'center', justifyContent: 'center',
  },
  friendsTitle: { fontSize: 14, fontWeight: '800', color: '#1C1C1E' },
  friendsSub: { fontSize: 10, fontWeight: '700', color: COLORS.gray, textTransform: 'uppercase' },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1C1C1E' },
  parksBadge: {
    backgroundColor: '#FFF0F5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12,
  },
  parksText: { fontSize: 10, fontWeight: '800', color: COLORS.primary },
  parkCard: {
    backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', marginBottom: 16,
    borderWidth: 1, borderColor: 'rgba(255,192,203,0.3)',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  parkImageContainer: { height: 160, position: 'relative' },
  parkImage: { width: '100%', height: '100%' },
  parkImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  popularBadge: {
    position: 'absolute', top: 12, right: 12,
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#F43F5E', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12,
  },
  popularText: { fontSize: 10, fontWeight: '800', color: '#fff', textTransform: 'uppercase' },
  parkImageInfo: { position: 'absolute', bottom: 12, left: 12, right: 12 },
  parkName: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 4 },
  parkLocationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  parkLocation: { fontSize: 12, fontWeight: '500', color: 'rgba(255,255,255,0.9)' },
  parkDetails: { padding: 16 },
  parkStatsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  parkStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  parkStatText: { fontSize: 13, fontWeight: '800', color: '#1C1C1E' },
  featuresRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  featureBadge: {
    backgroundColor: '#ECFDF5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
    borderWidth: 1, borderColor: '#D1FAE5',
  },
  featureText: { fontSize: 10, fontWeight: '800', color: '#059669', textTransform: 'uppercase' },
  directionsButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: COLORS.primary, borderRadius: 16, paddingVertical: 12,
  },
  directionsText: { fontSize: 12, fontWeight: '800', color: '#fff', textTransform: 'uppercase', letterSpacing: 0.5 },
});
