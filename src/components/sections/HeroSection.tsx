import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getLatestRelease } from '@/data/musicData';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Link } from 'react-router-dom';

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const latestRelease = getLatestRelease();
  const { playRelease } = useMusicPlayer();

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y }} 
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background z-10" />
        <img
          src={latestRelease.coverImage}
          alt=""
          className="w-full h-full object-cover opacity-40 scale-110"
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 container text-center pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
            New Release
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold text-foreground mb-6"
        >
          <span className="text-gradient-gold">SOUL</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto mb-8 font-display italic"
        >
          Where Silence Speaks
        </motion.p>

        {/* Featured Release */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="inline-flex flex-col sm:flex-row items-center gap-6 bg-card/50 backdrop-blur-sm rounded-2xl p-4 pr-4 sm:pr-8 border border-border"
        >
          <Link 
            to={`/releases/${latestRelease.id}`}
            className="relative group"
          >
            <img
              src={latestRelease.coverImage}
              alt={latestRelease.title}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl object-cover shadow-elevated transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-xl bg-primary/0 group-hover:bg-primary/10 transition-colors" />
          </Link>

          <div className="text-center sm:text-left">
            <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">
              Latest Release
            </p>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-foreground mb-2">
              {latestRelease.title}
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              {latestRelease.tracks.length} tracks • {latestRelease.type.toUpperCase()}
            </p>
            
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Button
                onClick={() => playRelease(latestRelease)}
                className="bg-gradient-gold hover:opacity-90 text-primary-foreground gap-2"
              >
                <Play className="h-4 w-4" />
                Play Now
              </Button>
              <Button variant="outline" asChild>
                <Link to={`/releases/${latestRelease.id}`}>
                  View Album
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
