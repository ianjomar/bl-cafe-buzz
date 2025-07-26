import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Play, Heart } from 'lucide-react';

const topRatedSeries = [
  {
    id: 1,
    title: "2gether: The Series",
    rating: 9.5,
    year: "2023",
    episodes: 13,
    genre: "Romance, Comedy",
    poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop",
    description: "A heartwarming story about fake dating that turns into real love."
  },
  {
    id: 2,
    title: "Bad Buddy",
    rating: 9.8,
    year: "2023",
    episodes: 12,
    genre: "Romance, Drama",
    poster: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop",
    description: "Two boys from rival families fall in love despite their circumstances."
  },
  {
    id: 3,
    title: "I Told Sunset About You",
    rating: 9.7,
    year: "2022",
    episodes: 5,
    genre: "Romance, Coming of Age",
    poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    description: "A beautiful coming-of-age story about rediscovering childhood friendship."
  },
  {
    id: 4,
    title: "KinnPorsche",
    rating: 9.2,
    year: "2023",
    episodes: 14,
    genre: "Action, Romance",
    poster: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop",
    description: "A thrilling mafia romance that captivated audiences worldwide."
  },
  {
    id: 5,
    title: "Semantic Error",
    rating: 9.4,
    year: "2023",
    episodes: 8,
    genre: "Romance, College",
    poster: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=400&fit=crop",
    description: "A Korean webtoon adaptation about opposites attracting in college."
  },
  {
    id: 6,
    title: "Cherry Magic",
    rating: 9.1,
    year: "2022",
    episodes: 12,
    genre: "Romance, Supernatural",
    poster: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop",
    description: "A sweet story about mind-reading magic leading to unexpected love."
  }
];

export const TopRated = () => {
  return (
    <section id="top-rated" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-coral to-primary-purple bg-clip-text text-transparent">
              Top Rated Series
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the highest-rated Boys' Love series that have captured hearts 
            and set the standard for exceptional storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRatedSeries.map((series, index) => (
            <Card 
              key={series.id} 
              className="group relative overflow-hidden hover:shadow-[0_8px_30px_hsl(345_75%_55%/0.15)] transition-all duration-300 bg-card/80 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={series.poster} 
                  alt={series.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Ranking badge */}
                <div className="absolute top-3 left-3">
                  <Badge className="bg-primary text-primary-foreground font-bold text-lg px-3 py-1">
                    #{index + 1}
                  </Badge>
                </div>

                {/* Rating */}
                <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-white font-medium">{series.rating}</span>
                </div>

                {/* Hover overlay with play button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button variant="secondary" size="lg" className="rounded-full bg-white/90 hover:bg-white">
                    <Play className="h-6 w-6 fill-current" />
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {series.title}
                </h3>
                <div className="flex items-center justify-between mb-2 text-sm text-muted-foreground">
                  <span>{series.year}</span>
                  <span>{series.episodes} episodes</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {series.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {series.genre}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-primary">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            Explore All Top Rated Series
          </Button>
        </div>
      </div>
    </section>
  );
};