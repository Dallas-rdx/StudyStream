import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { FolderOpen, Tags, Calculator, FlaskConical, Code, History, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Category, Tag } from "@shared/schema";

const categoryIcons: Record<string, any> = {
  "fas fa-calculator": Calculator,
  "fas fa-flask": FlaskConical,
  "fas fa-code": Code,
  "fas fa-history": History,
  "fas fa-language": Globe,
};

export default function Sidebar() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: tags = [] } = useQuery<Tag[]>({
    queryKey: ["/api/tags"],
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Success!",
      description: "You've been subscribed to our newsletter",
    });
    setEmail("");
  };

  return (
    <aside className="lg:w-80 space-y-6">
      {/* Categories */}
      <Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <FolderOpen className="text-primary mr-2 h-5 w-5" />
            Categories
          </h3>
          <div className="space-y-2">
            {categories.map((category) => {
              const IconComponent = categoryIcons[category.icon || "fas fa-folder"] || FolderOpen;
              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  data-testid={`category-link-${category.slug}`}
                >
                  <span className="flex items-center">
                    <IconComponent 
                      className="mr-2 h-4 w-4" 
                      style={{ color: category.color }}
                    />
                    <span>{category.name}</span>
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {category.postCount}
                  </span>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Popular Tags */}
      <Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Tags className="text-secondary mr-2 h-5 w-5" />
            Popular Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.slug}`}
                className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-sm hover:bg-primary hover:text-white cursor-pointer transition-colors"
                data-testid={`tag-link-${tag.slug}`}
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-gradient-to-br from-primary to-secondary text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
          <p className="text-blue-100 mb-4 text-sm">
            Get the latest study materials and tips delivered to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-3">
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/20 border-white/30 placeholder-white/70 text-white focus:ring-2 focus:ring-white/50 focus:border-transparent"
              data-testid="input-newsletter-email"
            />
            <Button
              type="submit"
              className="w-full bg-white text-primary font-semibold hover:bg-gray-100 transition-colors"
              data-testid="button-newsletter-subscribe"
            >
              Subscribe
            </Button>
          </form>
        </CardContent>
      </Card>
    </aside>
  );
}
