import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { ReleasesSection } from '@/components/sections/ReleasesSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { SocialSection } from '@/components/sections/SocialSection';
import { releases, getSingles, getEPs, getAlbums } from '@/data/musicData';

const Index = () => {
  const singles = getSingles();
  const eps = getEPs();
  const albums = getAlbums();

  return (
    <Layout>
      <HeroSection />
      
      <ReleasesSection
        title="Albums"
        subtitle="Full-length projects"
        releases={albums}
        limit={4}
        viewAllLink="/releases?type=album"
      />

      <ReleasesSection
        title="Singles"
        subtitle="Latest singles"
        releases={singles}
        limit={4}
        viewAllLink="/releases?type=single"
      />

      {eps.length > 0 && (
        <ReleasesSection
          title="EPs"
          subtitle="Extended plays"
          releases={eps}
          limit={4}
          viewAllLink="/releases?type=ep"
        />
      )}

      <SocialSection />
      
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
