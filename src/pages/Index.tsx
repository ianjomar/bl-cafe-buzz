import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { UpcomingSeries } from '@/components/UpcomingSeries';
import { TopRated } from '@/components/TopRated';
import { LatestNews } from '@/components/LatestNews';
import { FeaturedArtists } from '@/components/FeaturedArtists';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <UpcomingSeries />
      <TopRated />
      <LatestNews />
      <FeaturedArtists />
      <Footer />
    </div>
  );
};

export default Index;
