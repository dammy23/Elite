# Admin Panel API Configuration

Create a `.env` file in the panel directory:

```env
REACT_APP_API_URL=http://localhost:4000/api
```

For production:
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## Admin Login

**Default Credentials:**
- Email: `admin@elite247.com`
- Password: `admin123`

⚠️ **IMPORTANT:** Change these credentials in production!

## Usage Example

```jsx
import { adminApi } from './services/api';

// Login
const response = await adminApi.login({
  email: 'admin@elite247.com',
  password: 'admin123'
});
localStorage.setItem('adminToken', response.data.token);

// Create a service
await adminApi.createService({
  title: 'Cloud Migration',
  slug: 'cloud-migration',
  description: 'Professional cloud migration services',
  published: true
});

// Upload image
const file = document.getElementById('fileInput').files[0];
const uploadResponse = await adminApi.uploadFile(file);
const imageUrl = uploadResponse.data.file.url;

// Get all submissions
const submissions = await adminApi.getContactSubmissions();
```

## Authentication

The API uses JWT tokens. The token is automatically added to all requests via axios interceptors. If authentication fails (401), the user is redirected to the login page.
