import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Star } from 'lucide-react';

const upcomingSeries = [
  {
    id: 1,
    title: "Love in the Air: Koi no Yukue",
    releaseDate: "March 2024",
    genre: "Romance, Drama",
    rating: "8.5",
    status: "Coming Soon",
    description: "A touching story about two college students finding love through unexpected circumstances.",
    poster: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Moonlight Chicken: Special Episode",
    releaseDate: "April 2024",
    genre: "Romance, Slice of Life",
    rating: "9.2",
    status: "Highly Anticipated",
    description: "A continuation of the beloved series exploring deeper relationships.",
    poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop"
  },
  {
    id: 3,
    title: "The Heart's Canvas",
    releaseDate: "May 2024",
    genre: "Art, Romance",
    rating: "8.8",
    status: "Pre-Production",
    description: "An artist and a gallery curator discover love through shared passion for art.",
    poster: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&h=400&fit=crop"
  }
];

export const UpcomingSeries = () => {
  return (
    <section id="upcoming" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-coral to-primary-pink bg-clip-text text-transparent">
              Upcoming Series
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get ready for the most anticipated Boys' Love series coming soon. 
            Mark your calendars and prepare for emotional journeys ahead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingSeries.map((series) => (
            <Card 
              key={series.id} 
              className="group hover:shadow-[0_8px_30px_hsl(345_75%_55%/0.15)] transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={series.poster} 
                  alt={series.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <Badge 
                    variant="secondary" 
                    className="bg-primary/90 text-primary-foreground backdrop-blur-sm"
                  >
                    {series.status}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  <span className="text-white text-xs font-medium">{series.rating}</span>
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {series.title}
                </CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{series.releaseDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{series.genre}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {series.description}
                </p>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Add to Watchlist
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="cafe" size="lg">
            View All Upcoming Series
          </Button>
        </div>
      </div>
    </section>
  );
};