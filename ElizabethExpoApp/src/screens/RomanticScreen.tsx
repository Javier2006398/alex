import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import TulipGarden from '../components/TulipGarden';
import FloatingHearts from '../components/FloatingHearts';
import YouTubePlayer from '../components/YouTubePlayer';
import RomanticCard from '../components/RomanticCard';

const { width, height } = Dimensions.get('window');

const RomanticScreen: React.FC = () => {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  useEffect(() => {
    // Show message after animation
    const messageTimer = setTimeout(() => {
      setShowMessage(true);
    }, 2000);

    // Auto-play the romantic song after player is ready
    if (playerReady) {
      const musicTimer = setTimeout(() => {
        setAudioPlaying(true);
      }, 4000);
      return () => clearTimeout(musicTimer);
    }

    return () => clearTimeout(messageTimer);
  }, [playerReady]);

  const handlePlayerReady = () => {
    setPlayerReady(true);
  };

  const toggleMusic = () => {
    setAudioPlaying(!audioPlaying);
  };

  return (
    <LinearGradient
      colors={['#FEF7ED', '#FEF3C7', '#FED7AA']}
      style={styles.container}
    >
      {/* YouTube player for background music */}
      <YouTubePlayer
        videoId="cLMJis4SEtY"
        startTime={35}
        playing={audioPlaying}
        onReady={handlePlayerReady}
      />

      {/* Background music control */}
      <TouchableOpacity
        onPress={toggleMusic}
        style={styles.musicButton}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['rgba(251, 191, 36, 0.2)', 'rgba(251, 191, 36, 0.3)']}
          style={styles.musicButtonGradient}
        >
          <MaterialIcons
            name={audioPlaying ? 'volume-up' : 'volume-off'}
            size={20}
            color="#92400E"
          />
        </LinearGradient>
      </TouchableOpacity>

      {/* Floating hearts background */}
      <FloatingHearts />

      <View style={styles.content}>
        {/* Header with romantic message */}
        <View
          style={[
            styles.header,
            {
              opacity: showMessage ? 1 : 0,
              transform: [{ translateY: showMessage ? 0 : 40 }],
            },
          ]}
        >
          <Text style={styles.nameTitle}>Elizabeth</Text>

          <View style={styles.messageContainer}>
            <Text style={styles.heartIcon}>💕</Text>
            <Text style={styles.messageText}>Para ti mi person Green</Text>
            <Text style={styles.heartIcon}>💕</Text>
          </View>

          <Text style={styles.signature}>Con amor, Alex 💛</Text>

          {playerReady && (
            <Text style={styles.musicText}>
              🎵 Tu canción especial está sonando... 🎵
            </Text>
          )}
        </View>

        {/* Tulip garden */}
        <TulipGarden />

        {/* Romantic message card */}
        <RomanticCard showMessage={showMessage} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: height,
  },
  musicButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 50,
  },
  musicButtonGradient: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.5)',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  nameTitle: {
    fontSize: width > 400 ? 72 : 56,
    fontWeight: 'bold',
    color: '#D97706',
    textAlign: 'center',
    marginBottom: 20,
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 24,
    marginHorizontal: 8,
  },
  messageText: {
    fontSize: width > 400 ? 24 : 20,
    fontWeight: '600',
    color: '#92400E',
    textAlign: 'center',
  },
  signature: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#B45309',
    marginBottom: 8,
  },
  musicText: {
    fontSize: 14,
    color: '#D97706',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default RomanticScreen;