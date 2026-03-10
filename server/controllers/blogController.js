// Blog controller
const BlogPost = require('../models/BlogPost');
const BlogCategory = require('../models/BlogCategory');

// Get all blog posts
const getAllPosts = async (req, res) => {
  try {
    const { category, limit, page = 1 } = req.query;
    const take = parseInt(limit) || 10;
    const skip = (parseInt(page) - 1) * take;
    
    const filter = req.user ? {} : { published: true };
    
    if (category) {
      const cat = await BlogCategory.findOne({ slug: category });
      if (cat) {
        filter.categories = cat._id;
      }
    }
    
    const [posts, total] = await Promise.all([
      BlogPost.find(filter)
        .populate('categories', 'name slug')
        .populate('author', 'name email')
        .sort({ createdAt: -1 })
        .limit(take)
        .skip(skip),
      BlogPost.countDocuments(filter)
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
    const post = await BlogPost.findOne({ slug: req.params.slug })
      .populate('categories', 'name slug')
      .populate('author', 'name email');
    
    if (!post || (!post.published && !req.user)) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    // Increment views
    post.views += 1;
    await post.save();
    
    res.json(post);
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

// Create post (protected)
const createPost = async (req, res) => {
  try {
    const { title, slug, content, excerpt, featuredImage, published, categoryIds, tags, metaDescription, metaKeywords } = req.body;
    
    if (!title || !slug || !content) {
      return res.status(400).json({ error: 'Title, slug, and content are required' });
    }
    
    const postData = {
      title,
      slug,
      content,
      excerpt,
      featuredImage,
      published: published ?? false,
      author: req.user.userId,
      tags,
      metaDescription,
      metaKeywords,
      publishedAt: published ? new Date() : null
    };
    
    if (categoryIds && categoryIds.length > 0) {
      postData.categories = categoryIds;
    }
    
    const post = await BlogPost.create(postData);
    await post.populate(['categories', 'author']);
    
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
    
    if (categoryIds) {
      updates.categories = categoryIds;
    }
    
    // If publishing now and wasn't published before, set publishedAt
    if (updates.published && !updates.publishedAt) {
      const existingPost = await BlogPost.findById(req.params.id);
      if (!existingPost.published) {
        updates.publishedAt = new Date();
      }
    }
    
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate(['categories', 'author']);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: 'Failed to update post' });
  }
};

// Delete post (protected)
const deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Failed to delete post' });
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await BlogCategory.find();
    
    // Add post count to each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await BlogPost.countDocuments({ categories: cat._id });
        return {
          ...cat.toObject(),
          postCount: count
        };
      })
    );
    
    res.json(categoriesWithCount);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

// Create category (protected)
const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    
    if (!name || !slug) {
      return res.status(400).json({ error: 'Name and slug are required' });
    }
    
    const category = await BlogCategory.create({ name, slug, description });
    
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
