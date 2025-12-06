import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  ArrowLeft,
  Share2,
  Youtube,
  FileText,
  User,
  Music,
  Clock,
  Heart,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { YouTubeModal } from '@/components/music/YouTubeModal';
import { getReleaseById, getTrackById } from '@/data/musicData';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const SongDetail = () => {
  const { releaseId, trackId } = useParams<{ releaseId: string; trackId: string }>();
  const release = releaseId ? getReleaseById(releaseId) : null;
  const track = releaseId && trackId ? getTrackById(releaseId, trackId) : null;
  const { playTrack, currentTrack, isPlaying, togglePlay } = useMusicPlayer();
  const { toast } = useToast();
  const [showLyrics, setShowLyrics] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  if (!release || !track) {
    return <Navigate to="/releases" replace />;
  }

  const isCurrentTrack = currentTrack?.id === track.id;
  const isTrackPlaying = isCurrentTrack && isPlaying;

  const handlePlay = () => {
    if (isCurrentTrack) {
      togglePlay();
    } else {
      playTrack(track, release);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: `${track.title} by SOUL`,
        text: `Listen to ${track.title} from ${release.title}`,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied!',
        description: 'Share link has been copied to clipboard.',
      });
    }
  };

  return (
    <Layout>
      <section className="pt-20 md:pt-24">
        {/* Hero Section */}
        <div className="relative">
          {/* Background */}
          <div className="absolute inset-0 h-[600px] overflow-hidden">
            <img
              src={release.coverImage}
              alt=""
              className="w-full h-full object-cover opacity-30 blur-3xl scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/90 to-background" />
          </div>

          <div className="container relative pt-8 pb-16">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-muted-foreground hover:text-foreground mb-8"
              >
                <Link to={`/releases/${release.id}`} className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to {release.title}
                </Link>
              </Button>
            </motion.div>

            {/* Song Info */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Cover */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="shrink-0 mx-auto lg:mx-0"
              >
                <div className="relative group">
                  <img
                    src={release.coverImage}
                    alt={track.title}
                    className={cn(
                      'w-72 h-72 md:w-96 md:h-96 rounded-2xl object-cover shadow-elevated',
                      isTrackPlaying && 'animate-spin-slow'
                    )}
                    style={{ animationDuration: '20s' }}
                  />
                  
                  {/* Play Overlay */}
                  <button
                    onClick={handlePlay}
                    className="absolute inset-0 flex items-center justify-center bg-background/0 hover:bg-background/40 transition-colors rounded-2xl"
                  >
                    <div className={cn(
                      'w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold transition-transform',
                      !isTrackPlaying && 'opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100'
                    )}>
                      {isTrackPlaying ? (
                        <Pause className="h-8 w-8 text-primary-foreground" />
                      ) : (
                        <Play className="h-8 w-8 text-primary-foreground ml-1" />
                      )}
                    </div>
                  </button>
                </div>
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col justify-center text-center lg:text-left flex-1"
              >
                <p className="text-sm text-muted-foreground mb-2">
                  From <Link to={`/releases/${release.id}`} className="text-primary hover:underline">{release.title}</Link>
                </p>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4">
                  {track.title}
                </h1>

                <p className="text-xl text-muted-foreground font-display mb-6">
                  SOUL
                </p>

                {/* Meta Badges */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8">
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="h-3 w-3" />
                    {track.duration}
                  </Badge>
                  {track.genre && (
                    <Badge variant="secondary" className="gap-1">
                      <Music className="h-3 w-3" />
                      {track.genre}
                    </Badge>
                  )}
                  {track.bpm && (
                    <Badge variant="secondary">
                      {track.bpm} BPM
                    </Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <Button
                    size="lg"
                    onClick={handlePlay}
                    className="bg-gradient-gold hover:opacity-90 text-primary-foreground gap-2 px-8"
                  >
                    {isTrackPlaying ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )}
                    {isTrackPlaying ? 'Pause' : 'Play'}
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setIsLiked(!isLiked)}
                    className={cn('gap-2', isLiked && 'text-destructive border-destructive')}
                  >
                    <Heart className={cn('h-5 w-5', isLiked && 'fill-current')} />
                    {isLiked ? 'Liked' : 'Like'}
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleShare}
                    className="gap-2"
                  >
                    <Share2 className="h-5 w-5" />
                    Share
                  </Button>
                  
                  {track.youtubeUrl && (
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => setShowVideo(true)}
                      className="gap-2"
                    >
                      <Youtube className="h-5 w-5" />
                      Watch Video
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="container pb-16 space-y-8">
          {/* Lyrics Section */}
          {track.lyrics && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <button
                onClick={() => setShowLyrics(!showLyrics)}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors mb-4"
              >
                <FileText className="h-5 w-5" />
                <h2 className="text-2xl font-display font-semibold">
                  Lyrics
                </h2>
                <Badge variant="outline" className="ml-2">
                  {showLyrics ? 'Hide' : 'Show'}
                </Badge>
              </button>

              {showLyrics && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-card rounded-xl border border-border p-6 md:p-8"
                >
                  <p className="text-lg text-muted-foreground whitespace-pre-line leading-relaxed font-display italic">
                    {track.lyrics}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          <Separator />

          {/* Credits Section */}
          {track.credits && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <User className="h-5 w-5" />
                <h2 className="text-2xl font-display font-semibold text-foreground">
                  Credits
                </h2>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <p className="text-muted-foreground whitespace-pre-line">
                  {track.credits}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* YouTube Modal */}
      <YouTubeModal
        isOpen={showVideo}
        onClose={() => setShowVideo(false)}
        youtubeUrl={track.youtubeUrl}
        title={track.title}
      />
    </Layout>
  );
};

export default SongDetail;
