import { 
  type Category, 
  type InsertCategory, 
  type Tag, 
  type InsertTag, 
  type Post, 
  type InsertPost, 
  type Comment, 
  type InsertComment, 
  type PostWithCategory 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Tags
  getTags(): Promise<Tag[]>;
  getTagById(id: string): Promise<Tag | undefined>;
  getTagBySlug(slug: string): Promise<Tag | undefined>;
  createTag(tag: InsertTag): Promise<Tag>;
  updateTag(id: string, tag: Partial<InsertTag>): Promise<Tag | undefined>;
  deleteTag(id: string): Promise<boolean>;

  // Posts
  getPosts(options?: { 
    categoryId?: string; 
    featured?: boolean; 
    published?: boolean; 
    search?: string; 
    tags?: string[];
    limit?: number;
    offset?: number;
  }): Promise<PostWithCategory[]>;
  getPostById(id: string): Promise<PostWithCategory | undefined>;
  getPostBySlug(slug: string): Promise<PostWithCategory | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, post: Partial<InsertPost>): Promise<Post | undefined>;
  deletePost(id: string): Promise<boolean>;
  incrementPostViews(id: string): Promise<void>;
  likePost(id: string): Promise<Post | undefined>;

  // Comments
  getCommentsByPostId(postId: string): Promise<Comment[]>;
  getCommentById(id: string): Promise<Comment | undefined>;
  createComment(comment: InsertComment): Promise<Comment>;
  approveComment(id: string): Promise<Comment | undefined>;
  deleteComment(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private tags: Map<string, Tag>;
  private posts: Map<string, Post>;
  private comments: Map<string, Comment>;

  constructor() {
    this.categories = new Map();
    this.tags = new Map();
    this.posts = new Map();
    this.comments = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const mathCategory: Category = {
      id: randomUUID(),
      name: "Mathematics",
      slug: "mathematics",
      description: "Mathematical concepts and problem solving",
      icon: "fas fa-calculator",
      color: "#3B82F6",
      postCount: 5,
    };
    this.categories.set(mathCategory.id, mathCategory);

    const scienceCategory: Category = {
      id: randomUUID(),
      name: "Science",
      slug: "science",
      description: "Scientific discoveries and explanations",
      icon: "fas fa-flask",
      color: "#10B981",
      postCount: 3,
    };
    this.categories.set(scienceCategory.id, scienceCategory);

    const programmingCategory: Category = {
      id: randomUUID(),
      name: "Programming",
      slug: "programming",
      description: "Programming languages and software development",
      icon: "fas fa-code",
      color: "#8B5CF6",
      postCount: 4,
    };
    this.categories.set(programmingCategory.id, programmingCategory);

    // Seed tags
    const tags = [
      { name: "calculus", slug: "calculus" },
      { name: "physics", slug: "physics" },
      { name: "exam prep", slug: "exam-prep" },
      { name: "study tips", slug: "study-tips" },
      { name: "algorithms", slug: "algorithms" },
      { name: "chemistry", slug: "chemistry" },
    ];

    tags.forEach(tag => {
      const newTag: Tag = {
        id: randomUUID(),
        name: tag.name,
        slug: tag.slug,
      };
      this.tags.set(newTag.id, newTag);
    });

    // Seed posts
    const posts = [
      {
        title: "Complete Guide to Differential Calculus: From Basics to Advanced Applications",
        slug: "complete-guide-differential-calculus",
        excerpt: "Master the fundamentals of differential calculus with step-by-step explanations, practical examples, and problem-solving techniques that will help you excel in your mathematics studies.",
        content: "# Complete Guide to Differential Calculus\n\nDifferential calculus is a fundamental branch of mathematics that deals with rates of change and slopes of curves...",
        author: "Dr. Sarah Mitchell",
        categoryId: mathCategory.id,
        tags: ["calculus", "study tips"],
        featured: true,
        published: true,
        readTime: 12,
        likes: 42,
        views: 1250,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
        resourceUrl: null,
      },
      {
        title: "Understanding Quantum Mechanics: A Beginner's Guide to Wave-Particle Duality",
        slug: "understanding-quantum-mechanics-wave-particle-duality",
        excerpt: "Dive into the fascinating world of quantum physics and learn how particles can behave as both waves and particles simultaneously.",
        content: "# Understanding Quantum Mechanics\n\nQuantum mechanics is one of the most intriguing and counterintuitive areas of physics...",
        author: "Prof. James Wilson",
        categoryId: scienceCategory.id,
        tags: ["physics", "exam prep"],
        featured: false,
        published: true,
        readTime: 8,
        likes: 28,
        views: 890,
        imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop",
        resourceUrl: null,
      },
      {
        title: "Data Structures and Algorithms: Essential Concepts for Computer Science Students",
        slug: "data-structures-algorithms-essential-concepts",
        excerpt: "Master the fundamental building blocks of programming with comprehensive coverage of arrays, linked lists, trees, and sorting algorithms.",
        content: "# Data Structures and Algorithms\n\nData structures and algorithms form the foundation of computer science...",
        author: "Alex Chen",
        categoryId: programmingCategory.id,
        tags: ["algorithms", "study tips"],
        featured: false,
        published: true,
        readTime: 15,
        likes: 67,
        views: 2100,
        imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
        resourceUrl: null,
      }
    ];

    posts.forEach(postData => {
      const post: Post = {
        id: randomUUID(),
        ...postData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.posts.set(post.id, post);
    });
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(c => c.slug === slug);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = { 
      ...category, 
      id,
      postCount: 0,
      color: category.color || "#3B82F6",
      description: category.description || null,
      icon: category.icon || "fas fa-folder",
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categories.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...category };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Tags
  async getTags(): Promise<Tag[]> {
    return Array.from(this.tags.values());
  }

  async getTagById(id: string): Promise<Tag | undefined> {
    return this.tags.get(id);
  }

  async getTagBySlug(slug: string): Promise<Tag | undefined> {
    return Array.from(this.tags.values()).find(t => t.slug === slug);
  }

  async createTag(tag: InsertTag): Promise<Tag> {
    const id = randomUUID();
    const newTag: Tag = { ...tag, id };
    this.tags.set(id, newTag);
    return newTag;
  }

  async updateTag(id: string, tag: Partial<InsertTag>): Promise<Tag | undefined> {
    const existing = this.tags.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...tag };
    this.tags.set(id, updated);
    return updated;
  }

  async deleteTag(id: string): Promise<boolean> {
    return this.tags.delete(id);
  }

  // Posts
  async getPosts(options: { 
    categoryId?: string; 
    featured?: boolean; 
    published?: boolean; 
    search?: string; 
    tags?: string[];
    limit?: number;
    offset?: number;
  } = {}): Promise<PostWithCategory[]> {
    let posts = Array.from(this.posts.values());

    // Filter by published status
    if (options.published !== undefined) {
      posts = posts.filter(p => p.published === options.published);
    }

    // Filter by category
    if (options.categoryId) {
      posts = posts.filter(p => p.categoryId === options.categoryId);
    }

    // Filter by featured status
    if (options.featured !== undefined) {
      posts = posts.filter(p => p.featured === options.featured);
    }

    // Filter by search
    if (options.search) {
      const searchLower = options.search.toLowerCase();
      posts = posts.filter(p => 
        p.title.toLowerCase().includes(searchLower) ||
        p.excerpt?.toLowerCase().includes(searchLower) ||
        p.content.toLowerCase().includes(searchLower)
      );
    }

    // Filter by tags
    if (options.tags && options.tags.length > 0) {
      posts = posts.filter(p => 
        options.tags!.some(tag => p.tags?.includes(tag))
      );
    }

    // Sort by creation date (newest first)
    posts.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());

    // Apply pagination
    if (options.offset) {
      posts = posts.slice(options.offset);
    }
    if (options.limit) {
      posts = posts.slice(0, options.limit);
    }

    // Add category information and comment count
    return posts.map(post => {
      const category = post.categoryId ? this.categories.get(post.categoryId) : undefined;
      const commentCount = Array.from(this.comments.values()).filter(c => c.postId === post.id).length;
      return {
        ...post,
        category,
        commentCount,
      };
    });
  }

  async getPostById(id: string): Promise<PostWithCategory | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;

    const category = post.categoryId ? this.categories.get(post.categoryId) : undefined;
    const commentCount = Array.from(this.comments.values()).filter(c => c.postId === id).length;
    
    return {
      ...post,
      category,
      commentCount,
    };
  }

  async getPostBySlug(slug: string): Promise<PostWithCategory | undefined> {
    const post = Array.from(this.posts.values()).find(p => p.slug === slug);
    if (!post) return undefined;

    const category = post.categoryId ? this.categories.get(post.categoryId) : undefined;
    const commentCount = Array.from(this.comments.values()).filter(c => c.postId === post.id).length;
    
    return {
      ...post,
      category,
      commentCount,
    };
  }

  async createPost(post: InsertPost): Promise<Post> {
    const id = randomUUID();
    const newPost: Post = { 
      ...post, 
      id,
      likes: 0,
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      excerpt: post.excerpt || null,
      tags: post.tags || [],
      categoryId: post.categoryId || null,
      featured: post.featured || false,
      published: post.published || false,
      readTime: post.readTime || 5,
      imageUrl: post.imageUrl || null,
      resourceUrl: post.resourceUrl || null,
    };
    this.posts.set(id, newPost);

    // Update category post count
    if (post.categoryId) {
      const category = this.categories.get(post.categoryId);
      if (category) {
        category.postCount = (category.postCount || 0) + 1;
        this.categories.set(post.categoryId, category);
      }
    }

    return newPost;
  }

  async updatePost(id: string, post: Partial<InsertPost>): Promise<Post | undefined> {
    const existing = this.posts.get(id);
    if (!existing) return undefined;
    
    const updated = { 
      ...existing, 
      ...post, 
      updatedAt: new Date(),
    };
    this.posts.set(id, updated);
    return updated;
  }

  async deletePost(id: string): Promise<boolean> {
    const post = this.posts.get(id);
    if (!post) return false;

    // Update category post count
    if (post.categoryId) {
      const category = this.categories.get(post.categoryId);
      if (category && (category.postCount || 0) > 0) {
        category.postCount = (category.postCount || 0) - 1;
        this.categories.set(post.categoryId, category);
      }
    }

    return this.posts.delete(id);
  }

  async incrementPostViews(id: string): Promise<void> {
    const post = this.posts.get(id);
    if (post) {
      post.views = (post.views || 0) + 1;
      this.posts.set(id, post);
    }
  }

  async likePost(id: string): Promise<Post | undefined> {
    const post = this.posts.get(id);
    if (post) {
      post.likes = (post.likes || 0) + 1;
      this.posts.set(id, post);
      return post;
    }
    return undefined;
  }

  // Comments
  async getCommentsByPostId(postId: string): Promise<Comment[]> {
    return Array.from(this.comments.values())
      .filter(c => c.postId === postId && c.approved)
      .sort((a, b) => new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime());
  }

  async getCommentById(id: string): Promise<Comment | undefined> {
    return this.comments.get(id);
  }

  async createComment(comment: InsertComment): Promise<Comment> {
    const id = randomUUID();
    const newComment: Comment = { 
      ...comment, 
      id,
      approved: false,
      createdAt: new Date(),
    };
    this.comments.set(id, newComment);
    return newComment;
  }

  async approveComment(id: string): Promise<Comment | undefined> {
    const comment = this.comments.get(id);
    if (comment) {
      comment.approved = true;
      this.comments.set(id, comment);
      return comment;
    }
    return undefined;
  }

  async deleteComment(id: string): Promise<boolean> {
    return this.comments.delete(id);
  }
}

export const storage = new MemStorage();
