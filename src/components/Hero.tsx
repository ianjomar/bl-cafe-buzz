import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Star, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-primary-coral via-primary-pink to-primary-purple bg-clip-text text-transparent">
                Boys Love
              </span>
              <br />
              <span className="text-foreground">Cafe Hub</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Your premier destination for Boys' Love entertainment. Discover upcoming series, 
              top-rated shows, latest news, and featured artists in the BL universe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="group">
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Explore Series
              </Button>
              <Button variant="cafe" size="lg">
                <TrendingUp className="mr-2 h-5 w-5" />
                What's Trending
              </Button>
            </div>
          </div>

          {/* Right side - Featured content card */}
          <div className="flex justify-center lg:justify-end">
            <Card className="p-6 max-w-sm bg-card/80 backdrop-blur-sm border-primary/20 shadow-[0_8px_30px_hsl(345_75%_55%/0.1)]">
              <div className="text-center">
                <div className="bg-gradient-to-r from-primary-coral to-primary-pink p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Featured This Week</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  "Cherry Magic" returns with a heartwarming new season
                </p>
                <Button variant="default" size="sm" className="w-full">
                  Watch Now
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};