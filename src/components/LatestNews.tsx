import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, ArrowRight, MessageSquare, Eye } from 'lucide-react';

const newsArticles = [
  {
    id: 1,
    title: "Netflix Announces Major BL Series Investment for 2024",
    excerpt: "The streaming giant plans to produce and acquire more Boys' Love content following the massive success of recent releases.",
    category: "Industry News",
    publishedAt: "2 hours ago",
    readTime: "3 min read",
    views: "1.2K",
    comments: 24,
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=250&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Behind the Scenes: How 'Love in the Air' Created Its Magic",
    excerpt: "An exclusive look at the production process and the chemistry between the lead actors that made this series unforgettable.",
    category: "Behind the Scenes",
    publishedAt: "6 hours ago",
    readTime: "5 min read",
    views: "3.8K",
    comments: 67,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=250&fit=crop"
  },
  {
    id: 3,
    title: "Interview: Rising BL Stars Share Their Journey",
    excerpt: "Three breakthrough actors discuss their experiences in the Boys' Love genre and what's next for their careers.",
    category: "Interviews",
    publishedAt: "1 day ago",
    readTime: "7 min read",
    views: "2.5K",
    comments: 43,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop"
  },
  {
    id: 4,
    title: "Fan Event Recap: BL Cafe Convention 2024",
    excerpt: "Highlights from the biggest Boys' Love fan gathering, featuring meet-and-greets, screenings, and special announcements.",
    category: "Events",
    publishedAt: "2 days ago",
    readTime: "4 min read",
    views: "4.1K",
    comments: 89,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=250&fit=crop"
  }
];

export const LatestNews = () => {
  return (
    <section id="news" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-pink to-primary-purple bg-clip-text text-transparent">
              Latest BL News
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest happenings in the Boys' Love world.
            From industry announcements to exclusive interviews and behind-the-scenes content.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <Card className="group overflow-hidden hover:shadow-[0_8px_30px_hsl(345_75%_55%/0.15)] transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <div className="relative overflow-hidden">
                <img
                  src={newsArticles[0].image}
                  alt={newsArticles[0].title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-2xl font-bold mb-2 group-hover:text-primary-coral transition-colors">
                    {newsArticles[0].title}
                  </h3>
                  <p className="text-white/80 text-sm line-clamp-2">
                    {newsArticles[0].excerpt}
                  </p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline">{newsArticles[0].category}</Badge>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{newsArticles[0].publishedAt}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{newsArticles[0].views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{newsArticles[0].comments}</span>
                    </div>
                  </div>
                </div>
                <Button variant="default" className="group">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Other Articles */}
          <div className="space-y-6">
            {newsArticles.slice(1).map((article) => (
              <Card
                key={article.id}
                className="group hover:shadow-[0_8px_30px_hsl(345_75%_55%/0.15)] transition-all duration-300 bg-card/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {article.category}
                    </Badge>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{article.publishedAt}</span>
                    </div>
                  </div>
                  <h4 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{article.readTime}</span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>{article.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="h-3 w-3" />
                        <span>{article.comments}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button variant="cafe" size="lg">
            Browse All News Articles
          </Button>
        </div>
      </div>
    </section>
  );
};
