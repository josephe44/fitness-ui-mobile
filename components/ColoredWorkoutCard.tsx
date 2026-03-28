import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

interface ColoredWorkoutCardProps {
  title: string;
  duration: string;
  type: string;
  typeDuration: string;
  exercises: string;
  imageUrl: string;
  backgroundColor: string;
  onPress?: () => void;
}

export default function ColoredWorkoutCard({
  title,
  duration,
  type,
  typeDuration,
  exercises,
  imageUrl,
  backgroundColor,
  onPress,
}: ColoredWorkoutCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.card, { backgroundColor }]}
      onPress={onPress}
    >
      {/* Title placed behind the image */}
      <Text style={styles.title}>{title}</Text>

      {/* Floating Image */}
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Bottom Right Details */}
      <View style={styles.bottomRightContainer}>
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{type}</Text>
          </View>
          <Text style={styles.typeDurationText}>{typeDuration}</Text>
        </View>

        <Text style={styles.exercisesText}>{exercises}</Text>
      </View>

      {/* Cutout Cut Circle hack */}
      <View style={styles.durationCircle}>
        <Text style={styles.durationValue}>{duration}</Text>
        <Text style={styles.durationUnit}>MIN</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 180,
    borderRadius: 32,
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden', 
  },
  title: {
    position: 'absolute',
    top: 32,
    left: 20,
    right: 60,
    fontSize: 22,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 0.5,
    zIndex: 1,
  },
  image: {
    position: 'absolute',
    left: -20, // push left to fit ropes
    bottom: -10,
    width: 220,
    height: 200,
    zIndex: 2, 
  },
  bottomRightContainer: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    alignItems: 'flex-start',
    zIndex: 3,
    maxWidth: '55%',
  },
  badgesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 13,
    color: '#222',
    fontWeight: '600',
  },
  typeDurationText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  exercisesText: {
    fontSize: 14,
    color: '#222',
    lineHeight: 20,
    fontWeight: '500',
  },
  durationCircle: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#EAEAEA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 6,
    borderColor: '#0A0A0A', // Dark screen background to create cutout illusion
    zIndex: 10,
  },
  durationValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000',
    lineHeight: 18,
  },
  durationUnit: {
    fontSize: 11,
    fontWeight: '500',
    color: '#333',
  },
});
