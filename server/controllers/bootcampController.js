// Bootcamps controller
const prisma = require('../utils/prisma');

// Get all bootcamps
const getAllBootcamps = async (req, res) => {
  try {
    const bootcamps = await prisma.bootcamp.findMany({
      where: req.user ? {} : { published: true }
    });
    res.json(bootcamps);
  } catch (error) {
    console.error('Get bootcamps error:', error);
    res.status(500).json({ error: 'Failed to fetch bootcamps' });
  }
};

// Get bootcamp by slug
const getBootcampBySlug = async (req, res) => {
  try {
    const bootcamp = await prisma.bootcamp.findUnique({
      where: { slug: req.params.slug }
    });
    
    if (!bootcamp || (!bootcamp.published && !req.user)) {
      return res.status(404).json({ error: 'Bootcamp not found' });
    }
    
    res.json(bootcamp);
  } catch (error) {
    console.error('Get bootcamp error:', error);
    res.status(500).json({ error: 'Failed to fetch bootcamp' });
  }
};

// Create bootcamp (protected)
const createBootcamp = async (req, res) => {
  try {
    const { title, slug, description, curriculum, duration, instructor, pricing, published } = req.body;
    
    if (!title || !slug || !description) {
      return res.status(400).json({ error: 'Title, slug, and description are required' });
    }
    
    const bootcamp = await prisma.bootcamp.create({
      data: { title, slug, description, curriculum, duration, instructor, pricing, published: published ?? true }
    });
    
    res.status(201).json(bootcamp);
  } catch (error) {
    console.error('Create bootcamp error:', error);
    res.status(500).json({ error: 'Failed to create bootcamp' });
  }
};

// Update bootcamp (protected)
const updateBootcamp = async (req, res) => {
  try {
    const updates = req.body;
    const bootcamp = await prisma.bootcamp.update({
      where: { id: parseInt(req.params.id) },
      data: updates
    });
    
    res.json(bootcamp);
  } catch (error) {
    console.error('Update bootcamp error:', error);
    res.status(500).json({ error: 'Failed to update bootcamp' });
  }
};

// Delete bootcamp (protected)
const deleteBootcamp = async (req, res) => {
  try {
    await prisma.bootcamp.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: 'Bootcamp deleted successfully' });
  } catch (error) {
    console.error('Delete bootcamp error:', error);
    res.status(500).json({ error: 'Failed to delete bootcamp' });
  }
};

// Get bootcamp applications (protected)
const getBootcampApplications = async (req, res) => {
  try {
    const applications = await prisma.bootcampApplication.findMany({
      where: req.params.id ? { bootcampId: parseInt(req.params.id) } : {},
      include: { bootcamp: true },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json(applications);
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
};

module.exports = {
  getAllBootcamps,
  getBootcampBySlug,
  createBootcamp,
  updateBootcamp,
  deleteBootcamp,
  getBootcampApplications
};
