export interface BannerProps {
  title?: string;
  videoSrc?: string;
  overlayOpacity?: number;
  height?: string | number;
  showUnderline?: boolean;
}

export interface VideoOptions {
  muted?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  playbackRate?: number;
  playsInline?: boolean;
}

export interface OverlayOptions {
  opacity?: number;
  color?: string;
  gradient?: string;
} 