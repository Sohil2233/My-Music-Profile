import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Pause, Clock } from 'lucide-react';
import { Release, Track } from '@/data/musicData';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TrackListProps {
  release: Release;
  showCover?: boolean;
}

export function TrackList({ release, showCover = false }: TrackListProps) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = useMusicPlayer();

  const handleTrackClick = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track, release);
    }
  };

  return (
    <div className="space-y-1">
      {/* Header */}
      <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-2 text-xs text-muted-foreground uppercase tracking-wider border-b border-border">
        <span className="w-8">#</span>
        <span>Title</span>
        <span className="hidden md:block"><Clock className="h-4 w-4" /></span>
        <span className="w-10"></span>
      </div>

      {/* Tracks */}
      {release.tracks.map((track, index) => {
        const isCurrentTrack = currentTrack?.id === track.id;
        const isTrackPlaying = isCurrentTrack && isPlaying;

        return (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <div
              className={cn(
                'group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto] gap-4 items-center px-4 py-3 rounded-lg transition-colors cursor-pointer',
                isCurrentTrack ? 'bg-primary/10' : 'hover:bg-secondary'
              )}
              onClick={() => handleTrackClick(track)}
            >
              {/* Number / Play Icon */}
              <div className="w-8 flex items-center justify-center">
                {isTrackPlaying ? (
                  <div className="flex items-center gap-0.5">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-0.5 bg-primary rounded-full"
                        animate={{ height: [4, 12, 4] }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <span className={cn(
                      'text-sm group-hover:hidden',
                      isCurrentTrack ? 'text-primary' : 'text-muted-foreground'
                    )}>
                      {index + 1}
                    </span>
                    <Play className="h-4 w-4 hidden group-hover:block text-foreground" />
                  </>
                )}
              </div>

              {/* Title & Info */}
              <div className="flex items-center gap-3 min-w-0">
                {showCover && (
                  <img
                    src={release.coverImage}
                    alt=""
                    className="w-10 h-10 rounded object-cover shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className={cn(
                    'font-medium truncate transition-colors',
                    isCurrentTrack ? 'text-primary' : 'text-foreground'
                  )}>
                    {track.title}
                  </p>
                  {track.credits && (
                    <p className="text-xs text-muted-foreground truncate">
                      {track.credits.split('\n')[0]}
                    </p>
                  )}
                </div>
              </div>

              {/* Duration */}
              <span className="hidden md:block text-sm text-muted-foreground">
                {track.duration}
              </span>

              {/* Actions */}
              <div className="w-10 flex justify-end">
                <Link
                  to={`/releases/${release.id}/${track.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  View
                </Link>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
