import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <i className="fas fa-envelope-open-text text-2xl text-primary"></i>
            <span className="text-xl font-bold text-gray-900">DiscoverMail</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/discover" className="text-gray-600 hover:text-primary transition-colors">Discover</Link>
            <Link href="/categories" className="text-gray-600 hover:text-primary transition-colors">Categories</Link>
            <Link href="/reviews" className="text-gray-600 hover:text-primary transition-colors">Reviews</Link>
            <Link href="/about" className="text-gray-600 hover:text-primary transition-colors">About</Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            {isSearchOpen ? (
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <Input
                  type="text"
                  placeholder="Search newsletters..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64"
                  autoFocus
                  onBlur={() => !searchQuery && setIsSearchOpen(false)}
                />
              </div>
            ) : (
              <button 
                className="text-gray-600 hover:text-primary transition-colors"
                onClick={() => setIsSearchOpen(true)}
              >
                <i className="fas fa-search"></i>
              </button>
            )}
            <Button className="bg-primary text-white hover:bg-blue-700 font-medium">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
