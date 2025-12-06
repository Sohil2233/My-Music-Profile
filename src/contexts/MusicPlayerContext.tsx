import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { Track, Release, releases } from '@/data/musicData';

interface PlayerState {
  currentTrack: Track | null;
  currentRelease: Release | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  queue: { track: Track; release: Release }[];
  queueIndex: number;
  isShuffled: boolean;
  repeatMode: 'off' | 'all' | 'one';
}

interface MusicPlayerContextType extends PlayerState {
  playTrack: (track: Track, release: Release) => void;
  playRelease: (release: Release, startIndex?: number) => void;
  togglePlay: () => void;
  pause: () => void;
  play: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (track: Track, release: Release) => void;
  clearQueue: () => void;
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(undefined);

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentTrack: null,
    currentRelease: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    isMuted: false,
    queue: [],
    queueIndex: 0,
    isShuffled: false,
    repeatMode: 'off',
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setState(prev => ({ ...prev, currentTime: audioRef.current.currentTime }));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      setState(prev => {
        if (prev.currentTrack) {
          const newTrack = { ...prev.currentTrack, durationSeconds: duration };
          return { ...prev, duration, currentTrack: newTrack };
        }
        return { ...prev, duration };
      });
    }
  };

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    audio.volume = state.volume;

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.pause();
    };
  }, []);


  const playTrack = useCallback((track: Track, release: Release) => {
    const queue = release.tracks.map(t => ({ track: t, release }));
    const queueIndex = release.tracks.findIndex(t => t.id === track.id);

    setState(prev => ({
      ...prev,
      currentTrack: track,
      currentRelease: release,
      queue,
      queueIndex: queueIndex >= 0 ? queueIndex : 0,
      isPlaying: true,
      currentTime: 0,
      duration: track.durationSeconds || 0,
    }));

    if (audioRef.current && track.audioUrl) {
      audioRef.current.src = track.audioUrl;
      audioRef.current.load();
      audioRef.current.play().catch(error => console.error("Error playing audio:", error));
    }
  }, []);

  const playRelease = useCallback((release: Release, startIndex = 0) => {
    const track = release.tracks[startIndex];
    if (track) {
      playTrack(track, release);
    }
  }, [playTrack]);

  const togglePlay = useCallback(() => {
    if (audioRef.current) {
      if (state.isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => console.error("Error playing audio:", error));
      }
    }
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, [state.isPlaying]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const play = useCallback(() => {
    if (state.currentTrack && audioRef.current) {
      audioRef.current.play().catch(error => console.error("Error playing audio:", error));
      setState(prev => ({ ...prev, isPlaying: true }));
    }
  }, [state.currentTrack]);

  const nextTrack = useCallback(() => {
    setState(prev => {
      if (prev.queue.length === 0) return prev;

      let nextIndex = prev.queueIndex + 1;
      
      if (nextIndex >= prev.queue.length) {
        if (prev.repeatMode === 'all') {
          nextIndex = 0;
        } else {
          return { ...prev, isPlaying: false };
        }
      }

      const next = prev.queue[nextIndex];
      const nextTrack = next.track;
      if (audioRef.current && nextTrack.audioUrl) {
        audioRef.current.src = nextTrack.audioUrl;
        audioRef.current.load();
        audioRef.current.play().catch(error => console.error("Error playing audio:", error));
      }

      return {
        ...prev,
        currentTrack: next.track,
        currentRelease: next.release,
        queueIndex: nextIndex,
        currentTime: 0,
        duration: next.track.durationSeconds,
        isPlaying: true,
      };
    });
  }, []);

  const prevTrack = useCallback(() => {
    setState(prev => {
      if (prev.queue.length === 0) return prev;

      if (prev.currentTime > 3 && audioRef.current) {
        audioRef.current.currentTime = 0;
        return { ...prev, currentTime: 0 };
      }

      let prevIndex = prev.queueIndex - 1;
      if (prevIndex < 0) {
        prevIndex = prev.repeatMode === 'all' ? prev.queue.length - 1 : 0;
      }

      const prevItem = prev.queue[prevIndex];
      const prevTrack = prevItem.track;
      if (audioRef.current && prevTrack.audioUrl) {
        audioRef.current.src = prevTrack.audioUrl;
        audioRef.current.load();
        audioRef.current.play().catch(error => console.error("Error playing audio:", error));
      }

      return {
        ...prev,
        currentTrack: prevItem.track,
        currentRelease: prevItem.release,
        queueIndex: prevIndex,
        currentTime: 0,
        duration: prevItem.track.durationSeconds,
        isPlaying: true,
      };
    });
  }, []);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
    setState(prev => ({ ...prev, currentTime: time }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    setState(prev => ({ ...prev, volume, isMuted: volume === 0 }));
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setState(prev => {
      const newMuted = !prev.isMuted;
      if (audioRef.current) {
        audioRef.current.volume = newMuted ? 0 : prev.volume;
      }
      return { ...prev, isMuted: newMuted };
    });
  }, []);

  const toggleShuffle = useCallback(() => {
    setState(prev => ({ ...prev, isShuffled: !prev.isShuffled }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setState(prev => {
      const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
      const currentIndex = modes.indexOf(prev.repeatMode);
      const nextMode = modes[(currentIndex + 1) % modes.length];
      return { ...prev, repeatMode: nextMode };
    });
  }, []);

  const addToQueue = useCallback((track: Track, release: Release) => {
    setState(prev => ({
      ...prev,
      queue: [...prev.queue, { track, release }],
    }));
  }, []);

  const clearQueue = useCallback(() => {
    setState(prev => ({
      ...prev,
      queue: [],
      queueIndex: 0,
    }));
  }, []);

  useEffect(() => {
    if (state.isPlaying && state.currentTime >= state.duration && state.duration > 0) {
      if (state.repeatMode === 'one') {
        if(audioRef.current) audioRef.current.currentTime = 0;
        setState(prev => ({ ...prev, currentTime: 0 }));
      } else {
        nextTrack();
      }
    }
  }, [state.currentTime, state.duration, state.isPlaying, state.repeatMode, nextTrack]);

  return (
    <MusicPlayerContext.Provider
      value={{
        ...state,
        playTrack,
        playRelease,
        togglePlay,
        pause,
        play,
        nextTrack,
        prevTrack,
        seek,
        setVolume,
        toggleMute,
        toggleShuffle,
        toggleRepeat,
        addToQueue,
        clearQueue,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (context === undefined) {
    throw new Error('useMusicPlayer must be used within a MusicPlayerProvider');
  }
  return context;
}
