// API Configuration for Admin Panel
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/authentication/sign-in';
    }
    return Promise.reject(error);
  }
);

// Admin API Services
export const adminApi = {
  // Authentication
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  register: (userData) => api.post('/auth/register', userData),
  
  // Pages Management
  getPages: () => api.get('/pages'),
  getPage: (id) => api.get(`/pages/${id}`),
  createPage: (data) => api.post('/pages', data),
  updatePage: (id, data) => api.put(`/pages/${id}`, data),
  deletePage: (id) => api.delete(`/pages/${id}`),
  
  // Services Management
  getServices: () => api.get('/services'),
  getService: (id) => api.get(`/services/${id}`),
  createService: (data) => api.post('/services', data),
  updateService: (id, data) => api.put(`/services/${id}`, data),
  deleteService: (id) => api.delete(`/services/${id}`),
  
  // Bootcamps Management
  getBootcamps: () => api.get('/bootcamps'),
  getBootcamp: (id) => api.get(`/bootcamps/${id}`),
  createBootcamp: (data) => api.post('/bootcamps', data),
  updateBootcamp: (id, data) => api.put(`/bootcamps/${id}`, data),
  deleteBootcamp: (id) => api.delete(`/bootcamps/${id}`),
  getBootcampApplications: (id) => api.get(`/bootcamps/${id}/applications`),
  
  // Blog Management
  getBlogPosts: (params) => api.get('/blog', { params }),
  getBlogPost: (id) => api.get(`/blog/${id}`),
  createBlogPost: (data) => api.post('/blog', data),
  updateBlogPost: (id, data) => api.put(`/blog/${id}`, data),
  deleteBlogPost: (id) => api.delete(`/blog/${id}`),
  getBlogCategories: () => api.get('/blog/categories/all'),
  createBlogCategory: (data) => api.post('/blog/categories', data),
  
  // Team Management
  getTeamMembers: () => api.get('/team'),
  createTeamMember: (data) => api.post('/team', data),
  updateTeamMember: (id, data) => api.put(`/team/${id}`, data),
  deleteTeamMember: (id) => api.delete(`/team/${id}`),
  
  // Testimonials Management
  getTestimonials: () => api.get('/testimonials'),
  createTestimonial: (data) => api.post('/testimonials', data),
  updateTestimonial: (id, data) => api.put(`/testimonials/${id}`, data),
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`),
  
  // Form Submissions
  getContactSubmissions: () => api.get('/contact-submissions'),
  
  // File Upload
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload/single', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  
  uploadFiles: (files) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return api.post('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
