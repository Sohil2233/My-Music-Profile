import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  Shuffle,
  ChevronUp,
  ChevronDown,
  ListMusic,
  X,
} from 'lucide-react';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MusicPlayer() {
  const {
    currentTrack,
    currentRelease,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    repeatMode,
    isShuffled,
    queue,
    queueIndex,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
  } = useMusicPlayer();

  const [isExpanded, setIsExpanded] = useState(false);
  const [showQueue, setShowQueue] = useState(false);

  if (!currentTrack || !currentRelease) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 glass-dark border-t border-border transition-all duration-300',
          isExpanded ? 'h-auto' : 'h-20 md:h-24'
        )}
      >
        {/* Main Player Bar */}
        <div className="container h-20 md:h-24 flex items-center gap-4">
          {/* Track Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Link 
              to={`/releases/${currentRelease.id}`}
              className="relative group shrink-0"
            >
              <img
                src={currentRelease.coverImage}
                alt={currentRelease.title}
                className="w-12 h-12 md:w-16 md:h-16 rounded-lg object-cover shadow-card"
              />
              <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <div className="min-w-0">
              <Link 
                to={`/releases/${currentRelease.id}/${currentTrack.id}`}
                className="block text-sm md:text-base font-medium text-foreground truncate hover:text-primary transition-colors"
              >
                {currentTrack.title}
              </Link>
              <Link
                to={`/releases/${currentRelease.id}`}
                className="block text-xs md:text-sm text-muted-foreground truncate hover:text-foreground transition-colors"
              >
                {currentRelease.title}
              </Link>
            </div>
          </div>

          {/* Controls - Center */}
          <div className="flex flex-col items-center gap-1 flex-1">
            <div className="flex items-center gap-2 md:gap-4">
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'hidden md:flex h-8 w-8 text-muted-foreground hover:text-foreground',
                  isShuffled && 'text-primary'
                )}
                onClick={toggleShuffle}
              >
                <Shuffle className="h-4 w-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-foreground"
                onClick={prevTrack}
              >
                <SkipBack className="h-5 w-5" />
              </Button>
              
              <Button
                size="icon"
                className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-gradient-gold hover:opacity-90"
                onClick={togglePlay}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
                ) : (
                  <Play className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground ml-0.5" />
                )}
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-foreground"
                onClick={nextTrack}
              >
                <SkipForward className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'hidden md:flex h-8 w-8 text-muted-foreground hover:text-foreground',
                  repeatMode !== 'off' && 'text-primary'
                )}
                onClick={toggleRepeat}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="h-4 w-4" />
                ) : (
                  <Repeat className="h-4 w-4" />
                )}
              </Button>
            </div>

            {/* Progress Bar - Desktop */}
            <div className="hidden md:flex items-center gap-2 w-full max-w-md">
              <span className="text-xs text-muted-foreground w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <Slider
                value={[progress]}
                max={100}
                step={0.1}
                onValueChange={([value]) => seek((value / 100) * duration)}
                className="flex-1"
              />
              <span className="text-xs text-muted-foreground w-10">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume & Actions - Right */}
          <div className="hidden md:flex items-center gap-3 flex-1 justify-end">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={() => setShowQueue(!showQueue)}
            >
              <ListMusic className="h-4 w-4" />
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={toggleMute}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              <Slider
                value={[isMuted ? 0 : volume * 100]}
                max={100}
                step={1}
                onValueChange={([value]) => setVolume(value / 100)}
                className="w-24"
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronUp className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Progress Bar */}
        <div className="md:hidden absolute bottom-20 left-0 right-0 px-4">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-gold transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Queue Panel */}
        <AnimatePresence>
          {showQueue && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="container py-4 max-h-64 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-display font-semibold text-foreground">Queue</h4>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setShowQueue(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {queue.map((item, index) => (
                    <div
                      key={`${item.track.id}-${index}`}
                      className={cn(
                        'flex items-center gap-3 p-2 rounded-lg transition-colors',
                        index === queueIndex ? 'bg-primary/10' : 'hover:bg-secondary'
                      )}
                    >
                      <span className="text-sm text-muted-foreground w-6">
                        {index + 1}
                      </span>
                      <img
                        src={item.release.coverImage}
                        alt=""
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.track.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {item.release.title}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {item.track.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
