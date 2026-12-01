
import axios from 'axios';

// Create a single Axios instance for the entire application.
// Declare it once in src/services/api.js.

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;
