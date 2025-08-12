import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Grid, List } from "lucide-react";
import Hero from "@/components/hero";
import Sidebar from "@/components/sidebar";
import PostCard from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PostWithCategory } from "@shared/schema";

export default function Home() {
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [limit, setLimit] = useState(20);

  const { data: posts = [], isLoading } = useQuery<PostWithCategory[]>({
    queryKey: ["/api/posts", { published: true, limit, sort: sortBy }],
  });

  const loadMore = () => {
    setLimit(prev => prev + 20);
  };

  const featuredPost = posts.find(post => post.featured);
  const regularPosts = posts.filter(post => !post.featured);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Hero />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <Sidebar />
            <section className="flex-1">
              <div className="animate-pulse space-y-6">
                <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-slate-200 dark:bg-slate-700 rounded-2xl h-64"></div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Hero />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <Sidebar />
          
          <section className="flex-1">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <h2 className="text-2xl font-bold">Latest Posts</h2>
                <span className="text-slate-500 dark:text-slate-400" data-testid="text-post-count">
                  ({posts.length} articles)
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="comments">Most Commented</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-slate-100 dark:bg-slate-700" : ""}
                  data-testid="button-view-grid"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-slate-100 dark:bg-slate-700" : ""}
                  data-testid="button-view-list"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredPost && (
                <PostCard post={featuredPost} featured={true} />
              )}
              
              {regularPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Load More */}
            {posts.length >= limit && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={loadMore}
                  className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-xl transition-all"
                  data-testid="button-load-more"
                >
                  Load More Posts
                </Button>
              </div>
            )}

            {posts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500 dark:text-slate-400" data-testid="text-no-posts">
                  No posts found. Check back later for new content!
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
