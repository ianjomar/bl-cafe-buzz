import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Instagram, Twitter, Youtube, Heart, Award } from 'lucide-react';

const featuredArtists = [
  {
    id: 1,
    name: "Earth Pirapat",
    role: "Actor",
    knownFor: "2gether: The Series",
    followers: "2.3M",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    awards: 3,
    recentWork: "My School President",
    bio: "Rising star known for his charming performances and natural chemistry with co-stars.",
    socials: {
      instagram: "@earthpirapat",
      twitter: "@earthpirapat_",
      youtube: "Earth Pirapat Official"
    }
  },
  {
    id: 2,
    name: "Mix Sahaphap",
    role: "Actor & Singer",
    knownFor: "A Tale of Thousand Stars",
    followers: "1.8M",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
    awards: 2,
    recentWork: "Moonlight Chicken",
    bio: "Multi-talented artist excelling in both acting and music, captivating audiences worldwide.",
    socials: {
      instagram: "@mixsahaphap",
      twitter: "@mixsahaphap",
      youtube: "Mix Sahaphap"
    }
  },
  {
    id: 3,
    name: "Nanon Korapat",
    role: "Actor",
    knownFor: "Bad Buddy",
    followers: "3.1M",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    awards: 5,
    recentWork: "The Gifted Graduation",
    bio: "Award-winning actor with exceptional range and ability to portray complex characters.",
    socials: {
      instagram: "@nanon_korapat",
      twitter: "@nanlnwza",
      youtube: "Nanon Korapat"
    }
  },
  {
    id: 4,
    name: "Bright Vachirawit",
    role: "Actor & Model",
    knownFor: "2gether: The Series",
    followers: "4.2M",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop",
    awards: 4,
    recentWork: "F4 Thailand",
    bio: "International sensation who brought BL to mainstream audiences with his charismatic presence.",
    socials: {
      instagram: "@brightvachirawit",
      twitter: "@brightwin",
      youtube: "Bright Vachirawit"
    }
  }
];

export const FeaturedArtists = () => {
  return (
    <section id="artists" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-purple to-primary-coral bg-clip-text text-transparent">
              Featured BL Artists
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the talented actors and creators who bring Boys' Love stories to life. 
            Discover their journeys, achievements, and upcoming projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArtists.map((artist) => (
            <Card 
              key={artist.id} 
              className="group relative overflow-hidden hover:shadow-[0_8px_30px_hsl(345_75%_55%/0.15)] transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={artist.image} 
                  alt={artist.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Awards badge */}
                <div className="absolute top-3 right-3">
                  <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                    <Award className="h-3 w-3 text-yellow-400" />
                    <span className="text-white text-xs font-medium">{artist.awards}</span>
                  </div>
                </div>

                {/* Social media overlay */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-center space-x-2">
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 rounded-full bg-white/90 hover:bg-white">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 rounded-full bg-white/90 hover:bg-white">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 rounded-full bg-white/90 hover:bg-white">
                      <Youtube className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {artist.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{artist.role}</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Known for:</span>
                    <Badge variant="outline" className="text-xs">
                      {artist.knownFor}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Recent work:</span>
                    <span className="font-medium">{artist.recentWork}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Followers:</span>
                    <span className="font-medium">{artist.followers}</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-xs mb-4 line-clamp-2">
                  {artist.bio}
                </p>

                <div className="flex items-center space-x-2">
                  <Button variant="default" size="sm" className="flex-1">
                    View Profile
                  </Button>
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
            Discover More Artists
          </Button>
        </div>
      </div>
    </section>
  );
};