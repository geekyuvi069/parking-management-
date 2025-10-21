// API Service
import axios from 'axios';
import { getMockData } from './mockData.js';

export class ApiService {
    constructor() {
        this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
        this.timeout = 10000;
        this.retryAttempts = 3;
        this.retryDelay = 1000;
        this.useMockData = true; // Set to true to use mock data
        
        this.client = axios.create({
            baseURL: this.baseURL,
            timeout: this.timeout,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    setupInterceptors() {
        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                // Add auth token if available
                const token = this.getAuthToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                // Add request timestamp
                config.metadata = { startTime: new Date() };
                
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response interceptor
        this.client.interceptors.response.use(
            (response) => {
                // Log successful requests
                const duration = new Date() - response.config.metadata.startTime;
                console.log(`API ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status} (${duration}ms)`);
                
                return response;
            },
            async (error) => {
                const originalRequest = error.config;

                // Handle 401 errors (unauthorized)
                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;

                    try {
                        // Try to refresh token
                        await this.refreshToken();
                        
                        // Retry original request
                        const token = this.getAuthToken();
                        if (token) {
                            originalRequest.headers.Authorization = `Bearer ${token}`;
                        }
                        
                        return this.client(originalRequest);
                    } catch (refreshError) {
                        // Refresh failed, redirect to login
                        this.handleAuthError();
                        return Promise.reject(refreshError);
                    }
                }

                // Handle network errors
                if (!error.response) {
                    return this.handleNetworkError(error);
                }

                // Handle other errors
                return this.handleApiError(error);
            }
        );
    }

    getAuthToken() {
        return localStorage.getItem('auth_token');
    }

    async refreshToken() {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await axios.post(`${this.baseURL}/auth/refresh`, {
            refresh_token: refreshToken
        });

        const { access_token, refresh_token: newRefreshToken } = response.data;
        
        localStorage.setItem('auth_token', access_token);
        if (newRefreshToken) {
            localStorage.setItem('refresh_token', newRefreshToken);
        }

        return access_token;
    }

    handleAuthError() {
        // Clear auth data
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('current_user');
        
        // Redirect to login
        if (window.app && window.app.router) {
            window.app.router.navigate('/login');
        }
    }

    handleNetworkError(error) {
        console.error('Network error:', error);
        
        // Show offline message
        if (window.app && window.app.toast) {
            window.app.toast.error('Network error. Please check your connection.');
        }
        
        return Promise.reject({
            ...error,
            message: 'Network error. Please check your connection.',
            isNetworkError: true
        });
    }

    handleApiError(error) {
        const { response } = error;
        
        if (response) {
            const { status, data } = response;
            
            // Log API errors
            console.error(`API Error ${status}:`, data);
            
            // Handle specific error codes
            switch (status) {
                case 400:
                    return Promise.reject({
                        ...error,
                        message: data.message || 'Bad request',
                        validationErrors: data.errors
                    });
                case 403:
                    return Promise.reject({
                        ...error,
                        message: 'Access denied'
                    });
                case 404:
                    return Promise.reject({
                        ...error,
                        message: 'Resource not found'
                    });
                case 422:
                    return Promise.reject({
                        ...error,
                        message: data.message || 'Validation error',
                        validationErrors: data.errors
                    });
                case 429:
                    return Promise.reject({
                        ...error,
                        message: 'Too many requests. Please try again later.'
                    });
                case 500:
                    return Promise.reject({
                        ...error,
                        message: 'Internal server error'
                    });
                default:
                    return Promise.reject({
                        ...error,
                        message: data.message || 'An error occurred'
                    });
            }
        }
        
        return Promise.reject(error);
    }

    // HTTP Methods
    async get(url, params = {}, config = {}) {
        // Use mock data if enabled or if there's a connection error
        if (this.useMockData) {
            try {
                console.log(`Using mock data for: ${url}`);
                return getMockData(url, params);
            } catch (error) {
                console.error('Error with mock data:', error);
                // Fall back to real API if mock fails
            }
        }
        
        // Add params to config
        const configWithParams = { ...config };
        if (Object.keys(params).length > 0) {
            configWithParams.params = params;
        }
        
        return this.client.get(url, configWithParams);
    }

    async post(url, data = {}, config = {}) {
        return this.client.post(url, data, config);
    }

    async put(url, data = {}, config = {}) {
        return this.client.put(url, data, config);
    }

    async patch(url, data = {}, config = {}) {
        return this.client.patch(url, data, config);
    }

    async delete(url, config = {}) {
        return this.client.delete(url, config);
    }

    // File upload
    async upload(url, file, onProgress = null) {
        const formData = new FormData();
        formData.append('file', file);

        return this.client.post(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onProgress(percentCompleted);
                }
            },
        });
    }

    // Batch requests
    async batch(requests) {
        const promises = requests.map(request => {
            const { method, url, data, config } = request;
            return this[method](url, data, config);
        });

        return Promise.allSettled(promises);
    }

    // Retry mechanism
    async retry(fn, attempts = this.retryAttempts) {
        try {
            return await fn();
        } catch (error) {
            if (attempts > 0 && this.shouldRetry(error)) {
                await this.delay(this.retryDelay);
                return this.retry(fn, attempts - 1);
            }
            throw error;
        }
    }

    shouldRetry(error) {
        // Retry on network errors or 5xx errors
        return !error.response || error.response.status >= 500;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Utility methods
    buildQueryString(params) {
        const searchParams = new URLSearchParams();
        
        Object.keys(params).forEach(key => {
            const value = params[key];
            if (value !== null && value !== undefined && value !== '') {
                if (Array.isArray(value)) {
                    value.forEach(item => searchParams.append(key, item));
                } else {
                    searchParams.append(key, value);
                }
            }
        });
        
        return searchParams.toString();
    }

    buildURL(url, params = {}) {
        const queryString = this.buildQueryString(params);
        return queryString ? `${url}?${queryString}` : url;
    }

    // Request cancellation
    createCancelToken() {
        return axios.CancelToken.source();
    }

    isCancel(error) {
        return axios.isCancel(error);
    }
}
