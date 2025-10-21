// Utility Functions
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

// Extend dayjs with plugins
dayjs.extend(relativeTime);
dayjs.extend(duration);
dayjs.extend(utc);
dayjs.extend(timezone);

// Toast Service
export class ToastService {
    constructor() {
        this.container = null;
        this.toasts = new Map();
        this.init();
    }

    init() {
        this.container = document.getElementById('toast-container');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.className = 'fixed top-4 right-4 z-50 space-y-2';
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', options = {}) {
        const id = this.generateId();
        const toast = this.createToast(id, message, type, options);
        
        this.container.appendChild(toast);
        this.toasts.set(id, toast);

        // Auto remove after duration
        const duration = options.duration || 5000;
        if (duration > 0) {
            setTimeout(() => {
                this.remove(id);
            }, duration);
        }

        return id;
    }

    success(message, options = {}) {
        return this.show(message, 'success', options);
    }

    error(message, options = {}) {
        return this.show(message, 'error', { duration: 7000, ...options });
    }

    warning(message, options = {}) {
        return this.show(message, 'warning', options);
    }

    info(message, options = {}) {
        return this.show(message, 'info', options);
    }

    createToast(id, message, type, options) {
        const toast = document.createElement('div');
        toast.id = `toast-${id}`;
        toast.className = `toast toast-${type} transform transition-all duration-300 translate-x-full`;
        
        const icon = this.getIcon(type);
        const actionButton = options.action ? this.createActionButton(id, options.action) : '';

        toast.innerHTML = `
            <div class="flex items-start">
                <div class="flex-shrink-0">
                    ${icon}
                </div>
                <div class="ml-3 flex-1">
                    <p class="text-sm font-medium text-gray-900">${message}</p>
                    ${actionButton}
                </div>
                <div class="ml-4 flex-shrink-0">
                    <button onclick="window.app.toast.remove('${id}')" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        // Trigger animation
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 10);

        return toast;
    }

    getIcon(type) {
        const icons = {
            success: '<svg class="w-5 h-5 text-secondary-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>',
            error: '<svg class="w-5 h-5 text-danger-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>',
            warning: '<svg class="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.725-1.36 3.49 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>',
            info: '<svg class="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path></svg>'
        };
        return icons[type] || icons.info;
    }

    createActionButton(id, action) {
        return `
            <div class="mt-2">
                <button onclick="window.app.toast.handleAction('${id}', '${action.label}')" 
                        class="text-sm font-medium text-primary-600 hover:text-primary-500">
                    ${action.label}
                </button>
            </div>
        `;
    }

    handleAction(id, label) {
        const toast = this.toasts.get(id);
        if (toast) {
            const action = toast.action;
            if (action && action.onClick) {
                action.onClick();
            }
        }
        this.remove(id);
    }

    remove(id) {
        const toast = this.toasts.get(id);
        if (toast) {
            toast.classList.add('translate-x-full');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
                this.toasts.delete(id);
            }, 300);
        }
    }

    clear() {
        this.toasts.forEach((toast, id) => {
            this.remove(id);
        });
    }

    generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
}

// Date/Time Utilities
export class DateUtils {
    static format(date, format = 'MMM DD, YYYY') {
        return dayjs(date).format(format);
    }

    static formatTime(date, format = 'h:mm A') {
        return dayjs(date).format(format);
    }

    static formatDateTime(date, format = 'MMM DD, YYYY h:mm A') {
        return dayjs(date).format(format);
    }

    static fromNow(date) {
        return dayjs(date).fromNow();
    }

    static isToday(date) {
        return dayjs(date).isSame(dayjs(), 'day');
    }

    static isTomorrow(date) {
        return dayjs(date).isSame(dayjs().add(1, 'day'), 'day');
    }

    static isYesterday(date) {
        return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day');
    }

    static add(date, amount, unit) {
        return dayjs(date).add(amount, unit);
    }

    static subtract(date, amount, unit) {
        return dayjs(date).subtract(amount, unit);
    }

    static diff(date1, date2, unit = 'minute') {
        return dayjs(date1).diff(dayjs(date2), unit);
    }

    static duration(milliseconds) {
        return dayjs.duration(milliseconds);
    }

    static formatDuration(milliseconds) {
        const duration = this.duration(milliseconds);
        const hours = Math.floor(duration.asHours());
        const minutes = duration.minutes();
        
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m`;
    }
}

// Formatting Utilities
export class FormatUtils {
    static currency(amount, currency = 'INR') {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }).format(amount);
    }

    static number(number, options = {}) {
        return new Intl.NumberFormat('en-IN', options).format(number);
    }

    static percentage(value, decimals = 1) {
        return `${(value * 100).toFixed(decimals)}%`;
    }

    static phone(phone) {
        // Format Indian phone numbers
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 10) {
            return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
        }
        return phone;
    }

    static licensePlate(plate) {
        return plate.toUpperCase().replace(/\s/g, '');
    }

    static truncate(text, length = 50) {
        if (text.length <= length) return text;
        return text.slice(0, length) + '...';
    }

    static capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }

    static titleCase(text) {
        return text.replace(/\w\S*/g, (txt) => 
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }
}

// Validation Utilities
export class ValidationUtils {
    static email(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    static phone(phone) {
        const regex = /^[\+]?[1-9][\d]{0,15}$/;
        return regex.test(phone.replace(/\s/g, ''));
    }

    static licensePlate(plate) {
        // Indian license plate format
        const regex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
        return regex.test(plate.replace(/\s/g, '').toUpperCase());
    }

    static password(password) {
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

    static calculatePasswordStrength(password) {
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
}

// Storage Utilities
export class StorageUtils {
    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    }

    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Failed to read from localStorage:', error);
            return defaultValue;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Failed to remove from localStorage:', error);
        }
    }

    static clear() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Failed to clear localStorage:', error);
        }
    }
}

// URL Utilities
export class URLUtils {
    static buildQueryString(params) {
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

    static parseQueryString(search) {
        const params = {};
        const searchParams = new URLSearchParams(search);
        
        for (const [key, value] of searchParams) {
            params[key] = value;
        }
        
        return params;
    }

    static buildURL(path, params = {}) {
        const queryString = this.buildQueryString(params);
        return queryString ? `${path}?${queryString}` : path;
    }
}

// Device Utilities
export class DeviceUtils {
    static isMobile() {
        return window.innerWidth < 768;
    }

    static isTablet() {
        return window.innerWidth >= 768 && window.innerWidth < 1024;
    }

    static isDesktop() {
        return window.innerWidth >= 1024;
    }

    static isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    static getDeviceType() {
        if (this.isMobile()) return 'mobile';
        if (this.isTablet()) return 'tablet';
        return 'desktop';
    }
}

// Animation Utilities
export class AnimationUtils {
    static fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease-in-out`;
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
        });
    }

    static fadeOut(element, duration = 300) {
        element.style.transition = `opacity ${duration}ms ease-in-out`;
        element.style.opacity = '0';
        
        setTimeout(() => {
            element.style.display = 'none';
        }, duration);
    }

    static slideIn(element, direction = 'up', duration = 300) {
        const transform = direction === 'up' ? 'translateY(100%)' : 
                        direction === 'down' ? 'translateY(-100%)' :
                        direction === 'left' ? 'translateX(100%)' : 'translateX(-100%)';
        
        element.style.transform = transform;
        element.style.transition = `transform ${duration}ms ease-in-out`;
        
        requestAnimationFrame(() => {
            element.style.transform = 'translate(0, 0)';
        });
    }

    static slideOut(element, direction = 'up', duration = 300) {
        const transform = direction === 'up' ? 'translateY(-100%)' : 
                        direction === 'down' ? 'translateY(100%)' :
                        direction === 'left' ? 'translateX(-100%)' : 'translateX(100%)';
        
        element.style.transition = `transform ${duration}ms ease-in-out`;
        element.style.transform = transform;
        
        setTimeout(() => {
            element.style.display = 'none';
        }, duration);
    }
}

// Debounce utility
export function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Throttle utility
export function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Generate unique ID
export function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Deep clone object
export function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => deepClone(item));
    if (typeof obj === 'object') {
        const clonedObj = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                clonedObj[key] = deepClone(obj[key]);
            }
        }
        return clonedObj;
    }
}
