import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface HeartData {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
}

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<HeartData[]>([]);

  const heartColors = ['#EF4444', '#EC4899', '#F472B6', '#FBBF24'];

  useEffect(() => {
    const createHeart = () => {
      const heart: HeartData = {
        id: Math.random(),
        x: Math.random() * width,
        y: height,
        size: Math.random() * 8 + 16,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
        speed: Math.random() * 2 + 1,
      };

      setHearts((prev) => [...prev, heart]);

      // Remove heart after animation
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== heart.id));
      }, 8000);
    };

    // Create hearts periodically
    const interval = setInterval(createHeart, 2000);

    // Create initial hearts
    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 1000);
    }

    return () => clearInterval(interval);
  }, []);

  // Animate hearts upward
  useEffect(() => {
    const animateHearts = () => {
      setHearts((prev) =>
        prev.map((heart) => ({
          ...heart,
          y: heart.y - heart.speed,
        }))
      );
    };

    const animation = setInterval(animateHearts, 50);
    return () => clearInterval(animation);
  }, []);

  const HeartItem: React.FC<{ heart: HeartData }> = ({ heart }) => {
    const scale = useSharedValue(1);

    useEffect(() => {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        false
      );
    }, [scale]);

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ scale: scale.value }],
      };
    });

    return (
      <Animated.View
        style={[
          styles.heartContainer,
          {
            left: heart.x,
            top: heart.y,
          },
          animatedStyle,
        ]}
      >
        <Text style={[styles.heart, { fontSize: heart.size, color: heart.color }]}>
          💕
        </Text>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {hearts.map((heart) => (
        <HeartItem key={heart.id} heart={heart} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  heartContainer: {
    position: 'absolute',
  },
  heart: {
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});

export default FloatingHearts;