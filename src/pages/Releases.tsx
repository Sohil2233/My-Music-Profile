import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ReleaseCard } from '@/components/music/ReleaseCard';
import { releases, getSingles, getEPs, getAlbums } from '@/data/musicData';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'album' | 'ep' | 'single';

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All Releases' },
  { value: 'album', label: 'Albums' },
  { value: 'ep', label: 'EPs' },
  { value: 'single', label: 'Singles' },
];

const Releases = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('type') as FilterType) || 'all';
  const [filter, setFilter] = useState<FilterType>(initialFilter);

  const filteredReleases = useMemo(() => {
    switch (filter) {
      case 'album':
        return getAlbums();
      case 'ep':
        return getEPs();
      case 'single':
        return getSingles();
      default:
        return releases;
    }
  }, [filter]);

  const handleFilterChange = (newFilter: FilterType) => {
    setFilter(newFilter);
    if (newFilter === 'all') {
      searchParams.delete('type');
    } else {
      searchParams.set('type', newFilter);
    }
    setSearchParams(searchParams);
  };

  return (
    <Layout>
      <section className="pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
              Releases
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Explore the complete discography — albums, EPs, and singles
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {filters.map((f) => (
              <Button
                key={f.value}
                variant={filter === f.value ? 'default' : 'outline'}
                onClick={() => handleFilterChange(f.value)}
                className={cn(
                  'rounded-full px-6',
                  filter === f.value && 'bg-gradient-gold text-primary-foreground border-0'
                )}
              >
                {f.label}
              </Button>
            ))}
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredReleases.map((release, index) => (
              <ReleaseCard key={release.id} release={release} index={index} />
            ))}
          </div>

          {filteredReleases.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground">No releases found.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Releases;
