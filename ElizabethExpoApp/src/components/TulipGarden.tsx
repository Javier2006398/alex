import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface TulipData {
  id: number;
  image: string;
  x: number;
  y: number;
  delay: number;
  scale: number;
  rotation: number;
}

const TulipGarden: React.FC = () => {
  const [animatedTulips, setAnimatedTulips] = useState<TulipData[]>([]);

  const tulipImages = [
    'https://images.unsplash.com/photo-1615045071321-80ff5297b04e',
    'https://images.unsplash.com/photo-1615121622254-641e0ccaefd8',
    'https://images.unsplash.com/photo-1615121622323-ae72e212c0c9',
    'https://images.unsplash.com/photo-1587316830148-c9b01df2da38',
    'https://images.pexels.com/photos/8281437/pexels-photo-8281437.jpeg',
    'https://images.pexels.com/photos/1556713/pexels-photo-1556713.jpeg',
  ];

  useEffect(() => {
    // Create animated tulips with random positions and delays
    const tulips = tulipImages.map((image, index) => ({
      id: index,
      image: image,
      x: Math.random() * (width - 120) + 60,
      y: Math.random() * 300 + 100,
      delay: Math.random() * 3000,
      scale: Math.random() * 0.4 + 0.6,
      rotation: Math.random() * 20 - 10,
    }));

    setAnimatedTulips(tulips);
  }, []);

  const TulipItem: React.FC<{ tulip: TulipData }> = ({ tulip }) => {
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.5);
    const translateY = useSharedValue(0);

    useEffect(() => {
      // Fade in animation
      opacity.value = withDelay(tulip.delay, withTiming(1, { duration: 1000 }));
      scale.value = withDelay(tulip.delay, withTiming(tulip.scale, { duration: 1000 }));

      // Floating animation
      translateY.value = withDelay(
        tulip.delay,
        withRepeat(
          withSequence(
            withTiming(-10, { duration: 2000 }),
            withTiming(0, { duration: 2000 })
          ),
          -1,
          false
        )
      );
    }, [tulip.delay, tulip.scale, opacity, scale, translateY]);

    const animatedStyle = useAnimatedStyle(() => {
      return {
        opacity: opacity.value,
        transform: [
          { scale: scale.value },
          { rotate: `${tulip.rotation}deg` },
          { translateY: translateY.value },
        ],
      };
    });

    return (
      <Animated.View
        style={[
          styles.tulipContainer,
          {
            left: tulip.x,
            top: tulip.y,
          },
          animatedStyle,
        ]}
      >
        <Image source={{ uri: tulip.image }} style={styles.tulipImage} />
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {animatedTulips.map((tulip) => (
        <TulipItem key={tulip.id} tulip={tulip} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: 400,
    position: 'relative',
  },
  tulipContainer: {
    position: 'absolute',
  },
  tulipImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
});

export default TulipGarden;