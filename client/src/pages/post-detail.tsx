import { useParams, Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Clock, Heart, MessageCircle, Download, User, Mail } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { PostWithCategory, Comment, insertCommentSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";

const commentFormSchema = insertCommentSchema.extend({
  author: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  content: z.string().min(10, "Comment must be at least 10 characters"),
});

type CommentFormData = z.infer<typeof commentFormSchema>;

export default function PostDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: post, isLoading } = useQuery<PostWithCategory>({
    queryKey: ["/api/posts", slug],
    enabled: !!slug,
  });

  const { data: comments = [] } = useQuery<Comment[]>({
    queryKey: ["/api/posts", post?.id, "comments"],
    enabled: !!post?.id,
  });

  const form = useForm<CommentFormData>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: {
      author: "",
      email: "",
      content: "",
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/posts/${post!.id}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts", slug] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: (data: CommentFormData) => 
      apiRequest("POST", `/api/posts/${post!.id}/comments`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts", post!.id, "comments"] });
      form.reset();
      toast({
        title: "Comment submitted!",
        description: "Your comment has been submitted for review.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit comment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLike = () => {
    if (post) {
      likeMutation.mutate();
    }
  };

  const onSubmit = (data: CommentFormData) => {
    commentMutation.mutate(data);
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
            <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Post Not Found
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The post you're looking for doesn't exist or has been removed.
              </p>
              <Link href="/">
                <Button data-testid="button-back-home">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8" data-testid="link-back">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Posts
        </Link>

        {/* Post Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            {post.category && (
              <Badge 
                className="text-white"
                style={{ backgroundColor: post.category.color || "#3B82F6" }}
                data-testid={`badge-category-${post.category.slug}`}
              >
                {post.category.name}
              </Badge>
            )}
            {post.featured && (
              <Badge className="bg-primary/10 text-primary" data-testid="badge-featured">
                FEATURED
              </Badge>
            )}
          </div>
          
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4" data-testid="title-post">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <div className="flex items-center space-x-6">
              <span className="flex items-center">
                <User className="mr-1 h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center">
                <Clock className="mr-1 h-4 w-4" />
                {post.readTime} min read
              </span>
              <span data-testid="text-post-date">
                {formatDate(post.createdAt!)}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className="flex items-center space-x-1 hover:text-red-500"
                data-testid="button-like-post"
              >
                <Heart className="h-4 w-4" />
                <span>{post.likes}</span>
              </Button>
              <div className="flex items-center space-x-1">
                <MessageCircle className="h-4 w-4" />
                <span data-testid="text-comment-count">{comments.length}</span>
              </div>
              {post.resourceUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  data-testid="button-download-resource"
                >
                  <a href={post.resourceUrl} download>
                    <Download className="mr-1 h-4 w-4" />
                    Download
                  </a>
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.imageUrl && (
          <div className="mb-8 rounded-2xl overflow-hidden">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-64 lg:h-96 object-cover"
            />
          </div>
        )}

        {/* Post Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div 
              className="prose prose-slate dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }}
              data-testid="content-post"
            />
          </CardContent>
        </Card>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="hover:bg-primary hover:text-white cursor-pointer transition-colors"
                  data-testid={`tag-${tag}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Comments Section */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="mr-2 h-5 w-5" />
                Comments ({comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {comments.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400 text-center py-8" data-testid="text-no-comments">
                  No comments yet. Be the first to share your thoughts!
                </p>
              ) : (
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="border-b border-slate-200 dark:border-slate-700 pb-4 last:border-b-0"
                      data-testid={`comment-${comment.id}`}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold">{comment.author}</span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          {formatDate(comment.createdAt!)}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Comment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Leave a Comment</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="author"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              {...field}
                              data-testid="input-comment-author"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              {...field}
                              data-testid="input-comment-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Comment</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Share your thoughts..."
                            rows={4}
                            {...field}
                            data-testid="textarea-comment-content"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={commentMutation.isPending}
                    data-testid="button-submit-comment"
                  >
                    {commentMutation.isPending ? "Submitting..." : "Submit Comment"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
