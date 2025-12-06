import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Release } from '@/data/musicData';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ReleaseCardProps {
  release: Release;
  index?: number;
}

export function ReleaseCard({ release, index = 0 }: ReleaseCardProps) {
  const { playRelease, currentRelease, isPlaying, togglePlay } = useMusicPlayer();
  const isCurrentRelease = currentRelease?.id === release.id;

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isCurrentRelease) {
      togglePlay();
    } else {
      playRelease(release);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link 
        to={`/releases/${release.id}`}
        className="album-card group block relative"
      >
        {/* Cover Image */}
        <div className="relative aspect-square rounded-xl overflow-hidden shadow-card hover-lift">
          <img
            src={release.coverImage}
            alt={release.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Overlay */}
          <div className="album-overlay rounded-xl flex items-center justify-center">
            <Button
              size="icon"
              className="h-14 w-14 rounded-full bg-gradient-gold shadow-gold animate-pulse-gold"
              onClick={handlePlay}
            >
              <Play className="h-6 w-6 text-primary-foreground ml-0.5" />
            </Button>
          </div>

          {/* Type Badge */}
          <Badge 
            variant="secondary" 
            className="absolute top-3 left-3 uppercase text-[10px] font-semibold bg-background/80 backdrop-blur-sm"
          >
            {release.type}
          </Badge>

          {/* Playing Indicator */}
          {isCurrentRelease && isPlaying && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-primary rounded-full"
                  animate={{ height: [8, 16, 8] }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-4 space-y-1">
          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {release.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {release.year} • {release.tracks.length} {release.tracks.length === 1 ? 'track' : 'tracks'}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
