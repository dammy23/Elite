# Website API Configuration

Create a `.env` file in the website directory:

```env
VITE_API_URL=http://localhost:4000/api
```

For production:
```env
VITE_API_URL=https://your-backend-domain.com/api
```

## Usage Example

```tsx
import { apiService } from './services/api';

// Fetch services
const services = await apiService.getServices();

// Submit contact form
await apiService.submitContact({
  name: 'John Doe',
  email: 'john@example.com',
  message: 'Hello!'
});

// Get blog posts with pagination
const posts = await apiService.getBlogPosts({ page: 1, limit: 10 });
```
