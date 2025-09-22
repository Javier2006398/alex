import React from 'react';
import { View, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

interface YouTubePlayerProps {
  videoId: string;
  startTime?: number;
  playing?: boolean;
  onReady?: () => void;
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  videoId,
  startTime = 0,
  playing = false,
  onReady,
}) => {
  return (
    <View style={styles.container}>
      <YoutubePlayer
        height={1}
        width={1}
        play={playing}
        videoId={videoId}
        initialPlayerParams={{
          start: startTime,
          loop: true,
          controls: false,
          modestbranding: true,
          rel: false,
          showinfo: false,
        }}
        onReady={onReady}
        volume={30}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -1000,
    left: -1000,
    width: 1,
    height: 1,
    opacity: 0,
  },
});

export default YouTubePlayer;