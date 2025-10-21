// Client-side Router
export class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.currentParams = {};
        this.currentQuery = {};
        this.history = [];
        this.maxHistorySize = 50;
    }

    init() {
        // Set up route definitions
        this.defineRoutes();
        
        // Listen for browser navigation events
        window.addEventListener('popstate', (e) => {
            this.handleRouteChange(e.state?.path || window.location.pathname);
        });

        // Handle initial route
        this.handleRouteChange(window.location.pathname);
    }

    defineRoutes() {
        // Public routes
        this.addRoute('/', 'HomePage');
        this.addRoute('/login', 'LoginPage');
        this.addRoute('/register', 'RegisterPage');
        this.addRoute('/forgot-password', 'ForgotPasswordPage');
        this.addRoute('/reset-password', 'ResetPasswordPage');
        
        // Search and discovery
        this.addRoute('/search', 'SearchPage');
        this.addRoute('/parking/:id', 'ParkingDetailsPage');
        
        // Booking flow
        this.addRoute('/book/:parkingId', 'BookingPage');
        this.addRoute('/booking/:id', 'BookingDetailsPage');
        this.addRoute('/booking/active', 'ActiveBookingPage');
        this.addRoute('/bookings', 'MyBookingsPage');
        
        // User management
        this.addRoute('/profile', 'ProfilePage', { requiresAuth: true });
        this.addRoute('/vehicles', 'VehiclesPage', { requiresAuth: true });
        this.addRoute('/wallet', 'WalletPage', { requiresAuth: true });
        
        // Owner/Admin routes
        this.addRoute('/dashboard', 'DashboardPage', { requiresAuth: true, roles: ['parking_owner', 'admin'] });
        this.addRoute('/admin', 'AdminDashboardPage', { requiresAuth: true, roles: ['admin'] });
        this.addRoute('/my-parking', 'MyParkingPage', { requiresAuth: true, roles: ['parking_owner'] });
        
        // API routes (for handling API calls)
        this.addRoute('/api/*', 'ApiHandler');
        
        // 404 route
        this.addRoute('*', 'NotFoundPage');
    }

    addRoute(path, component, options = {}) {
        this.routes.set(path, {
            component,
            requiresAuth: options.requiresAuth || false,
            roles: options.roles || [],
            ...options
        });
    }

    navigate(path, options = {}) {
        // Parse query parameters
        const [pathname, search] = path.split('?');
        const query = this.parseQuery(search);
        
        // Check if route exists
        const route = this.findRoute(pathname);
        if (!route) {
            this.navigate('/404');
            return;
        }

        // Check authentication requirements
        if (route.requiresAuth && !window.app.isAuthenticated()) {
            this.navigate('/login', { redirect: path });
            return;
        }

        // Check role requirements
        if (route.roles.length > 0) {
            const user = window.app.getCurrentUser();
            if (!user || !route.roles.includes(user.role)) {
                this.navigate('/unauthorized');
                return;
            }
        }

        // Update browser history
        if (options.replace) {
            window.history.replaceState({ path: pathname }, '', path);
        } else {
            window.history.pushState({ path: pathname }, '', path);
            this.addToHistory(pathname);
        }

        // Handle route change
        this.handleRouteChange(pathname, query, options);
    }

    handleRouteChange(pathname, query = {}, options = {}) {
        const route = this.findRoute(pathname);
        if (!route) {
            this.showNotFound();
            return;
        }

        // Extract route parameters
        const params = this.extractParams(route.path, pathname);
        
        // Update current route info
        this.currentRoute = route;
        this.currentParams = params;
        this.currentQuery = query;

        // Load and render the component
        this.loadComponent(route.component, {
            params,
            query,
            ...options
        });
    }

    findRoute(pathname) {
        // First try exact match
        if (this.routes.has(pathname)) {
            return { path: pathname, ...this.routes.get(pathname) };
        }

        // Then try pattern matching
        for (const [pattern, route] of this.routes) {
            if (this.matchesPattern(pattern, pathname)) {
                return { path: pattern, ...route };
            }
        }

        return null;
    }

    matchesPattern(pattern, pathname) {
        if (pattern === '*') return true;
        
        const patternParts = pattern.split('/');
        const pathParts = pathname.split('/');
        
        if (patternParts.length !== pathParts.length) return false;
        
        for (let i = 0; i < patternParts.length; i++) {
            if (patternParts[i].startsWith(':')) continue;
            if (patternParts[i] !== pathParts[i]) return false;
        }
        
        return true;
    }

    extractParams(pattern, pathname) {
        const params = {};
        const patternParts = pattern.split('/');
        const pathParts = pathname.split('/');
        
        for (let i = 0; i < patternParts.length; i++) {
            if (patternParts[i].startsWith(':')) {
                const paramName = patternParts[i].slice(1);
                params[paramName] = pathParts[i];
            }
        }
        
        return params;
    }

    parseQuery(search) {
        const query = {};
        if (!search) return query;
        
        const params = new URLSearchParams(search);
        for (const [key, value] of params) {
            query[key] = value;
        }
        
        return query;
    }

    addToHistory(path) {
        this.history.push(path);
        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }
    }

    async loadComponent(componentName, options = {}) {
        try {
            // Show loading state
            this.showLoading();

            // Dynamic import of component
            const component = await this.importComponent(componentName);
            
            // Render component
            await this.renderComponent(component, options);
            
            // Hide loading state
            this.hideLoading();
            
            // Scroll to top
            window.scrollTo(0, 0);
            
        } catch (error) {
            console.error(`Failed to load component ${componentName}:`, error);
            this.showError(`Failed to load ${componentName}`);
        }
    }

    async importComponent(componentName) {
        // Map component names to their file paths
        const componentMap = {
            'HomePage': () => import('./pages/HomePage.js'),
            'LoginPage': () => import('./pages/LoginPage.js'),
            'RegisterPage': () => import('./pages/RegisterPage.js'),
            'ForgotPasswordPage': () => import('./pages/ForgotPasswordPage.js'),
            'ResetPasswordPage': () => import('./pages/ResetPasswordPage.js'),
            'SearchPage': () => import('./pages/SearchPage.js'),
            'ParkingDetailsPage': () => import('./pages/ParkingDetailsPage.js'),
            'BookingPage': () => import('./pages/BookingPage.js'),
            'BookingDetailsPage': () => import('./pages/BookingDetailsPage.js'),
            'ActiveBookingPage': () => import('./pages/ActiveBookingPage.js'),
            'MyBookingsPage': () => import('./pages/MyBookingsPage.js'),
            'ProfilePage': () => import('./pages/ProfilePage.js'),
            'VehiclesPage': () => import('./pages/VehiclesPage.js'),
            'WalletPage': () => import('./pages/WalletPage.js'),
            'DashboardPage': () => import('./pages/DashboardPage.js'),
            'AdminDashboardPage': () => import('./pages/AdminDashboardPage.js'),
            'MyParkingPage': () => import('./pages/MyParkingPage.js'),
            'NotFoundPage': () => import('./pages/NotFoundPage.js'),
            'ApiHandler': () => import('./handlers/ApiHandler.js')
        };

        const importFn = componentMap[componentName];
        if (!importFn) {
            throw new Error(`Component ${componentName} not found`);
        }

        const module = await importFn();
        return module.default || module[componentName];
    }

    async renderComponent(Component, options = {}) {
        const mainContent = document.getElementById('main-content');
        if (!mainContent) {
            throw new Error('Main content container not found');
        }

        // Create component instance
        const component = new Component();
        
        // Set component options
        component.params = options.params || {};
        component.query = options.query || {};
        component.router = this;

        // Render component
        const html = await component.render();
        mainContent.innerHTML = html;

        // Initialize component after rendering
        if (typeof component.init === 'function') {
            await component.init();
        }

        // Update page title
        if (component.title) {
            document.title = `${component.title} - SmartPark`;
        }
    }

    showLoading() {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="flex items-center justify-center min-h-96">
                    <div class="text-center">
                        <div class="spinner w-8 h-8 mx-auto mb-4"></div>
                        <p class="text-gray-600">Loading...</p>
                    </div>
                </div>
            `;
        }
    }

    hideLoading() {
        // Loading state is automatically replaced when component renders
    }

    showNotFound() {
        this.navigate('/404');
    }

    showError(message) {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="flex items-center justify-center min-h-96">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-danger-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-danger-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                            </svg>
                        </div>
                        <h2 class="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
                        <p class="text-gray-600 mb-4">${message}</p>
                        <button onclick="window.app.router.navigate('/')" class="btn btn-primary">Go Home</button>
                    </div>
                </div>
            `;
        }
    }

    // Navigation helpers
    back() {
        if (this.history.length > 1) {
            this.history.pop(); // Remove current page
            const previousPage = this.history[this.history.length - 1];
            this.navigate(previousPage, { replace: true });
        } else {
            this.navigate('/');
        }
    }

    forward() {
        // This would require maintaining a forward history
        // For now, just go to home
        this.navigate('/');
    }

    // Public API
    getCurrentRoute() {
        return this.currentRoute;
    }

    getCurrentParams() {
        return this.currentParams;
    }

    getCurrentQuery() {
        return this.currentQuery;
    }

    getHistory() {
        return [...this.history];
    }
}
