import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryPill from '@/components/CategoryPill';
import ColoredWorkoutCard from '@/components/ColoredWorkoutCard';

export default function WorkoutsScreen() {
  const [activeCategory, setActiveCategory] = useState('Strength');
  const categories = ['Strength', 'Focus', 'Full body', 'Cardio'];

  const workouts = [
    {
      id: '1',
      title: 'UPPER BODY WORKOUT',
      duration: '30',
      type: 'cardio',
      typeDuration: '10 seconds',
      exercises: 'Gouttes / Squads / Hamstring',
      imageUrl: 'https://pngimg.com/uploads/fitness/fitness_PNG196.png',
      backgroundColor: '#A29BFE', // Light Purple
    },
    {
      id: '2',
      title: 'LOWER BODY WORKOUT',
      duration: '30',
      type: 'cardio',
      typeDuration: '10 seconds',
      exercises: 'Gouttes / Squads / Hamstring',
      imageUrl: 'https://pngimg.com/uploads/fitness/fitness_PNG192.png',
      backgroundColor: '#55EFC4', // Light Green
    },
    {
      id: '3',
      title: 'FULL BODY WORKOUT',
      duration: '30',
      type: 'cardio',
      typeDuration: '10 seconds',
      exercises: 'Gouttes / Squads / Hamstring',
      imageUrl: 'https://pngimg.com/uploads/fitness/fitness_PNG186.png',
      backgroundColor: '#81ECEC', // Light Cyan
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workouts</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
          />
          <View style={styles.filterBtn}>
            <Ionicons name="options-outline" size={20} color="#FFF" />
          </View>
        </View>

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

        {/* Workout List */}
        <View style={styles.listContainer}>
          {workouts.map((workout) => (
            <ColoredWorkoutCard
              key={workout.id}
              title={workout.title}
              duration={workout.duration}
              type={workout.type}
              typeDuration={workout.typeDuration}
              exercises={workout.exercises}
              imageUrl={workout.imageUrl}
              backgroundColor={workout.backgroundColor}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  header: {
    alignItems: 'center',
    marginVertical: 10,
    marginBottom: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
    height: '100%',
  },
  filterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  listContainer: {
    flex: 1,
  },
});
