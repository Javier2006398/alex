import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface RomanticCardProps {
  showMessage: boolean;
}

const RomanticCard: React.FC<RomanticCardProps> = ({ showMessage }) => {
  return (
    <View
      style={[
        styles.cardContainer,
        {
          opacity: showMessage ? 1 : 0,
          transform: [{ translateY: showMessage ? 0 : 40 }],
        },
      ]}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)']}
        style={styles.card}
      >
        <View style={styles.cardContent}>
          <MaterialIcons name="music-note" size={32} color="#D97706" style={styles.musicIcon} />

          <Text style={styles.cardTitle}>
            🎵 Una canción especial para ti 🎵
          </Text>

          <Text style={styles.songTitle}>
            "Mark Ambor - Belong Together"
          </Text>

          <Text style={styles.cardDescription}>
            Reproduce esta canción mientras ves los tulipanes bailar 💛
          </Text>

          <View style={styles.loveContainer}>
            <Text style={styles.heartEmoji}>💕</Text>
            <Text style={styles.loveText}>Hecho con amor</Text>
            <Text style={styles.heartEmoji}>💕</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginTop: 40,
    maxWidth: width - 40,
  },
  card: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.5)',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  cardContent: {
    alignItems: 'center',
  },
  musicIcon: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    textAlign: 'center',
    marginBottom: 12,
  },
  songTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#B45309',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#D97706',
    textAlign: 'center',
    marginBottom: 16,
  },
  loveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heartEmoji: {
    fontSize: 20,
    marginHorizontal: 8,
  },
  loveText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#B45309',
  },
});

export default RomanticCard;