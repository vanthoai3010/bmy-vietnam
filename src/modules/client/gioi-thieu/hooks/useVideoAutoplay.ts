import { useEffect, RefObject } from 'react';

/**
 * Custom hook to handle video autoplay with fallbacks
 * @param videoRef - Reference to the video element
 * @param options - Options for video playback
 */
export const useVideoAutoplay = (
  videoRef: RefObject<HTMLVideoElement>,
  options: {
    muted?: boolean;
    loop?: boolean;
    playbackRate?: number;
  } = {}
) => {
  const { muted = true, loop = true, playbackRate = 1 } = options;

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Set video properties
    videoElement.muted = muted;
    videoElement.loop = loop;
    videoElement.playbackRate = playbackRate;

    // Try to play the video
    const playVideo = async () => {
      try {
        await videoElement.play();
      } catch (error) {
        console.error('Video autoplay failed:', error);
        
        // Fallback: try again with muted if it failed
        if (!muted) {
          videoElement.muted = true;
          try {
            await videoElement.play();
          } catch (innerError) {
            console.error('Muted autoplay also failed:', innerError);
          }
        }
      }
    };

    // Play video when it's loaded enough
    const handleCanPlay = () => {
      playVideo();
    };

    videoElement.addEventListener('canplay', handleCanPlay);

    // Try to play immediately if already loaded
    if (videoElement.readyState >= 3) {
      playVideo();
    }

    // Cleanup
    return () => {
      videoElement.removeEventListener('canplay', handleCanPlay);
    };
  }, [videoRef, muted, loop, playbackRate]);
};

export default useVideoAutoplay; 