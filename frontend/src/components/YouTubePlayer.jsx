import React, { useEffect, useRef } from 'react';

const YouTubePlayer = ({ videoId, startTime = 0, playing = false, onReady }) => {
  const playerRef = useRef(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    // Load YouTube API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = initializePlayer;
    } else {
      initializePlayer();
    }

    function initializePlayer() {
      if (iframeRef.current && !playerRef.current) {
        playerRef.current = new window.YT.Player(iframeRef.current, {
          videoId: videoId,
          playerVars: {
            start: startTime,
            autoplay: playing ? 1 : 0,
            loop: 1,
            playlist: videoId,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            showinfo: 0,
            iv_load_policy: 3,
            fs: 0,
            cc_load_policy: 0,
            disablekb: 1,
            playsinline: 1
          },
          events: {
            onReady: (event) => {
              if (playing) {
                event.target.playVideo();
              }
              if (onReady) onReady(event.target);
            },
            onStateChange: (event) => {
              // Auto-restart when video ends
              if (event.data === window.YT.PlayerState.ENDED) {
                event.target.seekTo(startTime);
                event.target.playVideo();
              }
            }
          }
        });
      }
    }
  }, [videoId, startTime]);

  useEffect(() => {
    if (playerRef.current) {
      if (playing) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [playing]);

  return (
    <div className="fixed top-0 left-0 w-0 h-0 overflow-hidden opacity-0 pointer-events-none">
      <div ref={iframeRef} style={{ width: '1px', height: '1px' }} />
    </div>
  );
};

export default YouTubePlayer;