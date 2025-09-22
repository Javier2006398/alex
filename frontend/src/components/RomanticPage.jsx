import React, { useState, useEffect } from 'react';
import { Heart, Music, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import TulipGarden from './TulipGarden';
import FloatingHearts from './FloatingHearts';
import YouTubePlayer from './YouTubePlayer';

const RomanticPage = () => {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [youtubePlayer, setYoutubePlayer] = useState(null);

  useEffect(() => {
    // Show message after animation
    setTimeout(() => {
      setShowMessage(true);
    }, 2000);

    // Auto-play the romantic song after player is ready
    if (playerReady) {
      setTimeout(() => {
        setAudioPlaying(true);
      }, 4000);
    }
  }, [playerReady]);

  const toggleMusic = () => {
    setAudioPlaying(!audioPlaying);
    // Control YouTube player
    const iframe = document.getElementById('youtube-player');
    if (iframe) {
      if (audioPlaying) {
        iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
      } else {
        iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
      }
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      {/* Hidden YouTube player for background music */}
      <div className="fixed top-0 left-0 w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
        <iframe
          id="youtube-player"
          width="1"
          height="1"
          src={`https://www.youtube.com/embed/cLMJis4SEtY?autoplay=${audioPlaying ? 1 : 0}&start=35&loop=1&playlist=cLMJis4SEtY&controls=0&modestbranding=1&rel=0&showinfo=0&enablejsapi=1`}
          title="Background Music"
          frameBorder="0"
          allow="autoplay; encrypted-media"
        />
      </div>

      {/* Background music control */}
      <Button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-amber-500/20 hover:bg-amber-500/30 backdrop-blur-sm border border-amber-200/50"
        size="sm"
      >
        {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </Button>

      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        
        {/* Header with romantic message */}
        <div className={`text-center mb-8 transition-all duration-2000 ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-500 bg-clip-text text-transparent mb-4 animate-pulse">
            Elizabeth
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-6 h-6 text-red-500 animate-bounce" />
            <p className="text-2xl md:text-3xl text-amber-800 font-semibold">
              Para ti mi person Green
            </p>
            <Heart className="w-6 h-6 text-red-500 animate-bounce" />
          </div>
          <p className="text-lg text-amber-700 italic">
            Con amor, Alex 💛
          </p>
        </div>

        {/* Tulip garden */}
        <TulipGarden />

        {/* Romantic message card */}
        <Card className={`mt-8 p-6 bg-white/30 backdrop-blur-md border border-amber-200/50 max-w-lg transition-all duration-2000 delay-1000 ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center">
            <Music className="w-8 h-8 text-amber-600 mx-auto mb-4 animate-spin" />
            <p className="text-amber-800 font-medium mb-3">
              🎵 Una canción especial para ti 🎵
            </p>
            <p className="text-lg text-amber-700 font-semibold mb-2">
              "Mark Ambor - Belong Together"
            </p>
            <p className="text-sm text-amber-600 italic mb-4">
              Reproduce esta canción mientras ves los tulipanes bailar 💛
            </p>
            <div className="flex justify-center items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 animate-pulse" />
              <span className="text-amber-700 font-medium">Hecho con amor</span>
              <Heart className="w-5 h-5 text-red-500 animate-pulse" />
            </div>
          </div>
        </Card>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300/20 rounded-full animate-bounce delay-1000"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-amber-300/20 rounded-full animate-bounce delay-2000"></div>
      <div className="absolute top-1/3 right-10 w-12 h-12 bg-orange-300/20 rounded-full animate-bounce delay-500"></div>
    </div>
  );
};

export default RomanticPage;