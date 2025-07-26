import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Coffee, Instagram, Twitter, Youtube, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-background to-primary/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary-coral to-primary-pink bg-clip-text text-transparent">
                BL Cafe Hub
              </span>
            </div>
            <p className="text-muted-foreground mb-6 text-sm">
              Your premier destination for Boys' Love entertainment. 
              Connecting fans worldwide with the stories and artists they love.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-primary">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-primary">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-primary">
                <Youtube className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-primary">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#upcoming" className="text-muted-foreground hover:text-primary transition-colors">Upcoming Series</a></li>
              <li><a href="#top-rated" className="text-muted-foreground hover:text-primary transition-colors">Top Rated</a></li>
              <li><a href="#news" className="text-muted-foreground hover:text-primary transition-colors">Latest News</a></li>
              <li><a href="#artists" className="text-muted-foreground hover:text-primary transition-colors">Featured Artists</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Reviews</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Recommendations</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Discussion Forums</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Fan Art Gallery</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Events & Meetups</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Support</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Get the latest BL news, series updates, and exclusive content delivered to your inbox.
            </p>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1"
                />
                <Button variant="default" size="sm">
                  Subscribe
                </Button>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Mail className="h-3 w-3" />
                  <span>hello@blcafehub.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-3 w-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-3 w-3" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 BL Cafe Hub. All rights reserved. Made with ❤️ for the BL community.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
};