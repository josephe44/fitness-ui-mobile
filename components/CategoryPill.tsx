import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CategoryPillProps {
  label: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  isActive?: boolean;
  onPress: () => void;
}

export default function CategoryPill({
  label,
  iconName,
  isActive = false,
  onPress,
}: CategoryPillProps) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isActive ? styles.activeContainer : styles.inactiveContainer,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {iconName && (
        <View style={[styles.iconWrapper, isActive ? styles.activeIconWrapper : styles.inactiveIconWrapper]}>
          <Ionicons
            name={iconName}
            size={16}
            color={isActive ? '#000000' : '#FFFFFF'}
          />
        </View>
      )}
      <Text
        style={[
          styles.label,
          isActive ? styles.activeLabel : styles.inactiveLabel,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 20,
    paddingLeft: 6,
    paddingVertical: 6,
    borderRadius: 30,
    marginRight: 12,
  },
  activeContainer: {
    backgroundColor: '#FF9800', 
  },
  inactiveContainer: {
    backgroundColor: '#151515', // very dark background for inactive pills
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activeIconWrapper: {
    backgroundColor: '#FFFFFF',
  },
  inactiveIconWrapper: {
    backgroundColor: '#252525',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#FFFFFF',
  },
  inactiveLabel: {
    color: '#E0E0E0',
  },
});
