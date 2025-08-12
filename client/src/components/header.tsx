import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, GraduationCap, Menu, Moon, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useThemeContext } from "@/components/theme-provider";
import { useQuery } from "@tanstack/react-query";
import { PostWithCategory } from "@shared/schema";

export default function Header() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useThemeContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const { data: searchResults } = useQuery<PostWithCategory[]>({
    queryKey: ["/api/search", { q: searchQuery }],
    enabled: searchQuery.length > 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white text-xl" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              StudyHub
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`font-medium transition-colors ${
                isActive("/") 
                  ? "text-primary" 
                  : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
              }`}
              data-testid="link-home-nav"
            >
              Home
            </Link>
            <Link 
              href="/categories" 
              className={`font-medium transition-colors ${
                isActive("/categories") 
                  ? "text-primary" 
                  : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
              }`}
              data-testid="link-categories"
            >
              Categories
            </Link>
            <Link 
              href="/admin" 
              className={`font-medium transition-colors ${
                isActive("/admin") 
                  ? "text-primary" 
                  : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
              }`}
              data-testid="link-admin"
            >
              Admin
            </Link>
          </nav>

          {/* Search & Controls */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative hidden sm:block">
              <Input
                type="search"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="input-search"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              
              {/* Search Results Dropdown */}
              {searchResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg max-h-64 overflow-y-auto z-50">
                  {searchResults.map((post) => (
                    <Link
                      key={post.id}
                      href={`/posts/${post.slug}`}
                      className="block p-3 hover:bg-slate-50 dark:hover:bg-slate-700 border-b border-slate-100 dark:border-slate-600 last:border-b-0"
                      onClick={() => setSearchQuery("")}
                      data-testid={`search-result-${post.id}`}
                    >
                      <div className="font-medium text-sm">{post.title}</div>
                      {post.excerpt && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {post.excerpt}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-700">
            <nav className="flex flex-col space-y-2">
              <Link 
                href="/" 
                className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                onClick={() => setShowMobileMenu(false)}
                data-testid="mobile-link-home"
              >
                Home
              </Link>
              <Link 
                href="/categories" 
                className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                onClick={() => setShowMobileMenu(false)}
                data-testid="mobile-link-categories"
              >
                Categories
              </Link>
              <Link 
                href="/admin" 
                className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                onClick={() => setShowMobileMenu(false)}
                data-testid="mobile-link-admin"
              >
                Admin
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
