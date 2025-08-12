import { Link } from "wouter";
import { Heart, MessageCircle, Clock, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PostWithCategory } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface PostCardProps {
  post: PostWithCategory;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/posts/${post.id}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    likeMutation.mutate();
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (featured) {
    return (
      <Card className="md:col-span-2 xl:col-span-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-shadow">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-2/5">
            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-48 lg:h-full object-cover"
              />
            )}
          </div>
          <div className="lg:w-3/5 p-6 lg:p-8">
            <div className="flex items-center space-x-2 mb-3">
              <Badge className="bg-primary/10 text-primary" data-testid="badge-featured">
                FEATURED
              </Badge>
              {post.category && (
                <Badge 
                  className="bg-secondary/10 text-secondary"
                  data-testid={`badge-category-${post.category.slug}`}
                >
                  {post.category.name}
                </Badge>
              )}
            </div>
            <Link href={`/posts/${post.slug}`}>
              <h3 className="text-xl lg:text-2xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer line-clamp-2" data-testid={`title-${post.slug}`}>
                {post.title}
              </h3>
            </Link>
            {post.excerpt && (
              <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3" data-testid={`excerpt-${post.slug}`}>
                {post.excerpt}
              </p>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                <span data-testid={`author-${post.slug}`}>{post.author}</span>
                <span className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {post.readTime} min read
                </span>
                <span data-testid={`date-${post.slug}`}>
                  {formatDate(post.createdAt!)}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLike}
                  className="flex items-center space-x-1 text-slate-500 hover:text-red-500 transition-colors"
                  data-testid={`button-like-${post.slug}`}
                >
                  <Heart className="h-4 w-4" />
                  <span>{post.likes}</span>
                </Button>
                <div className="flex items-center space-x-1 text-slate-500">
                  <MessageCircle className="h-4 w-4" />
                  <span data-testid={`comment-count-${post.slug}`}>
                    {post.commentCount || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all">
      <div className="aspect-video relative">
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute top-4 left-4">
          {post.category && (
            <Badge 
              className="text-white"
              style={{ backgroundColor: post.category.color || "#3B82F6" }}
              data-testid={`badge-category-${post.category.slug}`}
            >
              {post.category.name}
            </Badge>
          )}
        </div>
        {post.resourceUrl && (
          <div className="absolute bottom-4 right-4">
            <Button
              size="icon"
              className="bg-white/90 hover:bg-white text-gray-600 rounded-full"
              data-testid={`button-download-${post.slug}`}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      <CardContent className="p-6">
        <Link href={`/posts/${post.slug}`}>
          <h3 className="text-lg font-bold mb-3 hover:text-primary transition-colors cursor-pointer line-clamp-2" data-testid={`title-${post.slug}`}>
            {post.title}
          </h3>
        </Link>
        {post.excerpt && (
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3" data-testid={`excerpt-${post.slug}`}>
            {post.excerpt}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span data-testid={`author-${post.slug}`}>{post.author}</span>
          <div className="flex items-center space-x-3">
            <span className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {post.readTime} min
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className="flex items-center space-x-1 text-slate-500 hover:text-red-500 transition-colors p-0 h-auto"
              data-testid={`button-like-${post.slug}`}
            >
              <Heart className="h-3 w-3 text-red-500" />
              <span>{post.likes}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
