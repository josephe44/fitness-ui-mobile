import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface WorkoutCardProps {
  title: string;
  tasks: string;
  rating: number;
  imageUrl: string;
  onPress?: () => void;
}

export default function WorkoutCard({
  title,
  tasks,
  rating,
  imageUrl,
  onPress,
}: WorkoutCardProps) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.card}
        imageStyle={styles.imageStyle}
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        >
          <View style={styles.topSection}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{rating}</Text>
            </View>
          </View>
          
          <View style={styles.bottomSection}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.tasksText}>{tasks}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 240, // Increased height for the new look
    marginBottom: 20,
    borderRadius: 36, // Increased radius 
    overflow: 'hidden',
  },
  imageStyle: {
    borderRadius: 36,
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24, // increased padding radially
    borderRadius: 36,
  },
  topSection: {
    alignItems: 'flex-start',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)', // Glassmorphism look
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  ratingText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  bottomSection: {
    justifyContent: 'flex-end',
  },
  title: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  tasksText: {
    color: '#AAA',
    fontSize: 14,
    fontWeight: '500',
  },
});
