// Pages controller
const prisma = require('../utils/prisma');

// Get all pages
const getAllPages = async (req, res) => {
  try {
    const pages = await prisma.page.findMany({
      where: req.user ? {} : { published: true }
    });
    res.json(pages);
  } catch (error) {
    console.error('Get pages error:', error);
    res.status(500).json({ error: 'Failed to fetch pages' });
  }
};

// Get page by slug
const getPageBySlug = async (req, res) => {
  try {
    const page = await prisma.page.findUnique({
      where: { slug: req.params.slug }
    });
    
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
    const { slug, title, content, published } = req.body;
    
    if (!slug || !title || !content) {
      return res.status(400).json({ error: 'Slug, title, and content are required' });
    }
    
    const page = await prisma.page.create({
      data: { slug, title, content, published: published || true }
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
    const { title, content, published } = req.body;
    
    const page = await prisma.page.update({
      where: { id: parseInt(req.params.id) },
      data: { title, content, published }
    });
    
    res.json(page);
  } catch (error) {
    console.error('Update page error:', error);
    res.status(500).json({ error: 'Failed to update page' });
  }
};

// Delete page (protected)
const deletePage = async (req, res) => {
  try {
    await prisma.page.delete({
      where: { id: parseInt(req.params.id) }
    });
    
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
