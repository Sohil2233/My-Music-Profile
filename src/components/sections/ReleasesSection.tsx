import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Release } from '@/data/musicData';
import { ReleaseCard } from '@/components/music/ReleaseCard';
import { Button } from '@/components/ui/button';

interface ReleasesSectionProps {
  title: string;
  subtitle?: string;
  releases: Release[];
  showViewAll?: boolean;
  viewAllLink?: string;
  limit?: number;
}

export function ReleasesSection({ 
  title, 
  subtitle,
  releases, 
  showViewAll = true,
  viewAllLink = '/releases',
  limit
}: ReleasesSectionProps) {
  const displayReleases = limit ? releases.slice(0, limit) : releases;

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-muted-foreground">{subtitle}</p>
            )}
          </div>
          
          {showViewAll && (
            <Button variant="ghost" asChild className="group self-start sm:self-auto">
              <Link to={viewAllLink} className="flex items-center gap-2">
                View All
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          )}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayReleases.map((release, index) => (
            <ReleaseCard key={release.id} release={release} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
