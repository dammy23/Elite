// Pages controller
const Page = require('../models/Page');

// Get all pages
const getAllPages = async (req, res) => {
  try {
    const filter = req.user ? {} : { published: true };
    const pages = await Page.find(filter);
    res.json(pages);
  } catch (error) {
    console.error('Get pages error:', error);
    res.status(500).json({ error: 'Failed to fetch pages' });
  }
};

// Get page by slug
const getPageBySlug = async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug });
    
    if (!page || (!page.published && !req.user)) {
      return res.status(404).json({ error: 'Page not found' });
    }
    
    res.json(page);
  } catch (error) {
    console.error('Get page error:', error);
    res.status(500).json({ error: 'Failed to fetch page' });
  }
};

// Create page (protected)
const createPage = async (req, res) => {
  try {
    const { slug, title, content, published, metaDescription, metaKeywords } = req.body;
    
    if (!slug || !title || !content) {
      return res.status(400).json({ error: 'Slug, title, and content are required' });
    }
    
    const page = await Page.create({ 
      slug, 
      title, 
      content, 
      published: published !== undefined ? published : true,
      metaDescription,
      metaKeywords
    });
    
    res.status(201).json(page);
  } catch (error) {
    console.error('Create page error:', error);
    res.status(500).json({ error: 'Failed to create page' });
  }
};

// Update page (protected)
const updatePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }
    
    res.json(page);
  } catch (error) {
    console.error('Update page error:', error);
    res.status(500).json({ error: 'Failed to update page' });
  }
};

// Delete page (protected)
const deletePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);
    
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }
    
    res.json({ message: 'Page deleted successfully' });
  } catch (error) {
    console.error('Delete page error:', error);
    res.status(500).json({ error: 'Failed to delete page' });
  }
};

module.exports = {
  getAllPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
};
