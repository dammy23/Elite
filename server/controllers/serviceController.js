// Services controller
const prisma = require('../utils/prisma');

// Get all services
const getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      where: req.user ? {} : { published: true }
    });
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
};

// Get service by slug
const getServiceBySlug = async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { slug: req.params.slug }
    });
    
    if (!service || (!service.published && !req.user)) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    res.json(service);
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
};

// Create service (protected)
const createService = async (req, res) => {
  try {
    const { title, slug, description, problems, technologies, benefits, cta, published } = req.body;
    
    if (!title || !slug || !description) {
      return res.status(400).json({ error: 'Title, slug, and description are required' });
    }
    
    const service = await prisma.service.create({
      data: { title, slug, description, problems, technologies, benefits, cta, published: published ?? true }
    });
    
    res.status(201).json(service);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
};

// Update service (protected)
const updateService = async (req, res) => {
  try {
    const updates = req.body;
    const service = await prisma.service.update({
      where: { id: parseInt(req.params.id) },
      data: updates
    });
    
    res.json(service);
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
};

// Delete service (protected)
const deleteService = async (req, res) => {
  try {
    await prisma.service.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
};

module.exports = {
  getAllServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService
};
