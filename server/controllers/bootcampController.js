// Bootcamps controller
const Bootcamp = require('../models/Bootcamp');
const BootcampApplication = require('../models/BootcampApplication');

// Get all bootcamps
const getAllBootcamps = async (req, res) => {
  try {
    const filter = req.user ? {} : { active: true };
    const bootcamps = await Bootcamp.find(filter).sort({ createdAt: -1 });
    res.json(bootcamps);
  } catch (error) {
    console.error('Get bootcamps error:', error);
    res.status(500).json({ error: 'Failed to fetch bootcamps' });
  }
};

// Get bootcamp by slug
const getBootcampBySlug = async (req, res) => {
  try {
    const bootcamp = await Bootcamp.findOne({ slug: req.params.slug });
    
    if (!bootcamp || (!bootcamp.active && !req.user)) {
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
    const { title, slug, description, duration, level, price } = req.body;
    
    if (!title || !slug || !description || !duration || !level || price === undefined) {
      return res.status(400).json({ error: 'Title, slug, description, duration, level, and price are required' });
    }
    
    const bootcamp = await Bootcamp.create(req.body);
    
    res.status(201).json(bootcamp);
  } catch (error) {
    console.error('Create bootcamp error:', error);
    res.status(500).json({ error: 'Failed to create bootcamp' });
  }
};

// Update bootcamp (protected)
const updateBootcamp = async (req, res) => {
  try {
    const bootcamp = await Bootcamp.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!bootcamp) {
      return res.status(404).json({ error: 'Bootcamp not found' });
    }
    
    res.json(bootcamp);
  } catch (error) {
    console.error('Update bootcamp error:', error);
    res.status(500).json({ error: 'Failed to update bootcamp' });
  }
};

// Delete bootcamp (protected)
const deleteBootcamp = async (req, res) => {
  try {
    const bootcamp = await Bootcamp.findByIdAndDelete(req.params.id);
    
    if (!bootcamp) {
      return res.status(404).json({ error: 'Bootcamp not found' });
    }
    
    res.json({ message: 'Bootcamp deleted successfully' });
  } catch (error) {
    console.error('Delete bootcamp error:', error);
    res.status(500).json({ error: 'Failed to delete bootcamp' });
  }
};

// Get bootcamp applications (protected)
const getBootcampApplications = async (req, res) => {
  try {
    const filter = req.params.id ? { bootcamp: req.params.id } : {};
    const applications = await BootcampApplication.find(filter)
      .populate('bootcamp', 'title slug')
      .sort({ createdAt: -1 });
    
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
