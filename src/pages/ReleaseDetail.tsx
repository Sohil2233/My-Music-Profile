import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Calendar, Clock, Disc, ArrowLeft, Share2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { TrackList } from '@/components/music/TrackList';
import { getReleaseById } from '@/data/musicData';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const ReleaseDetail = () => {
  const { releaseId } = useParams<{ releaseId: string }>();
  const release = releaseId ? getReleaseById(releaseId) : null;
  const { playRelease, currentRelease, isPlaying, togglePlay } = useMusicPlayer();
  const { toast } = useToast();

  if (!release) {
    return <Navigate to="/releases" replace />;
  }

  const isCurrentRelease = currentRelease?.id === release.id;

  const handlePlay = () => {
    if (isCurrentRelease) {
      togglePlay();
    } else {
      playRelease(release);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: `${release.title} by SOUL`,
        text: release.description,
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

  const totalDuration = release.tracks.reduce((acc, track) => acc + track.durationSeconds, 0);
  const totalMinutes = Math.floor(totalDuration / 60);

  return (
    <Layout>
      <section className="pt-20 md:pt-24">
        {/* Hero Section */}
        <div className="relative">
          {/* Background */}
          <div className="absolute inset-0 h-[500px] overflow-hidden">
            <img
              src={release.coverImage}
              alt=""
              className="w-full h-full object-cover opacity-20 blur-3xl scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background" />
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
                <Link to="/releases" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Releases
                </Link>
              </Button>
            </motion.div>

            {/* Album Info */}
            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
              {/* Cover */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="shrink-0"
              >
                <img
                  src={release.coverImage}
                  alt={release.title}
                  className="w-64 h-64 md:w-80 md:h-80 rounded-2xl object-cover shadow-elevated mx-auto md:mx-0"
                />
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col justify-end text-center md:text-left"
              >
                <Badge variant="secondary" className="uppercase w-fit mx-auto md:mx-0 mb-4">
                  {release.type}
                </Badge>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4">
                  {release.title}
                </h1>

                <p className="text-lg text-muted-foreground mb-6 max-w-xl">
                  {release.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground mb-8">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(release.releaseDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Disc className="h-4 w-4" />
                    {release.tracks.length} {release.tracks.length === 1 ? 'track' : 'tracks'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {totalMinutes} min
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Button
                    size="lg"
                    onClick={handlePlay}
                    className="bg-gradient-gold hover:opacity-90 text-primary-foreground gap-2 px-8"
                  >
                    <Play className="h-5 w-5" />
                    {isCurrentRelease && isPlaying ? 'Pause' : 'Play'}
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
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Track List */}
        <div className="container pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-display font-semibold text-foreground mb-6">
              Tracks
            </h2>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <TrackList release={release} />
            </div>
          </motion.div>

          {/* Credits */}
          {release.credits && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12"
            >
              <h2 className="text-2xl font-display font-semibold text-foreground mb-4">
                Credits
              </h2>
              <div className="bg-card rounded-xl border border-border p-6">
                <p className="text-muted-foreground whitespace-pre-line">
                  {release.credits}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ReleaseDetail;
