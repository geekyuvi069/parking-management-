// Main Application Entry Point
import { Router } from './router.js';
import { AuthService } from './auth.js';
import { SocketService } from './socket.js';
import { ToastService } from './utils.js';

class SmartParkingApp {
    constructor() {
        this.router = new Router();
        this.auth = new AuthService();
        this.socket = new SocketService();
        this.toast = new ToastService();
        this.currentUser = null;
        this.isInitialized = false;
    }

    async init() {
        try {
            // Show loading screen
            this.showLoadingScreen();

            // Initialize services
            await this.initializeServices();

            // Set up event listeners
            this.setupEventListeners();

            // Initialize router
            this.router.init();

            // Check authentication status
            await this.checkAuthStatus();

            // Hide loading screen
            this.hideLoadingScreen();

            this.isInitialized = true;
            console.log('Smart Parking App initialized successfully');
        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.toast.error('Failed to initialize application');
            this.hideLoadingScreen();
        }
    }

    async initializeServices() {
        // Initialize authentication
        await this.auth.init();

        // Initialize socket connection if user is authenticated
        if (this.auth.isAuthenticated()) {
            await this.socket.init(this.auth.getToken());
        }

        // Initialize other services here
    }

    setupEventListeners() {
        // Global event listeners
        document.addEventListener('DOMContentLoaded', () => {
            this.handleDOMContentLoaded();
        });

        // Handle authentication state changes
        this.auth.onAuthStateChange((user) => {
            this.currentUser = user;
            this.handleAuthStateChange(user);
        });

        // Handle socket events
        this.socket.on('availability_update', (data) => {
            this.handleAvailabilityUpdate(data);
        });

        this.socket.on('booking_confirmed', (data) => {
            this.handleBookingConfirmed(data);
        });

        this.socket.on('parking_full', (data) => {
            this.handleParkingFull(data);
        });

        this.socket.on('price_changed', (data) => {
            this.handlePriceChanged(data);
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            this.toast.success('Connection restored');
            this.socket.reconnect();
        });

        window.addEventListener('offline', () => {
            this.toast.warning('Connection lost. Some features may not work.');
        });
    }

    handleDOMContentLoaded() {
        // Initialize any components that need DOM to be ready
        this.initializeComponents();
    }

    initializeComponents() {
        // Initialize tooltips, modals, and other interactive components
        this.initializeTooltips();
        this.initializeModals();
        this.initializeDropdowns();
    }

    initializeTooltips() {
        // Initialize tooltip functionality
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        tooltipElements.forEach(element => {
            this.setupTooltip(element);
        });
    }

    setupTooltip(element) {
        const tooltipText = element.getAttribute('data-tooltip');
        if (!tooltipText) return;

        element.addEventListener('mouseenter', (e) => {
            this.showTooltip(e.target, tooltipText);
        });

        element.addEventListener('mouseleave', () => {
            this.hideTooltip();
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'absolute z-50 px-2 py-1 text-xs text-white bg-gray-900 rounded shadow-lg';
        tooltip.textContent = text;
        tooltip.id = 'tooltip';

        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${rect.top - tooltip.offsetHeight - 5}px`;
    }

    hideTooltip() {
        const tooltip = document.getElementById('tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }

    initializeModals() {
        // Initialize modal functionality
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-modal-toggle]')) {
                const modalId = e.target.getAttribute('data-modal-toggle');
                this.openModal(modalId);
            }

            if (e.target.matches('[data-modal-close]')) {
                this.closeModal();
            }

            if (e.target.matches('.modal-overlay')) {
                this.closeModal();
            }
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            
            // Focus first input in modal
            const firstInput = modal.querySelector('input, textarea, select');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }
    }

    closeModal() {
        const openModal = document.querySelector('.modal-overlay:not(.hidden)');
        if (openModal) {
            openModal.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }
    }

    initializeDropdowns() {
        // Initialize dropdown functionality
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-dropdown-toggle]')) {
                const dropdownId = e.target.getAttribute('data-dropdown-toggle');
                this.toggleDropdown(dropdownId);
            } else {
                // Close all dropdowns when clicking outside
                this.closeAllDropdowns();
            }
        });
    }

    toggleDropdown(dropdownId) {
        const dropdown = document.getElementById(dropdownId);
        if (dropdown) {
            dropdown.classList.toggle('hidden');
        }
    }

    closeAllDropdowns() {
        const dropdowns = document.querySelectorAll('[data-dropdown]');
        dropdowns.forEach(dropdown => {
            dropdown.classList.add('hidden');
        });
    }

    async checkAuthStatus() {
        try {
            const user = await this.auth.getCurrentUser();
            this.currentUser = user;
            
            if (user) {
                // User is authenticated, initialize socket connection
                await this.socket.init(this.auth.getToken());
            }
        } catch (error) {
            console.error('Auth check failed:', error);
        }
    }

    handleAuthStateChange(user) {
        this.currentUser = user;
        
        // Update UI based on authentication state
        this.updateNavigation();
        
        if (user) {
            // User logged in
            this.socket.init(this.auth.getToken());
            this.toast.success(`Welcome back, ${user.name}!`);
        } else {
            // User logged out
            this.socket.disconnect();
            this.router.navigate('/login');
        }
    }

    updateNavigation() {
        const nav = document.getElementById('main-nav');
        if (!nav) return;

        if (this.currentUser) {
            nav.innerHTML = this.renderAuthenticatedNav();
        } else {
            nav.innerHTML = this.renderGuestNav();
        }
    }

    renderAuthenticatedNav() {
        return `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center">
                        <a href="/" class="flex items-center space-x-2">
                            <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span class="text-white font-bold text-sm">SP</span>
                            </div>
                            <span class="text-xl font-bold text-gray-900">SmartPark</span>
                        </a>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <button class="relative p-2 text-gray-600 hover:text-gray-900">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 1 0-15 0v5h5l-5 5-5-5h5V7.5a7.5 7.5 0 1 1 15 0V17z"></path>
                            </svg>
                            <span class="absolute -top-1 -right-1 bg-danger-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
                        </button>
                        
                        <div class="relative" data-dropdown>
                            <button data-dropdown-toggle="user-menu" class="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
                                <img class="w-8 h-8 rounded-full" src="${this.currentUser.avatar || '/default-avatar.png'}" alt="${this.currentUser.name}">
                                <span class="hidden sm:block">${this.currentUser.name}</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </button>
                            
                            <div id="user-menu" class="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                                <a href="/profile" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
                                <a href="/bookings" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Bookings</a>
                                <a href="/vehicles" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Vehicles</a>
                                <a href="/wallet" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Wallet</a>
                                <hr class="my-1">
                                <button onclick="app.auth.logout()" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign Out</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderGuestNav() {
        return `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center">
                        <a href="/" class="flex items-center space-x-2">
                            <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span class="text-white font-bold text-sm">SP</span>
                            </div>
                            <span class="text-xl font-bold text-gray-900">SmartPark</span>
                        </a>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <a href="/login" class="btn btn-outline">Sign In</a>
                        <a href="/register" class="btn btn-primary">Get Started</a>
                    </div>
                </div>
            </div>
        `;
    }

    handleAvailabilityUpdate(data) {
        // Update parking availability in real-time
        console.log('Availability update:', data);
        // This will be handled by specific components
    }

    handleBookingConfirmed(data) {
        this.toast.success('Booking confirmed!');
        this.router.navigate(`/booking/${data.bookingId}`);
    }

    handleParkingFull(data) {
        this.toast.warning('Parking lot is now full. Here are some alternatives:', {
            action: {
                label: 'View Alternatives',
                onClick: () => this.router.navigate('/search', { alternatives: data.alternatives })
            }
        });
    }

    handlePriceChanged(data) {
        this.toast.info(`Price updated: ₹${data.oldPrice} → ₹${data.newPrice}`, {
            duration: 5000
        });
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }

    // Public API methods
    getCurrentUser() {
        return this.currentUser;
    }

    isAuthenticated() {
        return this.auth.isAuthenticated();
    }

    navigate(path, options = {}) {
        this.router.navigate(path, options);
    }
}

// Initialize the app
const app = new SmartParkingApp();

// Make app globally available
window.app = app;

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}

export default app;
