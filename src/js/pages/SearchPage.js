// Search Page Component
import { ApiService } from '../api.js';
import { ToastService } from '../utils.js';

export default class SearchPage {
    constructor() {
        this.api = new ApiService();
        this.toast = new ToastService();
        this.searchResults = [];
        this.currentQuery = '';
        this.filters = {
            priceRange: [0, 1000],
            distance: 10,
            slotTypes: [],
            features: [],
            rating: 0
        };
        this.isLoading = false;
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex items-center h-16">
                            <!-- Back Button -->
                            <button onclick="window.app.router.navigate('/')" 
                                    class="mr-4 p-2 text-gray-600 hover:text-gray-900">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                                </svg>
                            </button>
                            
                            <!-- Search Input -->
                            <div class="flex-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                    </svg>
                                </div>
                                <input id="search-input" 
                                       type="text" 
                                       placeholder="Search for parking near..." 
                                       class="form-input pl-10 pr-4 w-full"
                                       autocomplete="off">
                                <button id="clear-search" 
                                        class="absolute inset-y-0 right-0 pr-3 flex items-center hidden">
                                    <svg class="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </button>
                            </div>
                            
                            <!-- Filter Button -->
                            <button id="filter-btn" 
                                    class="ml-4 p-2 text-gray-600 hover:text-gray-900">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <!-- Quick Actions -->
                    <div class="mb-6">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Quick Search</h3>
                        <div class="flex flex-wrap gap-2">
                            <button class="quick-search-btn inline-flex items-center px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow transition text-sm" data-location="current">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                Current Location
                            </button>
                            <button class="quick-search-btn inline-flex items-center px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow transition text-sm" data-location="airport">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                                </svg>
                                Airport
                            </button>
                            <button class="quick-search-btn inline-flex items-center px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow transition text-sm" data-location="mall">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                                Shopping Mall
                            </button>
                            <button class="quick-search-btn inline-flex items-center px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow transition text-sm" data-location="hospital">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                Hospital
                            </button>
                        </div>
                    </div>

                    <!-- Search Results -->
                    <div id="search-results">
                        <!-- Loading State -->
                        <div id="loading-state" class="hidden text-center py-12">
                            <div class="spinner w-8 h-8 mx-auto mb-4"></div>
                            <p class="text-gray-600">Searching for parking...</p>
                        </div>

                        <!-- Empty State -->
                        <div id="empty-state" class="hidden text-center py-12">
                            <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                            <h3 class="text-lg font-medium text-gray-900 mb-2">No parking found</h3>
                            <p class="text-gray-600 mb-4">Try adjusting your search criteria or location</p>
                            <button onclick="this.clearSearch()" class="btn btn-primary">Clear Search</button>
                        </div>

                        <!-- Results List -->
                        <div id="results-list" class="space-y-4"></div>
                    </div>
                </div>

                <!-- Filter Modal -->
                <div id="filter-modal" class="modal-overlay hidden">
                    <div class="modal-content max-w-md">
                        <div class="modal-header">
                            <h3 class="text-lg font-semibold text-gray-900">Filter Results</h3>
                            <button data-modal-close class="text-gray-400 hover:text-gray-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                        
                        <div class="modal-body">
                            <form id="filter-form">
                                <!-- Price Range -->
                                <div class="form-group">
                                    <label class="form-label">Price Range (per hour)</label>
                                    <div class="flex items-center space-x-2">
                                        <input type="number" id="min-price" class="form-input" placeholder="Min" min="0">
                                        <span class="text-gray-500">-</span>
                                        <input type="number" id="max-price" class="form-input" placeholder="Max" min="0">
                                    </div>
                                </div>

                                <!-- Distance -->
                                <div class="form-group">
                                    <label class="form-label">Maximum Distance (km)</label>
                                    <input type="range" id="distance-slider" class="w-full" min="1" max="20" value="10">
                                    <div class="flex justify-between text-sm text-gray-500 mt-1">
                                        <span>1 km</span>
                                        <span id="distance-value">10 km</span>
                                        <span>20 km</span>
                                    </div>
                                </div>

                                <!-- Slot Types -->
                                <div class="form-group">
                                    <label class="form-label">Slot Types</label>
                                    <div class="space-y-2">
                                        <label class="flex items-center">
                                            <input type="checkbox" name="slot-types" value="regular" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">Regular</span>
                                        </label>
                                        <label class="flex items-center">
                                            <input type="checkbox" name="slot-types" value="covered" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">Covered</span>
                                        </label>
                                        <label class="flex items-center">
                                            <input type="checkbox" name="slot-types" value="ev_charging" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">EV Charging</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Features -->
                                <div class="form-group">
                                    <label class="form-label">Features</label>
                                    <div class="space-y-2">
                                        <label class="flex items-center">
                                            <input type="checkbox" name="features" value="security_camera" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">Security Camera</span>
                                        </label>
                                        <label class="flex items-center">
                                            <input type="checkbox" name="features" value="valet" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">Valet Service</span>
                                        </label>
                                        <label class="flex items-center">
                                            <input type="checkbox" name="features" value="24_hours" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
                                            <span class="ml-2 text-sm text-gray-700">24/7 Open</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Rating -->
                                <div class="form-group">
                                    <label class="form-label">Minimum Rating</label>
                                    <div class="flex items-center space-x-1">
                                        ${[1, 2, 3, 4, 5].map(rating => `
                                            <button type="button" class="rating-star text-2xl text-gray-300 hover:text-accent-400" data-rating="${rating}">
                                                ★
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            </form>
                        </div>
                        
                        <div class="modal-footer">
                            <button type="button" data-modal-close class="btn btn-outline">Cancel</button>
                            <button type="button" id="apply-filters" class="btn btn-primary">Apply Filters</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        this.setupEventListeners();
        this.loadRecentSearches();
    }

    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', this.debounce((e) => {
            this.handleSearch(e.target.value);
        }, 500));

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        // Clear search
        document.getElementById('clear-search').addEventListener('click', () => {
            this.clearSearch();
        });

        // Quick search buttons
        document.querySelectorAll('.quick-search-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const location = e.currentTarget.dataset.location;
                this.handleQuickSearch(location);
            });
        });

        // Filter button
        document.getElementById('filter-btn').addEventListener('click', () => {
            document.getElementById('filter-modal').classList.remove('hidden');
        });

        // Distance slider
        const distanceSlider = document.getElementById('distance-slider');
        const distanceValue = document.getElementById('distance-value');
        distanceSlider.addEventListener('input', (e) => {
            distanceValue.textContent = `${e.target.value} km`;
        });

        // Rating stars
        document.querySelectorAll('.rating-star').forEach(star => {
            star.addEventListener('click', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                this.setRating(rating);
            });
        });

        // Apply filters
        document.getElementById('apply-filters').addEventListener('click', () => {
            this.applyFilters();
        });
    }

    async handleSearch(query) {
        this.currentQuery = query;
        
        if (query.length < 2) {
            this.hideAllStates();
            return;
        }

        this.showLoading();
        await this.performSearch();
    }

    async performSearch() {
        try {
            const response = await this.api.get('/parking/search', {
                q: this.currentQuery,
                ...this.filters
            });

            this.searchResults = response.data;
            this.renderResults();
        } catch (error) {
            console.error('Search failed:', error);
            this.toast.error('Search failed. Please try again.');
            this.showEmptyState();
        }
    }

    async handleQuickSearch(location) {
        const queries = {
            current: 'Current Location',
            airport: 'Airport',
            mall: 'Shopping Mall',
            hospital: 'Hospital'
        };

        const query = queries[location];
        if (query) {
            document.getElementById('search-input').value = query;
            this.currentQuery = query;
            this.showLoading();
            await this.performSearch();
        }
    }

    renderResults() {
        const resultsList = document.getElementById('results-list');
        
        if (this.searchResults.length === 0) {
            this.showEmptyState();
            return;
        }

        this.hideAllStates();
        resultsList.classList.remove('hidden');

        resultsList.innerHTML = this.searchResults.map(parking => `
            <div class="parking-card p-4" onclick="window.app.router.navigate('/parking/${parking.id}')">
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0">
                        <img src="${parking.images[0] || '/placeholder-parking.jpg'}" 
                             alt="${parking.name}" 
                             class="w-20 h-20 rounded-lg object-cover">
                    </div>
                    
                    <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between">
                            <h3 class="text-lg font-medium text-gray-900 truncate">${parking.name}</h3>
                            <div class="flex items-center space-x-2">
                                <div class="availability-indicator ${this.getAvailabilityClass(parking)}"></div>
                                <span class="text-sm text-gray-600">${parking.availableSlots} slots</span>
                            </div>
                        </div>
                        
                        <p class="text-sm text-gray-600 mt-1">${parking.address}</p>
                        
                        <div class="flex items-center mt-2 space-x-4">
                            <div class="flex items-center text-sm text-gray-600">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                ${parking.distance ? `${parking.distance.toFixed(1)} km` : ''}
                            </div>
                            
                            <div class="flex items-center text-sm text-gray-600">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                ${parking.estimatedWalkTime || 5} min walk
                            </div>
                            
                            <div class="text-sm font-medium text-gray-900">
                                ₹${parking.pricePerHour}/hr
                            </div>
                        </div>
                        
                        <div class="flex items-center mt-2">
                            <div class="flex text-accent-400">
                                ${this.renderStars(parking.rating)}
                            </div>
                            <span class="ml-1 text-sm text-gray-500">(${parking.totalReviews})</span>
                            
                            <div class="ml-auto">
                                <span class="badge ${this.getRecommendationClass(parking.recommendationScore)}">
                                    ${this.getRecommendationText(parking.recommendationScore)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    getAvailabilityClass(parking) {
        const availability = (parking.availableSlots / parking.totalSlots) * 100;
        if (availability < 20) return 'availability-low';
        if (availability < 50) return 'availability-medium';
        return 'availability-high';
    }

    getRecommendationClass(score) {
        if (score >= 80) return 'badge-success';
        if (score >= 60) return 'badge-warning';
        return 'badge-info';
    }

    getRecommendationText(score) {
        if (score >= 80) return 'Highly Recommended';
        if (score >= 60) return 'Recommended';
        return 'Available';
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    setRating(rating) {
        document.querySelectorAll('.rating-star').forEach((star, index) => {
            if (index < rating) {
                star.classList.add('text-accent-400');
                star.classList.remove('text-gray-300');
            } else {
                star.classList.add('text-gray-300');
                star.classList.remove('text-accent-400');
            }
        });
    }

    applyFilters() {
        const form = document.getElementById('filter-form');
        const formData = new FormData(form);
        
        this.filters = {
            minPrice: formData.get('min-price') || null,
            maxPrice: formData.get('max-price') || null,
            distance: document.getElementById('distance-slider').value,
            slotTypes: formData.getAll('slot-types'),
            features: formData.getAll('features'),
            rating: this.getSelectedRating()
        };

        // Close modal
        document.getElementById('filter-modal').classList.add('hidden');
        
        // Re-search with filters
        if (this.currentQuery) {
            this.performSearch();
        }
    }

    getSelectedRating() {
        const selectedStars = document.querySelectorAll('.rating-star.text-accent-400');
        return selectedStars.length;
    }

    clearSearch() {
        document.getElementById('search-input').value = '';
        this.currentQuery = '';
        this.hideAllStates();
        this.loadRecentSearches();
    }

    showLoading() {
        this.hideAllStates();
        document.getElementById('loading-state').classList.remove('hidden');
    }

    showEmptyState() {
        this.hideAllStates();
        document.getElementById('empty-state').classList.remove('hidden');
    }

    hideAllStates() {
        document.getElementById('loading-state').classList.add('hidden');
        document.getElementById('empty-state').classList.add('hidden');
        document.getElementById('results-list').classList.add('hidden');
    }

    loadRecentSearches() {
        // Load recent searches from localStorage
        const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        
        if (recentSearches.length > 0) {
            // Show recent searches
        }
    }

    // Utility function for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}
