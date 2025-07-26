import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary-coral to-primary-pink bg-clip-text text-transparent">
              BL Cafe Hub
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="text-foreground hover:text-primary transition-colors px-3 py-2">
                Home
              </a>
              <a href="#upcoming" className="text-foreground hover:text-primary transition-colors px-3 py-2">
                Upcoming
              </a>
              <a href="#top-rated" className="text-foreground hover:text-primary transition-colors px-3 py-2">
                Top Rated
              </a>
              <a href="#news" className="text-foreground hover:text-primary transition-colors px-3 py-2">
                News
              </a>
              <a href="#artists" className="text-foreground hover:text-primary transition-colors px-3 py-2">
                Artists
              </a>
              <Button variant="cafe" size="sm">
                Join Community
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={cn(
          "md:hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        )}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#upcoming" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
              Upcoming
            </a>
            <a href="#top-rated" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
              Top Rated
            </a>
            <a href="#news" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
              News
            </a>
            <a href="#artists" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
              Artists
            </a>
            <div className="px-3 py-2">
              <Button variant="cafe" size="sm" className="w-full">
                Join Community
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};