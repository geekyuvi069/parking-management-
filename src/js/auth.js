// Authentication Service
import { ApiService } from './api.js';
import { ToastService } from './utils.js';

export class AuthService {
    constructor() {
        this.api = new ApiService();
        this.toast = new ToastService();
        this.currentUser = null;
        this.token = null;
        this.refreshToken = null;
        this.authStateListeners = [];
        this.isInitialized = false;
    }

    async init() {
        try {
            // Load stored authentication data
            this.loadStoredAuth();
            
            // Validate token if exists
            if (this.token) {
                await this.validateToken();
            }
            
            this.isInitialized = true;
        } catch (error) {
            console.error('Auth initialization failed:', error);
            this.clearAuth();
        }
    }

    loadStoredAuth() {
        try {
            this.token = localStorage.getItem('auth_token');
            this.refreshToken = localStorage.getItem('refresh_token');
            this.currentUser = JSON.parse(localStorage.getItem('current_user') || 'null');
        } catch (error) {
            console.error('Failed to load stored auth:', error);
            this.clearAuth();
        }
    }

    async validateToken() {
        try {
            const response = await this.api.get('/auth/validate');
            this.currentUser = response.data.user;
            this.saveAuth();
            this.notifyAuthStateChange(this.currentUser);
        } catch (error) {
            console.error('Token validation failed:', error);
            await this.refreshAuthToken();
        }
    }

    async refreshAuthToken() {
        try {
            if (!this.refreshToken) {
                throw new Error('No refresh token available');
            }

            const response = await this.api.post('/auth/refresh', {
                refresh_token: this.refreshToken
            });

            this.token = response.data.access_token;
            this.refreshToken = response.data.refresh_token;
            this.currentUser = response.data.user;
            
            this.saveAuth();
            this.notifyAuthStateChange(this.currentUser);
        } catch (error) {
            console.error('Token refresh failed:', error);
            this.clearAuth();
            this.notifyAuthStateChange(null);
        }
    }

    async login(credentials) {
        try {
            const response = await this.api.post('/auth/login', credentials);
            
            this.token = response.data.access_token;
            this.refreshToken = response.data.refresh_token;
            this.currentUser = response.data.user;
            
            this.saveAuth();
            this.notifyAuthStateChange(this.currentUser);
            
            this.toast.success(`Welcome back, ${this.currentUser.name}!`);
            return this.currentUser;
        } catch (error) {
            console.error('Login failed:', error);
            this.toast.error(error.response?.data?.message || 'Login failed');
            throw error;
        }
    }

    async register(userData) {
        try {
            const response = await this.api.post('/auth/register', userData);
            
            this.token = response.data.access_token;
            this.refreshToken = response.data.refresh_token;
            this.currentUser = response.data.user;
            
            this.saveAuth();
            this.notifyAuthStateChange(this.currentUser);
            
            this.toast.success('Account created successfully!');
            return this.currentUser;
        } catch (error) {
            console.error('Registration failed:', error);
            this.toast.error(error.response?.data?.message || 'Registration failed');
            throw error;
        }
    }

    async logout() {
        try {
            if (this.token) {
                await this.api.post('/auth/logout', {
                    refresh_token: this.refreshToken
                });
            }
        } catch (error) {
            console.error('Logout API call failed:', error);
        } finally {
            this.clearAuth();
            this.notifyAuthStateChange(null);
            this.toast.success('Logged out successfully');
        }
    }

    async forgotPassword(email) {
        try {
            await this.api.post('/auth/forgot-password', { email });
            this.toast.success('Password reset email sent');
        } catch (error) {
            console.error('Forgot password failed:', error);
            this.toast.error(error.response?.data?.message || 'Failed to send reset email');
            throw error;
        }
    }

    async resetPassword(token, password) {
        try {
            await this.api.post('/auth/reset-password', {
                token,
                password
            });
            this.toast.success('Password reset successfully');
        } catch (error) {
            console.error('Reset password failed:', error);
            this.toast.error(error.response?.data?.message || 'Password reset failed');
            throw error;
        }
    }

    async updateProfile(profileData) {
        try {
            const response = await this.api.put('/auth/profile', profileData);
            this.currentUser = response.data.user;
            this.saveAuth();
            this.notifyAuthStateChange(this.currentUser);
            this.toast.success('Profile updated successfully');
            return this.currentUser;
        } catch (error) {
            console.error('Profile update failed:', error);
            this.toast.error(error.response?.data?.message || 'Profile update failed');
            throw error;
        }
    }

    async changePassword(currentPassword, newPassword) {
        try {
            await this.api.put('/auth/change-password', {
                current_password: currentPassword,
                new_password: newPassword
            });
            this.toast.success('Password changed successfully');
        } catch (error) {
            console.error('Password change failed:', error);
            this.toast.error(error.response?.data?.message || 'Password change failed');
            throw error;
        }
    }

    saveAuth() {
        try {
            if (this.token) {
                localStorage.setItem('auth_token', this.token);
            }
            if (this.refreshToken) {
                localStorage.setItem('refresh_token', this.refreshToken);
            }
            if (this.currentUser) {
                localStorage.setItem('current_user', JSON.stringify(this.currentUser));
            }
        } catch (error) {
            console.error('Failed to save auth data:', error);
        }
    }

    clearAuth() {
        this.token = null;
        this.refreshToken = null;
        this.currentUser = null;
        
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('current_user');
    }

    notifyAuthStateChange(user) {
        this.authStateListeners.forEach(listener => {
            try {
                listener(user);
            } catch (error) {
                console.error('Auth state listener error:', error);
            }
        });
    }

    onAuthStateChange(listener) {
        this.authStateListeners.push(listener);
        
        // Return unsubscribe function
        return () => {
            const index = this.authStateListeners.indexOf(listener);
            if (index > -1) {
                this.authStateListeners.splice(index, 1);
            }
        };
    }

    // Getters
    getCurrentUser() {
        return this.currentUser;
    }

    getToken() {
        return this.token;
    }

    isAuthenticated() {
        return !!(this.token && this.currentUser);
    }

    hasRole(role) {
        return this.currentUser?.role === role;
    }

    hasAnyRole(roles) {
        return roles.includes(this.currentUser?.role);
    }

    // Validation helpers
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePassword(password) {
        const minLength = 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        return {
            isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers,
            errors: {
                minLength: password.length < minLength,
                noUpperCase: !hasUpperCase,
                noLowerCase: !hasLowerCase,
                noNumbers: !hasNumbers,
                noSpecialChar: !hasSpecialChar
            },
            strength: this.calculatePasswordStrength(password)
        };
    }

    calculatePasswordStrength(password) {
        let score = 0;
        
        if (password.length >= 8) score += 1;
        if (password.length >= 12) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[a-z]/.test(password)) score += 1;
        if (/\d/.test(password)) score += 1;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
        
        if (score <= 2) return 'weak';
        if (score <= 4) return 'medium';
        return 'strong';
    }

    validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    // Form validation
    validateLoginForm(data) {
        const errors = {};
        
        if (!data.email) {
            errors.email = 'Email is required';
        } else if (!this.validateEmail(data.email)) {
            errors.email = 'Please enter a valid email';
        }
        
        if (!data.password) {
            errors.password = 'Password is required';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    validateRegisterForm(data) {
        const errors = {};
        
        if (!data.name) {
            errors.name = 'Name is required';
        } else if (data.name.length < 2) {
            errors.name = 'Name must be at least 2 characters';
        }
        
        if (!data.email) {
            errors.email = 'Email is required';
        } else if (!this.validateEmail(data.email)) {
            errors.email = 'Please enter a valid email';
        }
        
        if (!data.phone) {
            errors.phone = 'Phone number is required';
        } else if (!this.validatePhone(data.phone)) {
            errors.phone = 'Please enter a valid phone number';
        }
        
        if (!data.password) {
            errors.password = 'Password is required';
        } else {
            const passwordValidation = this.validatePassword(data.password);
            if (!passwordValidation.isValid) {
                errors.password = 'Password must be at least 8 characters with uppercase, lowercase, and numbers';
            }
        }
        
        if (!data.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password';
        } else if (data.password !== data.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }
        
        if (!data.termsAccepted) {
            errors.termsAccepted = 'You must accept the terms and conditions';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
}
