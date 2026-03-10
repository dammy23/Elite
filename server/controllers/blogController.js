// Blog controller
const prisma = require('../utils/prisma');

// Get all blog posts
const getAllPosts = async (req, res) => {
  try {
    const { category, limit, page = 1 } = req.query;
    const take = parseInt(limit) || 10;
    const skip = (parseInt(page) - 1) * take;
    
    const where = req.user ? {} : { published: true, draft: false };
    
    if (category) {
      where.categories = { some: { name: category } };
    }
    
    const [posts, total] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        include: { categories: true },
        orderBy: { createdAt: 'desc' },
        take,
        skip
      }),
      prisma.blogPost.count({ where })
    ]);
    
    res.json({
      posts,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
};

// Get post by slug
const getPostBySlug = async (req, res) => {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug: req.params.slug },
      include: { categories: true }
    });
    
    if (!post || ((!post.published || post.draft) && !req.user)) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

// Create post (protected)
const createPost = async (req, res) => {
  try {
    const { title, slug, content, featuredImage, published, draft, seoTitle, seoDescription, tags, categoryIds } = req.body;
    
    if (!title || !slug || !content) {
      return res.status(400).json({ error: 'Title, slug, and content are required' });
    }
    
    const data = {
      title,
      slug,
      content,
      featuredImage,
      published: published ?? false,
      draft: draft ?? true,
      seoTitle,
      seoDescription,
      tags
    };
    
    if (categoryIds && categoryIds.length > 0) {
      data.categories = {
        connect: categoryIds.map(id => ({ id: parseInt(id) }))
      };
    }
    
    const post = await prisma.blogPost.create({
      data,
      include: { categories: true }
    });
    
    res.status(201).json(post);
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Failed to create post' });
  }
};

// Update post (protected)
const updatePost = async (req, res) => {
  try {
    const { categoryIds, ...updates } = req.body;
    
    const data = { ...updates };
    
    if (categoryIds) {
      data.categories = {
        set: categoryIds.map(id => ({ id: parseInt(id) }))
      };
    }
    
    const post = await prisma.blogPost.update({
      where: { id: parseInt(req.params.id) },
      data,
      include: { categories: true }
    });
    
    res.json(post);
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: 'Failed to update post' });
  }
};

// Delete post (protected)
const deletePost = async (req, res) => {
  try {
    await prisma.blogPost.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Failed to delete post' });
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.blogCategory.findMany({
      include: { _count: { select: { posts: true } } }
    });
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

// Create category (protected)
const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    
    const category = await prisma.blogCategory.create({
      data: { name }
    });
    
    res.status(201).json(category);
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
};

module.exports = {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  getAllCategories,
  createCategory
};
