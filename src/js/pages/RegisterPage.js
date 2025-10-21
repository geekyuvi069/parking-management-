// Register Page Component
import { AuthService } from '../auth.js';
import { ToastService } from '../utils.js';

export default class RegisterPage {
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
                        Create your account
                    </h2>
                    <p class="mt-2 text-center text-sm text-gray-600">
                        Or
                        <a href="/login" class="font-medium text-primary-600 hover:text-primary-500">
                            sign in to your existing account
                        </a>
                    </p>
                </div>

                <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                        <form id="register-form" class="space-y-6">
                            <!-- Full Name -->
                            <div>
                                <label for="name" class="form-label">
                                    Full Name
                                </label>
                                <div class="mt-1">
                                    <input id="name" 
                                           name="name" 
                                           type="text" 
                                           autocomplete="name" 
                                           required 
                                           class="form-input"
                                           placeholder="Enter your full name">
                                    <div id="name-error" class="form-error hidden"></div>
                                </div>
                            </div>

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

                            <!-- Phone -->
                            <div>
                                <label for="phone" class="form-label">
                                    Phone Number
                                </label>
                                <div class="mt-1">
                                    <div class="flex">
                                        <select id="country-code" 
                                                name="country-code" 
                                                class="form-input rounded-r-none border-r-0 w-20">
                                            <option value="+91">+91</option>
                                            <option value="+1">+1</option>
                                            <option value="+44">+44</option>
                                        </select>
                                        <input id="phone" 
                                               name="phone" 
                                               type="tel" 
                                               autocomplete="tel" 
                                               required 
                                               class="form-input rounded-l-none"
                                               placeholder="Enter your phone number">
                                    </div>
                                    <div id="phone-error" class="form-error hidden"></div>
                                </div>
                            </div>

                            <!-- Role Selection -->
                            <div>
                                <label class="form-label">I am a</label>
                                <div class="mt-2 space-y-2">
                                    <label class="flex items-center">
                                        <input type="radio" 
                                               name="role" 
                                               value="driver" 
                                               checked
                                               class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300">
                                        <span class="ml-2 text-sm text-gray-700">Driver (Looking for parking)</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="radio" 
                                               name="role" 
                                               value="parking_owner" 
                                               class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300">
                                        <span class="ml-2 text-sm text-gray-700">Parking Owner (List my parking)</span>
                                    </label>
                                </div>
                                <div id="role-error" class="form-error hidden"></div>
                            </div>

                            <!-- Password -->
                            <div>
                                <label for="password" class="form-label">
                                    Password
                                </label>
                                <div class="mt-1">
                                    <div class="relative">
                                        <input id="password" 
                                               name="password" 
                                               type="password" 
                                               autocomplete="new-password" 
                                               required 
                                               class="form-input pr-10"
                                               placeholder="Create a password">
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
                                    </div>
                                    
                                    <!-- Password Strength Indicator -->
                                    <div id="password-strength" class="mt-2 hidden">
                                        <div class="flex items-center space-x-2">
                                            <div class="flex-1 bg-gray-200 rounded-full h-2">
                                                <div id="strength-bar" class="h-2 rounded-full transition-all duration-300"></div>
                                            </div>
                                            <span id="strength-text" class="text-xs font-medium"></span>
                                        </div>
                                        <div id="password-requirements" class="mt-2 text-xs text-gray-600 space-y-1">
                                            <div id="req-length" class="flex items-center">
                                                <span class="w-4 h-4 rounded-full border mr-2"></span>
                                                At least 8 characters
                                            </div>
                                            <div id="req-uppercase" class="flex items-center">
                                                <span class="w-4 h-4 rounded-full border mr-2"></span>
                                                One uppercase letter
                                            </div>
                                            <div id="req-lowercase" class="flex items-center">
                                                <span class="w-4 h-4 rounded-full border mr-2"></span>
                                                One lowercase letter
                                            </div>
                                            <div id="req-number" class="flex items-center">
                                                <span class="w-4 h-4 rounded-full border mr-2"></span>
                                                One number
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div id="password-error" class="form-error hidden"></div>
                                </div>
                            </div>

                            <!-- Confirm Password -->
                            <div>
                                <label for="confirm-password" class="form-label">
                                    Confirm Password
                                </label>
                                <div class="mt-1">
                                    <input id="confirm-password" 
                                           name="confirm-password" 
                                           type="password" 
                                           autocomplete="new-password" 
                                           required 
                                           class="form-input"
                                           placeholder="Confirm your password">
                                    <div id="confirm-password-error" class="form-error hidden"></div>
                                </div>
                            </div>

                            <!-- Terms and Conditions -->
                            <div>
                                <div class="flex items-start">
                                    <div class="flex items-center h-5">
                                        <input id="terms" 
                                               name="terms" 
                                               type="checkbox" 
                                               required
                                               class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded">
                                    </div>
                                    <div class="ml-3 text-sm">
                                        <label for="terms" class="text-gray-700">
                                            I agree to the
                                            <a href="/terms" target="_blank" class="text-primary-600 hover:text-primary-500">
                                                Terms and Conditions
                                            </a>
                                            and
                                            <a href="/privacy" target="_blank" class="text-primary-600 hover:text-primary-500">
                                                Privacy Policy
                                            </a>
                                        </label>
                                    </div>
                                </div>
                                <div id="terms-error" class="form-error hidden"></div>
                            </div>

                            <!-- Submit button -->
                            <div>
                                <button type="submit" 
                                        id="submit-btn"
                                        class="btn btn-primary w-full">
                                    <span id="submit-text">Create Account</span>
                                    <div id="submit-loading" class="hidden">
                                        <div class="spinner w-4 h-4 mr-2"></div>
                                        Creating account...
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
                                            id="google-register"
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
                                            id="apple-register"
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
        this.form = document.getElementById('register-form');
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

        // Social register buttons
        document.getElementById('google-register').addEventListener('click', () => {
            this.handleSocialRegister('google');
        });

        document.getElementById('apple-register').addEventListener('click', () => {
            this.handleSocialRegister('apple');
        });

        // Real-time validation
        document.getElementById('name').addEventListener('blur', () => {
            this.validateName();
        });

        document.getElementById('email').addEventListener('blur', () => {
            this.validateEmail();
        });

        document.getElementById('phone').addEventListener('blur', () => {
            this.validatePhone();
        });

        document.getElementById('password').addEventListener('input', () => {
            this.validatePassword();
        });

        document.getElementById('confirm-password').addEventListener('blur', () => {
            this.validateConfirmPassword();
        });
    }

    setupFormValidation() {
        // Clear errors on input
        const fields = ['name', 'email', 'phone', 'password', 'confirm-password'];
        fields.forEach(field => {
            document.getElementById(field).addEventListener('input', () => {
                this.clearError(field);
            });
        });
    }

    async handleSubmit() {
        if (this.isSubmitting) return;

        const formData = new FormData(this.form);
        const userData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('country-code') + formData.get('phone'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirm-password'),
            role: formData.get('role'),
            termsAccepted: formData.get('terms') === 'on'
        };

        // Validate form
        const validation = this.auth.validateRegisterForm(userData);
        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        this.setSubmitting(true);

        try {
            await this.auth.register(userData);
            
            // Show success animation
            this.showSuccessAnimation();
            
            // Redirect to home after a short delay
            setTimeout(() => {
                window.app.router.navigate('/');
            }, 2000);
            
        } catch (error) {
            console.error('Registration failed:', error);
            // Error is already handled by auth service
        } finally {
            this.setSubmitting(false);
        }
    }

    async handleSocialRegister(provider) {
        try {
            // In a real app, this would redirect to OAuth provider
            this.toast.info(`${provider} registration not implemented yet`);
        } catch (error) {
            console.error(`${provider} registration failed:`, error);
            this.toast.error(`${provider} registration failed`);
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

    validateName() {
        const name = document.getElementById('name').value;
        
        if (!name) {
            this.showError('name', 'Name is required');
            return false;
        }
        
        if (name.length < 2) {
            this.showError('name', 'Name must be at least 2 characters');
            return false;
        }

        this.clearError('name');
        return true;
    }

    validateEmail() {
        const email = document.getElementById('email').value;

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

    validatePhone() {
        const phone = document.getElementById('phone').value;
        const countryCode = document.getElementById('country-code').value;
        const fullPhone = countryCode + phone;

        if (!phone) {
            this.showError('phone', 'Phone number is required');
            return false;
        }

        if (!this.auth.validatePhone(fullPhone)) {
            this.showError('phone', 'Please enter a valid phone number');
            return false;
        }

        this.clearError('phone');
        return true;
    }

    validatePassword() {
        const password = document.getElementById('password').value;
        
        if (!password) {
            this.hidePasswordStrength();
            this.showError('password', 'Password is required');
            return false;
        }

        const validation = this.auth.validatePassword(password);
        this.updatePasswordStrength(validation);
        
        if (!validation.isValid) {
            this.showError('password', 'Password does not meet requirements');
            return false;
        }

        this.clearError('password');
        return true;
    }

    validateConfirmPassword() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (!confirmPassword) {
            this.showError('confirm-password', 'Please confirm your password');
            return false;
        }

        if (password !== confirmPassword) {
            this.showError('confirm-password', 'Passwords do not match');
            return false;
        }

        this.clearError('confirm-password');
        return true;
    }

    updatePasswordStrength(validation) {
        const strengthContainer = document.getElementById('password-strength');
        const strengthBar = document.getElementById('strength-bar');
        const strengthText = document.getElementById('strength-text');
        
        strengthContainer.classList.remove('hidden');

        const { strength, errors } = validation;
        const strengthColors = {
            weak: 'bg-danger-500',
            medium: 'bg-accent-500',
            strong: 'bg-secondary-500'
        };

        const strengthWidths = {
            weak: '33%',
            medium: '66%',
            strong: '100%'
        };

        strengthBar.className = `h-2 rounded-full transition-all duration-300 ${strengthColors[strength]}`;
        strengthBar.style.width = strengthWidths[strength];
        strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
        strengthText.className = `text-xs font-medium ${strength === 'weak' ? 'text-danger-600' : strength === 'medium' ? 'text-accent-600' : 'text-secondary-600'}`;

        // Update requirements
        this.updateRequirement('req-length', !errors.minLength);
        this.updateRequirement('req-uppercase', !errors.noUpperCase);
        this.updateRequirement('req-lowercase', !errors.noLowerCase);
        this.updateRequirement('req-number', !errors.noNumbers);
    }

    updateRequirement(id, isValid) {
        const element = document.getElementById(id);
        const icon = element.querySelector('span');
        
        if (isValid) {
            icon.className = 'w-4 h-4 rounded-full bg-secondary-500 mr-2 flex items-center justify-center';
            icon.innerHTML = '✓';
        } else {
            icon.className = 'w-4 h-4 rounded-full border mr-2';
            icon.innerHTML = '';
        }
    }

    hidePasswordStrength() {
        document.getElementById('password-strength').classList.add('hidden');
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

    showSuccessAnimation() {
        // Create success overlay
        const overlay = document.createElement('div');
        overlay.className = 'fixed inset-0 bg-white bg-opacity-95 flex items-center justify-center z-50';
        overlay.innerHTML = `
            <div class="text-center">
                <div class="w-20 h-20 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-gentle">
                    <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
                <p class="text-gray-600">Welcome to SmartPark. Redirecting...</p>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Remove overlay after animation
        setTimeout(() => {
            overlay.remove();
        }, 2000);
    }
}
