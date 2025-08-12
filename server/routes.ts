import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPostSchema, insertCategorySchema, insertTagSchema, insertCommentSchema } from "@shared/schema";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategoryById(req.params.id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const result = insertCategorySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid category data", errors: result.error.issues });
      }
      
      const category = await storage.createCategory(result.data);
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  // Tags
  app.get("/api/tags", async (req, res) => {
    try {
      const tags = await storage.getTags();
      res.json(tags);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tags" });
    }
  });

  app.post("/api/tags", async (req, res) => {
    try {
      const result = insertTagSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid tag data", errors: result.error.issues });
      }
      
      const tag = await storage.createTag(result.data);
      res.status(201).json(tag);
    } catch (error) {
      res.status(500).json({ message: "Failed to create tag" });
    }
  });

  // Posts
  app.get("/api/posts", async (req, res) => {
    try {
      const { 
        categoryId, 
        featured, 
        published = 'true', 
        search, 
        tags,
        limit = '20',
        offset = '0'
      } = req.query;

      const options = {
        categoryId: categoryId as string,
        featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
        published: published === 'true',
        search: search as string,
        tags: tags ? (tags as string).split(',') : undefined,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      };

      const posts = await storage.getPosts(options);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.get("/api/posts/:slug", async (req, res) => {
    try {
      const post = await storage.getPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      // Increment view count
      await storage.incrementPostViews(post.id);
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.post("/api/posts", upload.single('resource'), async (req, res) => {
    try {
      const postData = {
        ...req.body,
        tags: req.body.tags ? JSON.parse(req.body.tags) : [],
        featured: req.body.featured === 'true',
        published: req.body.published === 'true',
        readTime: parseInt(req.body.readTime) || 5,
      };

      if (req.file) {
        postData.resourceUrl = `/uploads/${req.file.filename}`;
      }

      const result = insertPostSchema.safeParse(postData);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid post data", errors: result.error.issues });
      }
      
      const post = await storage.createPost(result.data);
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.put("/api/posts/:id", upload.single('resource'), async (req, res) => {
    try {
      const postData = {
        ...req.body,
        tags: req.body.tags ? JSON.parse(req.body.tags) : undefined,
        featured: req.body.featured ? req.body.featured === 'true' : undefined,
        published: req.body.published ? req.body.published === 'true' : undefined,
        readTime: req.body.readTime ? parseInt(req.body.readTime) : undefined,
      };

      if (req.file) {
        postData.resourceUrl = `/uploads/${req.file.filename}`;
      }

      const post = await storage.updatePost(req.params.id, postData);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to update post" });
    }
  });

  app.post("/api/posts/:id/like", async (req, res) => {
    try {
      const post = await storage.likePost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json({ likes: post.likes });
    } catch (error) {
      res.status(500).json({ message: "Failed to like post" });
    }
  });

  // Comments
  app.get("/api/posts/:postId/comments", async (req, res) => {
    try {
      const comments = await storage.getCommentsByPostId(req.params.postId);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post("/api/posts/:postId/comments", async (req, res) => {
    try {
      const commentData = {
        ...req.body,
        postId: req.params.postId,
      };

      const result = insertCommentSchema.safeParse(commentData);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid comment data", errors: result.error.issues });
      }
      
      const comment = await storage.createComment(result.data);
      res.status(201).json(comment);
    } catch (error) {
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  // Search
  app.get("/api/search", async (req, res) => {
    try {
      const { q, limit = '10' } = req.query;
      
      if (!q || typeof q !== 'string') {
        return res.status(400).json({ message: "Search query is required" });
      }

      const posts = await storage.getPosts({
        search: q,
        published: true,
        limit: parseInt(limit as string),
      });

      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  // Static file serving for uploads
  app.use('/uploads', express.static('uploads'));

  const httpServer = createServer(app);
  return httpServer;
}
