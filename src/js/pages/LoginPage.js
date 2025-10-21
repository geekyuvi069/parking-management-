// Login Page Component
import { AuthService } from '../auth.js';
import { ToastService } from '../utils.js';

export default class LoginPage {
    constructor() {
        this.auth = new AuthService();
        this.toast = new ToastService();
        this.form = null;
        this.isSubmitting = false;
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div class="sm:mx-auto sm:w-full sm:max-w-md">
                    <div class="flex justify-center">
                        <div class="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                            <span class="text-white font-bold text-lg">SP</span>
                        </div>
                    </div>
                    <h2 class="mt-6 text-center text-3xl font-bold text-gray-900">
                        Sign in to your account
                    </h2>
                    <p class="mt-2 text-center text-sm text-gray-600">
                        Or
                        <a href="/register" class="font-medium text-primary-600 hover:text-primary-500">
                            create a new account
                        </a>
                    </p>
                </div>

                <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                        <form id="login-form" class="space-y-6">
                            <!-- Email -->
                            <div>
                                <label for="email" class="form-label">
                                    Email address
                                </label>
                                <div class="mt-1">
                                    <input id="email" 
                                           name="email" 
                                           type="email" 
                                           autocomplete="email" 
                                           required 
                                           class="form-input"
                                           placeholder="Enter your email">
                                    <div id="email-error" class="form-error hidden"></div>
                                </div>
                            </div>

                            <!-- Password -->
                            <div>
                                <label for="password" class="form-label">
                                    Password
                                </label>
                                <div class="mt-1 relative">
                                    <input id="password" 
                                           name="password" 
                                           type="password" 
                                           autocomplete="current-password" 
                                           required 
                                           class="form-input pr-10"
                                           placeholder="Enter your password">
                                    <button type="button" 
                                            id="toggle-password" 
                                            class="absolute inset-y-0 right-0 pr-3 flex items-center">
                                        <svg id="eye-open" class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                        </svg>
                                        <svg id="eye-closed" class="h-5 w-5 text-gray-400 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
                                        </svg>
                                    </button>
                                    <div id="password-error" class="form-error hidden"></div>
                                </div>
                            </div>

                            <!-- Remember me & Forgot password -->
                            <div class="flex items-center justify-between">
                                <div class="flex items-center">
                                    <input id="remember-me" 
                                           name="remember-me" 
                                           type="checkbox" 
                                           class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded">
                                    <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                                        Remember me
                                    </label>
                                </div>

                                <div class="text-sm">
                                    <a href="/forgot-password" class="font-medium text-primary-600 hover:text-primary-500">
                                        Forgot your password?
                                    </a>
                                </div>
                            </div>

                            <!-- Submit button -->
                            <div>
                                <button type="submit" 
                                        id="submit-btn"
                                        class="btn btn-primary w-full">
                                    <span id="submit-text">Sign in</span>
                                    <div id="submit-loading" class="hidden">
                                        <div class="spinner w-4 h-4 mr-2"></div>
                                        Signing in...
                                    </div>
                                </button>
                            </div>

                            <!-- Social login -->
                            <div class="mt-6">
                                <div class="relative">
                                    <div class="absolute inset-0 flex items-center">
                                        <div class="w-full border-t border-gray-300" />
                                    </div>
                                    <div class="relative flex justify-center text-sm">
                                        <span class="px-2 bg-white text-gray-500">Or continue with</span>
                                    </div>
                                </div>

                                <div class="mt-6 grid grid-cols-2 gap-3">
                                    <button type="button" 
                                            id="google-login"
                                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                        <svg class="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                        </svg>
                                        <span class="ml-2">Google</span>
                                    </button>

                                    <button type="button" 
                                            id="apple-login"
                                            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-1.97.82-3.31.79-1.34-.03-2.22-1.22-3.05-2.47-1.04-1.56-1.84-4.44-1.84-6.88 0-4.56 2.97-6.94 5.91-6.94 1.36 0 2.53.81 3.28.81.75 0 2.07-.83 3.48-.83 1.41 0 2.73.83 3.48.83.75 0 1.92-.81 3.28-.81 2.94 0 5.91 2.38 5.91 6.94 0 2.44-.8 5.32-1.84 6.88z"/>
                                        </svg>
                                        <span class="ml-2">Apple</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        this.form = document.getElementById('login-form');
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Password toggle
        document.getElementById('toggle-password').addEventListener('click', () => {
            this.togglePasswordVisibility();
        });

        // Social login buttons
        document.getElementById('google-login').addEventListener('click', () => {
            this.handleSocialLogin('google');
        });

        document.getElementById('apple-login').addEventListener('click', () => {
            this.handleSocialLogin('apple');
        });

        // Real-time validation
        document.getElementById('email').addEventListener('blur', () => {
            this.validateEmail();
        });

        document.getElementById('password').addEventListener('blur', () => {
            this.validatePassword();
        });
    }

    setupFormValidation() {
        // Clear errors on input
        document.getElementById('email').addEventListener('input', () => {
            this.clearError('email');
        });

        document.getElementById('password').addEventListener('input', () => {
            this.clearError('password');
        });
    }

    async handleSubmit() {
        if (this.isSubmitting) return;

        const formData = new FormData(this.form);
        const credentials = {
            email: formData.get('email'),
            password: formData.get('password'),
            rememberMe: formData.get('remember-me') === 'on'
        };

        // Validate form
        const validation = this.auth.validateLoginForm(credentials);
        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        this.setSubmitting(true);

        try {
            await this.auth.login(credentials);
            
            // Redirect to home or intended page
            const redirectUrl = this.getRedirectUrl();
            window.app.router.navigate(redirectUrl);
            
        } catch (error) {
            console.error('Login failed:', error);
            // Error is already handled by auth service
        } finally {
            this.setSubmitting(false);
        }
    }

    async handleSocialLogin(provider) {
        try {
            // In a real app, this would redirect to OAuth provider
            this.toast.info(`${provider} login not implemented yet`);
        } catch (error) {
            console.error(`${provider} login failed:`, error);
            this.toast.error(`${provider} login failed`);
        }
    }

    togglePasswordVisibility() {
        const passwordInput = document.getElementById('password');
        const eyeOpen = document.getElementById('eye-open');
        const eyeClosed = document.getElementById('eye-closed');

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            eyeOpen.classList.add('hidden');
            eyeClosed.classList.remove('hidden');
        } else {
            passwordInput.type = 'password';
            eyeOpen.classList.remove('hidden');
            eyeClosed.classList.add('hidden');
        }
    }

    validateEmail() {
        const email = document.getElementById('email').value;
        const errorElement = document.getElementById('email-error');

        if (!email) {
            this.showError('email', 'Email is required');
            return false;
        }

        if (!this.auth.validateEmail(email)) {
            this.showError('email', 'Please enter a valid email address');
            return false;
        }

        this.clearError('email');
        return true;
    }

    validatePassword() {
        const password = document.getElementById('password').value;
        const errorElement = document.getElementById('password-error');

        if (!password) {
            this.showError('password', 'Password is required');
            return false;
        }

        this.clearError('password');
        return true;
    }

    showValidationErrors(errors) {
        Object.keys(errors).forEach(field => {
            this.showError(field, errors[field]);
        });
    }

    showError(field, message) {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
        }
    }

    clearError(field) {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
            errorElement.classList.add('hidden');
        }
    }

    setSubmitting(isSubmitting) {
        this.isSubmitting = isSubmitting;
        const submitBtn = document.getElementById('submit-btn');
        const submitText = document.getElementById('submit-text');
        const submitLoading = document.getElementById('submit-loading');

        if (isSubmitting) {
            submitBtn.disabled = true;
            submitText.classList.add('hidden');
            submitLoading.classList.remove('hidden');
        } else {
            submitBtn.disabled = false;
            submitText.classList.remove('hidden');
            submitLoading.classList.add('hidden');
        }
    }

    getRedirectUrl() {
        // Check for redirect parameter in URL
        const urlParams = new URLSearchParams(window.location.search);
        const redirect = urlParams.get('redirect');
        return redirect || '/';
    }
}
