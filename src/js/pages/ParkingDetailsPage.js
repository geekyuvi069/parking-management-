// Parking Details Page Component
import { ApiService } from '../api.js';
import { ToastService } from '../utils.js';
import { SocketService } from '../socket.js';

export default class ParkingDetailsPage {
    constructor() {
        this.api = new ApiService();
        this.toast = new ToastService();
        this.socket = new SocketService();
        this.parkingId = null;
        this.parkingData = null;
        this.currentImageIndex = 0;
        this.isLoading = true;
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex items-center h-16">
                            <!-- Back Button -->
                            <button onclick="window.history.back()" 
                                    class="mr-4 p-2 text-gray-600 hover:text-gray-900">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                                </svg>
                            </button>
                            
                            <h1 class="text-lg font-semibold text-gray-900 truncate">
                                Parking Details
                            </h1>
                            
                            <div class="ml-auto flex items-center space-x-2">
                                <button id="share-btn" class="p-2 text-gray-600 hover:text-gray-900">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                                    </svg>
                                </button>
                                
                                <button id="favorite-btn" class="p-2 text-gray-600 hover:text-gray-900">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Loading State -->
                <div id="loading-state" class="flex items-center justify-center min-h-96">
                    <div class="text-center">
                        <div class="spinner w-8 h-8 mx-auto mb-4"></div>
                        <p class="text-gray-600">Loading parking details...</p>
                    </div>
                </div>

                <!-- Content -->
                <div id="content" class="hidden">
                    <!-- Image Gallery -->
                    <div class="relative bg-gray-200 h-64 sm:h-80">
                        <div id="image-gallery" class="relative w-full h-full overflow-hidden">
                            <!-- Images will be loaded here -->
                        </div>
                        
                        <!-- Image Navigation -->
                        <button id="prev-image" class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                        </button>
                        
                        <button id="next-image" class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        
                        <!-- Image Indicators -->
                        <div id="image-indicators" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            <!-- Indicators will be generated here -->
                        </div>
                    </div>

                    <!-- Main Content -->
                    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <!-- Header Info -->
                        <div class="mb-6">
                            <div class="flex items-start justify-between mb-4">
                                <div>
                                    <h1 id="parking-name" class="text-2xl font-bold text-gray-900 mb-2"></h1>
                                    <div class="flex items-center space-x-4">
                                        <div class="flex items-center">
                                            <div class="flex text-accent-400">
                                                <span id="rating-stars"></span>
                                            </div>
                                            <span id="rating-text" class="ml-2 text-sm text-gray-600"></span>
                                        </div>
                                        <div class="flex items-center text-sm text-gray-600">
                                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            </svg>
                                            <span id="distance-text"></span>
                                        </div>
                                    </div>
                                </div>
                                
                                <button id="navigate-btn" class="btn btn-outline btn-sm">
                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                                    </svg>
                                    Navigate
                                </button>
                            </div>
                            
                            <p id="parking-address" class="text-gray-600"></p>
                        </div>

                        <!-- Live Availability Card -->
                        <div class="card mb-6">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold text-gray-900">Live Availability</h3>
                                <p class="text-sm text-gray-600">Updated <span id="last-updated"></span></p>
                            </div>
                            <div class="card-body">
                                <div id="availability-slots" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <!-- Slot types will be loaded here -->
                                </div>
                            </div>
                        </div>

                        <!-- Features -->
                        <div class="card mb-6">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold text-gray-900">Features</h3>
                            </div>
                            <div class="card-body">
                                <div id="features-list" class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    <!-- Features will be loaded here -->
                                </div>
                            </div>
                        </div>

                        <!-- Pricing -->
                        <div class="card mb-6">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold text-gray-900">Pricing</h3>
                            </div>
                            <div class="card-body">
                                <div id="pricing-info">
                                    <!-- Pricing will be loaded here -->
                                </div>
                            </div>
                        </div>

                        <!-- Operating Hours -->
                        <div class="card mb-6">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold text-gray-900">Operating Hours</h3>
                            </div>
                            <div class="card-body">
                                <div id="operating-hours">
                                    <!-- Hours will be loaded here -->
                                </div>
                            </div>
                        </div>

                        <!-- Reviews -->
                        <div class="card mb-6">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold text-gray-900">Reviews</h3>
                            </div>
                            <div class="card-body">
                                <div id="reviews-section">
                                    <!-- Reviews will be loaded here -->
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Action Bar -->
                    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20">
                        <div class="max-w-4xl mx-auto flex items-center justify-between">
                            <div>
                                <div class="text-2xl font-bold text-gray-900">
                                    ₹<span id="price-display"></span>/hour
                                </div>
                                <div class="text-sm text-gray-600">
                                    <span id="available-slots-display"></span> slots available
                                </div>
                            </div>
                            
                            <button id="book-now-btn" class="btn btn-primary btn-lg">
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        this.parkingId = this.params.id;
        await this.loadParkingDetails();
        this.setupEventListeners();
        this.setupSocketListeners();
    }

    async loadParkingDetails() {
        try {
            this.isLoading = true;
            const response = await this.api.get(`/parking/${this.parkingId}`);
            this.parkingData = response.data;
            this.renderContent();
            this.isLoading = false;
        } catch (error) {
            console.error('Failed to load parking details:', error);
            this.toast.error('Failed to load parking details');
            this.isLoading = false;
        }
    }

    renderContent() {
        if (!this.parkingData) return;

        // Hide loading, show content
        document.getElementById('loading-state').classList.add('hidden');
        document.getElementById('content').classList.remove('hidden');

        // Render basic info
        document.getElementById('parking-name').textContent = this.parkingData.name;
        document.getElementById('parking-address').textContent = this.parkingData.address;
        document.getElementById('distance-text').textContent = this.parkingData.distance ? `${this.parkingData.distance.toFixed(1)} km away` : '';
        
        // Render rating
        this.renderRating(this.parkingData.rating, this.parkingData.totalReviews);
        
        // Render images
        this.renderImageGallery();
        
        // Render availability
        this.renderAvailability();
        
        // Render features
        this.renderFeatures();
        
        // Render pricing
        this.renderPricing();
        
        // Render operating hours
        this.renderOperatingHours();
        
        // Render reviews
        this.renderReviews();
        
        // Update bottom bar
        this.updateBottomBar();
    }

    renderRating(rating, totalReviews) {
        const starsContainer = document.getElementById('rating-stars');
        const ratingText = document.getElementById('rating-text');
        
        starsContainer.innerHTML = this.renderStars(rating);
        ratingText.textContent = `(${totalReviews} reviews)`;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    renderImageGallery() {
        const gallery = document.getElementById('image-gallery');
        const indicators = document.getElementById('image-indicators');
        
        if (!this.parkingData.images || this.parkingData.images.length === 0) {
            gallery.innerHTML = '<div class="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">No images available</div>';
            return;
        }

        // Render images
        gallery.innerHTML = this.parkingData.images.map((image, index) => `
            <img src="${image}" 
                 alt="${this.parkingData.name}" 
                 class="w-full h-full object-cover ${index === 0 ? 'block' : 'hidden'}"
                 data-index="${index}">
        `).join('');

        // Render indicators
        indicators.innerHTML = this.parkingData.images.map((_, index) => `
            <button class="w-2 h-2 rounded-full ${index === 0 ? 'bg-white' : 'bg-white bg-opacity-50'}" 
                    data-index="${index}"></button>
        `).join('');

        // Add click handlers for indicators
        indicators.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showImage(parseInt(e.target.dataset.index));
            });
        });
    }

    renderAvailability() {
        const container = document.getElementById('availability-slots');
        const lastUpdated = document.getElementById('last-updated');
        
        lastUpdated.textContent = 'just now';
        
        container.innerHTML = `
            <div class="text-center">
                <div class="text-2xl font-bold text-gray-900">${this.parkingData.availableSlots}</div>
                <div class="text-sm text-gray-600">Available</div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div class="bg-secondary-500 h-2 rounded-full" 
                         style="width: ${(this.parkingData.availableSlots / this.parkingData.totalSlots) * 100}%"></div>
                </div>
            </div>
            <div class="text-center">
                <div class="text-2xl font-bold text-gray-900">${this.parkingData.totalSlots - this.parkingData.availableSlots}</div>
                <div class="text-sm text-gray-600">Occupied</div>
            </div>
            <div class="text-center">
                <div class="text-2xl font-bold text-gray-900">${this.parkingData.totalSlots}</div>
                <div class="text-sm text-gray-600">Total Slots</div>
            </div>
        `;
    }

    renderFeatures() {
        const container = document.getElementById('features-list');
        
        const featureIcons = {
            'security_camera': '📹',
            'valet': '🚗',
            '24_hours': '🕐',
            'covered': '🏢',
            'ev_charging': '⚡',
            'wheelchair_accessible': '♿'
        };

        container.innerHTML = this.parkingData.features.map(feature => `
            <div class="flex items-center space-x-2">
                <span class="text-2xl">${featureIcons[feature] || '✓'}</span>
                <span class="text-sm text-gray-700">${feature.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
            </div>
        `).join('');
    }

    renderPricing() {
        const container = document.getElementById('pricing-info');
        
        container.innerHTML = `
            <div class="space-y-4">
                <div class="flex justify-between items-center">
                    <span class="text-gray-600">Base Price (per hour)</span>
                    <span class="font-semibold">₹${this.parkingData.pricePerHour}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-gray-600">Peak Hours (${this.parkingData.pricing?.peakHourMultiplier || 1.5}x)</span>
                    <span class="font-semibold">₹${Math.round(this.parkingData.pricePerHour * (this.parkingData.pricing?.peakHourMultiplier || 1.5))}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-gray-600">Weekend Rate (${this.parkingData.pricing?.weekendMultiplier || 1.2}x)</span>
                    <span class="font-semibold">₹${Math.round(this.parkingData.pricePerHour * (this.parkingData.pricing?.weekendMultiplier || 1.2))}</span>
                </div>
                ${this.parkingData.pricing?.monthlyPass ? `
                <div class="flex justify-between items-center border-t pt-4">
                    <span class="text-gray-600">Monthly Pass</span>
                    <span class="font-semibold text-primary-600">₹${this.parkingData.pricing.monthlyPass}</span>
                </div>
                ` : ''}
            </div>
        `;
    }

    renderOperatingHours() {
        const container = document.getElementById('operating-hours');
        const hours = this.parkingData.operatingHours;
        
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        
        container.innerHTML = days.map((day, index) => {
            const dayHours = hours[day];
            const isToday = new Date().getDay() === (index + 1) % 7;
            
            return `
                <div class="flex justify-between items-center py-2 ${isToday ? 'bg-primary-50 rounded px-2' : ''}">
                    <span class="font-medium ${isToday ? 'text-primary-700' : 'text-gray-700'}">${dayNames[index]}</span>
                    <span class="text-sm ${isToday ? 'text-primary-600' : 'text-gray-600'}">
                        ${dayHours.isClosed ? 'Closed' : 
                          dayHours.is24Hours ? '24 Hours' : 
                          `${dayHours.open} - ${dayHours.close}`}
                    </span>
                </div>
            `;
        }).join('');
    }

    renderReviews() {
        const container = document.getElementById('reviews-section');
        const reviews = this.parkingData.reviews || [];
        
        if (reviews.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">No reviews yet</p>';
            return;
        }

        container.innerHTML = `
            <div class="space-y-4">
                ${reviews.slice(0, 3).map(review => `
                    <div class="border-b border-gray-200 pb-4">
                        <div class="flex items-center space-x-3 mb-2">
                            <img src="${review.userPhoto || '/default-avatar.png'}" 
                                 alt="${review.userName}" 
                                 class="w-8 h-8 rounded-full">
                            <div>
                                <div class="font-medium text-gray-900">${review.userName}</div>
                                <div class="flex text-accent-400 text-sm">
                                    ${this.renderStars(review.rating)}
                                </div>
                            </div>
                        </div>
                        <p class="text-gray-700 text-sm">${review.comment}</p>
                        <div class="text-xs text-gray-500 mt-2">
                            ${new Date(review.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                `).join('')}
                ${reviews.length > 3 ? `
                    <button class="text-primary-600 text-sm font-medium">
                        View all ${reviews.length} reviews
                    </button>
                ` : ''}
            </div>
        `;
    }

    updateBottomBar() {
        document.getElementById('price-display').textContent = this.parkingData.pricePerHour;
        document.getElementById('available-slots-display').textContent = this.parkingData.availableSlots;
    }

    showImage(index) {
        // Hide all images
        document.querySelectorAll('#image-gallery img').forEach(img => {
            img.classList.add('hidden');
        });
        
        // Show selected image
        document.querySelector(`#image-gallery img[data-index="${index}"]`).classList.remove('hidden');
        
        // Update indicators
        document.querySelectorAll('#image-indicators button').forEach(btn => {
            btn.classList.remove('bg-white');
            btn.classList.add('bg-white', 'bg-opacity-50');
        });
        
        document.querySelector(`#image-indicators button[data-index="${index}"]`).classList.remove('bg-opacity-50');
        document.querySelector(`#image-indicators button[data-index="${index}"]`).classList.add('bg-white');
        
        this.currentImageIndex = index;
    }

    setupEventListeners() {
        // Image navigation
        document.getElementById('prev-image').addEventListener('click', () => {
            const prevIndex = this.currentImageIndex > 0 ? this.currentImageIndex - 1 : this.parkingData.images.length - 1;
            this.showImage(prevIndex);
        });

        document.getElementById('next-image').addEventListener('click', () => {
            const nextIndex = this.currentImageIndex < this.parkingData.images.length - 1 ? this.currentImageIndex + 1 : 0;
            this.showImage(nextIndex);
        });

        // Navigate button
        document.getElementById('navigate-btn').addEventListener('click', () => {
            const url = `https://www.google.com/maps/dir/?api=1&destination=${this.parkingData.location.lat},${this.parkingData.location.lng}`;
            window.open(url, '_blank');
        });

        // Book now button
        document.getElementById('book-now-btn').addEventListener('click', () => {
            window.app.router.navigate(`/book/${this.parkingId}`);
        });

        // Share button
        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareParking();
        });

        // Favorite button
        document.getElementById('favorite-btn').addEventListener('click', () => {
            this.toggleFavorite();
        });
    }

    setupSocketListeners() {
        // Listen for availability updates
        this.socket.onAvailabilityUpdate((data) => {
            if (data.parkingLotId === this.parkingId) {
                this.updateAvailability(data);
            }
        });
    }

    updateAvailability(data) {
        this.parkingData.availableSlots = data.availableSlots;
        this.renderAvailability();
        this.updateBottomBar();
        
        // Update last updated time
        document.getElementById('last-updated').textContent = 'just now';
    }

    shareParking() {
        if (navigator.share) {
            navigator.share({
                title: this.parkingData.name,
                text: `Check out this parking spot: ${this.parkingData.name}`,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            this.toast.success('Link copied to clipboard!');
        }
    }

    toggleFavorite() {
        // Toggle favorite status
        this.toast.success('Added to favorites!');
    }
}
