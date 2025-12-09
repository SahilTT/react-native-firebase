import axios, {AxiosInstance, AxiosResponse} from 'axios';
import {ApiUser} from '../models/UserModels';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    // Using JSONPlaceholder as a sample API
    this.api = axios.create({
      baseURL: 'https://jsonplaceholder.typicode.com',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      config => {
        // You can add auth tokens here if needed
        // config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      error => {
        return Promise.reject(error);
      },
    );

    // Response interceptor
    this.api.interceptors.response.use(
      response => response,
      error => {
        const message = error.response?.data?.message || error.message;
        return Promise.reject(new Error(message));
      },
    );
  }

  /**
   * Fetch all users from the API
   */
  async fetchUsers(): Promise<ApiUser[]> {
    try {
      const response: AxiosResponse<ApiUser[]> = await this.api.get('/users');
      return response.data;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch users');
    }
  }

  /**
   * Fetch a single user by ID
   */
  async fetchUserById(id: number): Promise<ApiUser> {
    try {
      const response: AxiosResponse<ApiUser> = await this.api.get(
        `/users/${id}`,
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch user');
    }
  }
}

export default new ApiService();
