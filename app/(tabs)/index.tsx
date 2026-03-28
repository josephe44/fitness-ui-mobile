import CategoryPill from '@/components/CategoryPill';
import CircularProgress from '@/components/CircularProgress';
import WorkoutCard from '@/components/WorkoutCard';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('Strength');

  const categories = ['Strength', 'Focus', 'Full body'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&q=80' }} // Sample profile image
              style={styles.profileImage}
            />
            <View>
              <Text style={styles.greeting}>Hello asif</Text>
              <Text style={styles.subGreeting}>Grow your Health</Text>
            </View>
          </View>
          <View style={styles.notificationIcon}>
            <Ionicons name="notifications-outline" size={24} color="#FFF" />
          </View>
        </View>

        {/* Hero Section */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80' }} // Guy working out
          style={styles.heroCard}
          imageStyle={styles.heroBgImageStyle}
        >
          <LinearGradient
            colors={['#1E1D1B', 'rgba(30, 29, 27, 0.9)', 'rgba(30, 29, 27, 0.1)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.8, y: 0 }}
            style={styles.heroGradientOverlay}
          >
            {/* Progress Ring at Top Right */}
            <View style={styles.heroRingContainer}>
              <CircularProgress
                size={54}
                strokeWidth={4}
                progress={70}
                color="#FF9800"
                backgroundColor="rgba(255,152,0,0.2)"
              />
            </View>

            <View style={styles.heroContent}>
              <View style={styles.heroTextSection}>
                <Text style={styles.progressText}>Progress</Text>
                <Text style={styles.heroTitle}>Lower Body</Text>
                <Text style={styles.heroSubtitle}>Cardia 10 mins</Text>

                <View style={styles.caloriesContainer}>
                  <View style={styles.caloriesPill}>
                    <Text style={styles.caloriesValue}>500</Text>
                    <Text style={styles.caloriesUnit}>Calories</Text>
                  </View>
                  <View style={[styles.arrowIconWrapper, { transform: [{ rotate: '-45deg' }] }]}>
                    <Ionicons name="arrow-forward" size={18} color="#FF9B42" />
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          {categories.map((cat, index) => (
            <CategoryPill
              key={index}
              label={cat}
              iconName={cat === 'Strength' ? 'barbell' : (cat === 'Focus' ? 'flash' : 'flame')}
              isActive={activeCategory === cat}
              onPress={() => setActiveCategory(cat)}
            />
          ))}
        </ScrollView>

        {/* Task List */}
        <View style={styles.listContainer}>
          <WorkoutCard
            title="Full Body workout"
            tasks="24 Task"
            rating={4.5}
            imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
          />
          <WorkoutCard
            title="Push Up Challenges"
            tasks="12 Task"
            rating={4.8}
            imageUrl="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A09', // Deep dark brownish tint in design
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Space for bottom tab nav
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingRight: 30,
    paddingVertical: 6,
    paddingLeft: 6,
    borderRadius: 30,
  },
  profileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  greeting: {
    color: '#888',
    fontSize: 13,
    marginBottom: 2,
  },
  subGreeting: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    width: '100%',
    height: 220,
    backgroundColor: '#1E1D1B',
    borderRadius: 32,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#333',
    position: 'relative',
    overflow: 'hidden',
  },
  heroBgImageStyle: {
    borderRadius: 32,
    resizeMode: 'cover',
  },
  heroRingContainer: {
    position: 'absolute',
    top: 24,
    right: 24,
    zIndex: 10,
  },
  heroGradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  heroContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 24,
    zIndex: 3,
  },
  heroTextSection: {
    flex: 1,
    justifyContent: 'center',
  },
  progressText: {
    color: '#AAA',
    fontSize: 14,
    marginBottom: 6,
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    color: '#999',
    fontSize: 14,
    marginBottom: 24,
  },
  caloriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 'auto',
  },
  caloriesPill: {
    backgroundColor: '#FF9B42',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 28,
    alignItems: 'center',
  },
  caloriesValue: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  caloriesUnit: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  arrowIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#FF9B42',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  listContainer: {
    flex: 1,
  },
});
