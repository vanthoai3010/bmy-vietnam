/**
 * Check if the browser supports video autoplay with sound
 * @returns Promise that resolves to boolean indicating if autoplay with sound is supported
 */
export const checkAutoplaySupport = async (): Promise<boolean> => {
  const videoElement = document.createElement('video');
  
  try {
    videoElement.muted = false;
    videoElement.setAttribute('playsinline', '');
    videoElement.src = 'data:video/mp4;base64,AAAAIGZ0eXBtcDQyAAAAAG1wNDJtcDQxaXNvbWF2YzEAAAxZbW9vdgAAAGxtdmhkAAAAANLEP5XSxD+VAAB3MAAAdcQAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAACFpb2RzAAAAABCAgIAQAE////9//w6AgIAEAAAAAQAABDV0cmFrAAAAXHRraGQAAAAP0sQ/ldLEP5UAAAABAAAAAAAAdcQAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAoAAAAFoAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAHXEAAACAAABAAAAAAG+bWRpYQAAACBtZGhkAAAAANLEP5XSxD+VAAB3MAAAdcQAAAAAMWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABMLVNNQVNIIFZpZGVvIEhhbmRsZXIAAAABaG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAShzdGJsAAAAxHN0c2QAAAAAAAAAAQAAALRtcDR2AAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAoABaABIAAAASAAAAAAAAAABCkFWQyBDb2RpbmcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAOGF2YzEAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAoABaABIAAAASAAAAAAAAAABAAAAAAAAAgAAAAAAAAAWAAAAACcQAAAAAAAAAAQAAAAwAAAAAAAAAFAAAAAgdGV4dAAAAABDb3B5cmlnaHQgKGMpIDIwMDgtMjAwOSBIYXVrZSBFaWNoZXIgPGhhdWtlLmVpY2hlckBnbWFpbC5jb20+AAA=';
    videoElement.style.display = 'none';
    videoElement.volume = 0;
    
    document.body.appendChild(videoElement);
    await videoElement.play();
    
    return true;
  } catch {
    // Any error means autoplay is not supported
    return false;
  } finally {
    document.body.removeChild(videoElement);
  }
};

/**
 * Preload a video to improve playback experience
 * @param videoSrc - URL of the video to preload
 * @returns Promise that resolves when the video is preloaded
 */
export const preloadVideo = (videoSrc: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const videoElement = document.createElement('video');
    videoElement.preload = 'auto';
    videoElement.src = videoSrc;
    videoElement.muted = true;
    videoElement.style.display = 'none';
    
    const onCanPlayThrough = () => {
      videoElement.removeEventListener('canplaythrough', onCanPlayThrough);
      document.body.removeChild(videoElement);
      resolve();
    };
    
    const onError = () => {
      videoElement.removeEventListener('error', onError);
      document.body.removeChild(videoElement);
      reject(new Error('Failed to preload video'));
    };
    
    videoElement.addEventListener('canplaythrough', onCanPlayThrough);
    videoElement.addEventListener('error', onError);
    
    document.body.appendChild(videoElement);
    videoElement.load();
  });
};

/**
 * Get optimal video format based on browser support
 * @param formats - Object with different video format URLs
 * @returns The URL of the best supported format
 */
export const getOptimalVideoFormat = (formats: {
  mp4?: string;
  webm?: string;
  ogg?: string;
}): string | null => {
  const videoElement = document.createElement('video');
  
  if (formats.webm && videoElement.canPlayType('video/webm')) {
    return formats.webm;
  } else if (formats.mp4 && videoElement.canPlayType('video/mp4')) {
    return formats.mp4;
  } else if (formats.ogg && videoElement.canPlayType('video/ogg')) {
    return formats.ogg;
  }
  
  return formats.mp4 || null; // Default to mp4 if available
}; 