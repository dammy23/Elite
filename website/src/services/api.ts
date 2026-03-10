// API Configuration for Website Frontend
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API Services
export const apiService = {
  // Pages
  getPages: () => api.get('/pages'),
  getPageBySlug: (slug) => api.get(`/pages/${slug}`),
  
  // Services
  getServices: () => api.get('/services'),
  getServiceBySlug: (slug) => api.get(`/services/${slug}`),
  
  // Bootcamps
  getBootcamps: () => api.get('/bootcamps'),
  getBootcampBySlug: (slug) => api.get(`/bootcamps/${slug}`),
  applyToBootcamp: (data) => api.post('/bootcamp-applications', data),
  
  // Blog
  getBlogPosts: (params) => api.get('/blog', { params }),
  getBlogPostBySlug: (slug) => api.get(`/blog/${slug}`),
  getBlogCategories: () => api.get('/blog/categories/all'),
  
  // Team
  getTeamMembers: () => api.get('/team'),
  
  // Testimonials
  getTestimonials: () => api.get('/testimonials'),
  
  // Contact
  submitContact: (data) => api.post('/contact', data),
};

export default api;
