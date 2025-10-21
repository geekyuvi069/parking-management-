// Home Page Component
import { ApiService } from '../api.js';
import { SocketService } from '../socket.js';
import { ToastService } from '../utils.js';

export default class HomePage {
    constructor() {
        this.api = new ApiService();
        this.socket = new SocketService();
        this.toast = new ToastService();
        this.map = null;
        this.markers = [];
        this.currentLocation = null;
        this.nearbyParking = [];
        this.isMapLoaded = false;
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50">
                <!-- Header -->
                <div class="bg-white shadow-sm border-b border-gray-200">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex justify-between items-center h-16">
                            <div class="flex items-center">
                                <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                    <span class="text-white font-bold text-sm">SP</span>
                                </div>
                                <span class="ml-2 text-xl font-bold text-gray-900">SmartPark</span>
                            </div>
                            
                            <div class="flex items-center space-x-4">
                                <button id="filter-btn" class="btn btn-outline btn-sm">
                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
                                    </svg>
                                    Filter
                                </button>
                                
                                <button id="search-btn" class="btn btn-primary btn-sm">
                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                    </svg>
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="flex h-screen">
                    <!-- Map Container -->
                    <div class="flex-1 relative">
                        <div id="map" class="w-full h-full"></div>
                        
                        <!-- Map Controls -->
                        <div class="absolute top-4 right-4 space-y-2">
                            <button id="current-location-btn" class="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                            </button>
                            
                            <button id="map-type-btn" class="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                                </svg>
                            </button>
                        </div>

                        <!-- Loading Overlay -->
                        <div id="map-loading" class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                            <div class="text-center">
                                <div class="spinner w-8 h-8 mx-auto mb-2"></div>
                                <p class="text-gray-600">Loading map...</p>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Sheet -->
                    <div id="bottom-sheet" class="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl transform translate-y-full transition-transform duration-300 z-10 max-h-[50vh]">
                        <div class="p-4">
                            <!-- Handle -->
                            <div class="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4 cursor-pointer" id="bottom-sheet-handle"></div>
                            
                            <!-- Header -->
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="text-lg font-semibold text-gray-900">Nearby Parking</h3>
                                <button id="close-bottom-sheet" class="text-gray-400 hover:text-gray-600">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </button>
                            </div>

                            <!-- Parking List -->
                            <div id="parking-list" class="space-y-3 max-h-[30vh] overflow-y-auto scrollbar-thin">
                                <div class="text-center text-sm text-gray-500 py-2">Tap the handle above to expand or collapse</div>
                                <!-- Parking items will be loaded here -->
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Filter Modal -->
                <div id="filter-modal" class="modal-overlay hidden">
                    <div class="modal-content max-w-md">
                        <div class="modal-header">
                            <h3 class="text-lg font-semibold text-gray-900">Filter Parking</h3>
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
                                    <input type="range" id="distance-slider" class="w-full" min="1" max="20" value="5">
                                    <div class="flex justify-between text-sm text-gray-500 mt-1">
                                        <span>1 km</span>
                                        <span id="distance-value">5 km</span>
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
        await this.initializeMap();
        this.setupEventListeners();
        await this.loadNearbyParking();
        this.setupSocketListeners();
    }

    async initializeMap() {
        try {
            // Wait for Google Maps to load
            await this.waitForGoogleMaps();
            
            // Get user's current location
            this.currentLocation = await this.getCurrentLocation();
            
            // Initialize map
            this.map = new google.maps.Map(document.getElementById('map'), {
                center: this.currentLocation,
                zoom: 15,
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                styles: this.getMapStyles(),
                disableDefaultUI: false,
                zoomControl: true,
                mapTypeControl: true,
                scaleControl: true,
                streetViewControl: false,
                rotateControl: false,
                fullscreenControl: true
            });

            // Add current location marker
            this.addCurrentLocationMarker();

            // Hide loading overlay
            document.getElementById('map-loading').style.display = 'none';
            this.isMapLoaded = true;

        } catch (error) {
            console.error('Map initialization failed:', error);
            this.toast.error('Failed to load map');
        }
    }

    waitForGoogleMaps() {
        return new Promise((resolve, reject) => {
            if (typeof google !== 'undefined' && google.maps) {
                resolve();
                return;
            }

            const timeout = setTimeout(() => {
                // Show a more user-friendly error message
                document.getElementById('map-loading').innerHTML = `
                    <div class="text-center p-4">
                        <svg class="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">Google Maps Error</h3>
                        <p class="text-gray-600 mb-4">Unable to load Google Maps. This may be due to:</p>
                        <ul class="text-left text-sm text-gray-600 mb-4 mx-auto max-w-xs">
                            <li class="mb-1">• API key billing not enabled</li>
                            <li class="mb-1">• API key restrictions</li>
                            <li class="mb-1">• Network connectivity issues</li>
                        </ul>
                        <button id="retry-map-btn" class="btn btn-primary">Retry</button>
                    </div>
                `;
                
                // Add retry button functionality
                document.getElementById('retry-map-btn')?.addEventListener('click', () => {
                    window.location.reload();
                });
                
                reject(new Error('Google Maps failed to load'));
            }, 10000);

            // Poll for google.maps since we removed the callback param
            const checkInterval = setInterval(() => {
                if (typeof google !== 'undefined' && google.maps) {
                    clearInterval(checkInterval);
                    clearTimeout(timeout);
                    resolve();
                }
            }, 200);
        });
    }

    getCurrentLocation() {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                console.warn('Geolocation not supported, using default location');
                // Default to New York City coordinates
                this.toast.warning('Location services not supported by your browser. Using default location.');
                resolve({ lat: 40.7128, lng: -74.0060 });
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    resolve(location);
                },
                (error) => {
                    console.warn('Error getting location, using default:', error);
                    // Default to New York City coordinates instead of Mumbai
                    this.toast.warning('Using default location. Please enable location services for better results.');
                    resolve({ lat: 40.7128, lng: -74.0060 });
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000 // Reduced from 300000
                }
            );
        });
    }

    addCurrentLocationMarker() {
        if (!this.map || !this.currentLocation) return;

        const marker = new google.maps.Marker({
            position: this.currentLocation,
            map: this.map,
            title: 'Your Location',
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: '#2563eb',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2
            }
        });

        this.markers.push(marker);
    }

    getMapStyles() {
        return [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ];
    }

    async loadNearbyParking() {
        try {
            // Default location if user location is not available
            const location = this.currentLocation || { lat: 40.7128, lng: -74.0060 };
            
            const response = await this.api.get('/parking/nearby', {
                lat: location.lat,
                lng: location.lng,
                radius: 5 // 5km radius
            });

            this.nearbyParking = response.data;
            
            // Only proceed if we have data and the map is loaded
            if (this.nearbyParking && this.nearbyParking.length > 0 && this.isMapLoaded) {
                this.addParkingMarkers();
                this.renderParkingList();
                
                // Show the bottom sheet with parking options in minimized state
                const bottomSheet = document.getElementById('bottom-sheet');
                if (bottomSheet) {
                    bottomSheet.classList.remove('translate-y-full');
                    bottomSheet.classList.add('translate-y-[80%]'); // Show only a small part
                }
            } else {
                console.log('No nearby parking found or map not loaded yet');
            }
        } catch (error) {
            console.error('Failed to load nearby parking:', error);
            this.toast.error('Failed to load parking data. Using mock data instead.');
            
            // Try to use mock data directly as fallback
            try {
                const { getMockData } = await import('../mockData.js');
                const mockResponse = await getMockData('/parking/nearby', {
                    lat: this.currentLocation?.lat || 40.7128,
                    lng: this.currentLocation?.lng || -74.0060
                });
                
                this.nearbyParking = mockResponse.data;
                if (this.isMapLoaded && this.nearbyParking.length > 0) {
                    this.addParkingMarkers();
                    this.renderParkingList();
                    
                    // Show the bottom sheet in minimized state
                    const bottomSheet = document.getElementById('bottom-sheet');
                    if (bottomSheet) {
                        bottomSheet.classList.remove('translate-y-full');
                        bottomSheet.classList.add('translate-y-[80%]'); // Show only a small part
                    }
                }
            } catch (mockError) {
                console.error('Failed to load mock data:', mockError);
            }
        }
    }

    addParkingMarkers() {
        this.nearbyParking.forEach(parking => {
            const marker = new google.maps.Marker({
                position: { lat: parking.location.lat, lng: parking.location.lng },
                map: this.map,
                title: parking.name,
                icon: this.getParkingMarkerIcon(parking)
            });

            // Add click listener
            marker.addListener('click', () => {
                this.showParkingInfo(parking);
            });

            this.markers.push(marker);
        });
    }

    getParkingMarkerIcon(parking) {
        const availability = (parking.availableSlots / parking.totalSlots) * 100;
        let color = '#10b981'; // Green for high availability
        
        if (availability < 20) color = '#ef4444'; // Red for low availability
        else if (availability < 50) color = '#f59e0b'; // Amber for medium availability

        return {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: color,
            fillOpacity: 0.8,
            strokeColor: '#ffffff',
            strokeWeight: 2
        };
    }

    showParkingInfo(parking) {
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div class="p-2">
                    <h3 class="font-semibold text-gray-900">${parking.name}</h3>
                    <p class="text-sm text-gray-600">${parking.availableSlots}/${parking.totalSlots} slots available</p>
                    <p class="text-sm text-gray-600">₹${parking.pricePerHour}/hour</p>
                    <button onclick="window.app.router.navigate('/parking/${parking.id}')" 
                            class="mt-2 px-3 py-1 bg-primary-500 text-white text-sm rounded hover:bg-primary-600">
                        View Details
                    </button>
                </div>
            `
        });

        const marker = this.markers.find(m => 
            m.getPosition().lat() === parking.location.lat && 
            m.getPosition().lng() === parking.location.lng
        );

        if (marker) {
            infoWindow.open(this.map, marker);
        }
    }

    renderParkingList() {
        const container = document.getElementById('parking-list');
        if (!container) return;

        container.innerHTML = this.nearbyParking.map(parking => `
            <div class="parking-card p-4" onclick="window.app.router.navigate('/parking/${parking.id}')">
                <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                        <img src="${parking.images[0] || '/placeholder-parking.jpg'}" 
                             alt="${parking.name}" 
                             class="w-16 h-16 rounded-lg object-cover">
                    </div>
                    
                    <div class="flex-1 min-w-0">
                        <h4 class="text-sm font-medium text-gray-900 truncate">${parking.name}</h4>
                        <p class="text-xs text-gray-500 mt-1">${parking.address}</p>
                        
                        <div class="flex items-center mt-2 space-x-4">
                            <div class="flex items-center">
                                <div class="availability-indicator ${this.getAvailabilityClass(parking)}"></div>
                                <span class="ml-1 text-xs text-gray-600">${parking.availableSlots} slots</span>
                            </div>
                            
                            <div class="text-xs text-gray-600">
                                ${parking.distance ? `${parking.distance.toFixed(1)} km` : ''}
                            </div>
                            
                            <div class="text-xs font-medium text-gray-900">
                                ₹${parking.pricePerHour}/hr
                            </div>
                        </div>
                        
                        <div class="flex items-center mt-2">
                            <div class="flex text-accent-400">
                                ${this.renderStars(parking.rating)}
                            </div>
                            <span class="ml-1 text-xs text-gray-500">(${parking.totalReviews})</span>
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

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    setupEventListeners() {
        // Search button
        document.getElementById('search-btn')?.addEventListener('click', () => {
            window.app.router.navigate('/search');
        });

        // Filter button
        document.getElementById('filter-btn')?.addEventListener('click', () => {
            document.getElementById('filter-modal').classList.remove('hidden');
        });

        // Current location button
        document.getElementById('current-location-btn')?.addEventListener('click', () => {
            this.centerMapOnCurrentLocation();
        });

        // Bottom sheet toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('.parking-card')) {
                this.toggleBottomSheet();
            }
        });

        // Distance slider
        const distanceSlider = document.getElementById('distance-slider');
        const distanceValue = document.getElementById('distance-value');
        if (distanceSlider && distanceValue) {
            distanceSlider.addEventListener('input', (e) => {
                distanceValue.textContent = `${e.target.value} km`;
            });
        }

        // Rating stars
        document.querySelectorAll('.rating-star').forEach(star => {
            star.addEventListener('click', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                this.setRating(rating);
            });
        });

        // Apply filters
        document.getElementById('apply-filters')?.addEventListener('click', () => {
            this.applyFilters();
        });
    }

    setupSocketListeners() {
        // Listen for real-time availability updates
        this.socket.onAvailabilityUpdate((data) => {
            this.updateParkingAvailability(data);
        });
    }

    updateParkingAvailability(data) {
        // Update the parking data
        const parkingIndex = this.nearbyParking.findIndex(p => p.id === data.parkingLotId);
        if (parkingIndex !== -1) {
            this.nearbyParking[parkingIndex].availableSlots = data.availableSlots;
            
            // Update marker icon
            this.updateMarkerIcon(data.parkingLotId, data.availableSlots);
            
            // Update parking list
            this.renderParkingList();
        }
    }

    updateMarkerIcon(parkingId, availableSlots) {
        const parking = this.nearbyParking.find(p => p.id === parkingId);
        if (!parking) return;

        const marker = this.markers.find(m => 
            m.getPosition().lat() === parking.location.lat && 
            m.getPosition().lng() === parking.location.lng
        );

        if (marker) {
            marker.setIcon(this.getParkingMarkerIcon(parking));
        }
    }

    centerMapOnCurrentLocation() {
        if (this.map && this.currentLocation) {
            this.map.setCenter(this.currentLocation);
            this.map.setZoom(15);
        }
    }

    toggleBottomSheet(forceClose = false) {
        const bottomSheet = document.getElementById('bottom-sheet');
        if (bottomSheet) {
            if (forceClose) {
                bottomSheet.classList.add('translate-y-full');
            } else {
                bottomSheet.classList.toggle('translate-y-full');
            }
        }
    }
    
    toggleBottomSheetCollapse() {
        const bottomSheet = document.getElementById('bottom-sheet');
        const handle = document.getElementById('bottom-sheet-handle');
        
        if (bottomSheet) {
            if (bottomSheet.classList.contains('translate-y-0')) {
                // Collapse to minimized state
                bottomSheet.classList.remove('translate-y-0');
                bottomSheet.classList.add('translate-y-[80%]');
            } else if (bottomSheet.classList.contains('translate-y-[80%]')) {
                // Fully expand
                bottomSheet.classList.remove('translate-y-[80%]');
                bottomSheet.classList.add('translate-y-0');
            } else {
                // Initial state - show minimized
                bottomSheet.classList.remove('translate-y-full');
                bottomSheet.classList.add('translate-y-[80%]');
            }
        }
        
        // Add event listener to handle
        if (handle && !handle._hasClickListener) {
            handle.addEventListener('click', () => this.toggleBottomSheetCollapse());
            handle._hasClickListener = true;
        }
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
        
        const filters = {
            minPrice: formData.get('min-price') || null,
            maxPrice: formData.get('max-price') || null,
            distance: document.getElementById('distance-slider').value,
            slotTypes: formData.getAll('slot-types'),
            features: formData.getAll('features'),
            rating: this.getSelectedRating()
        };

        // Apply filters to parking list
        this.filterParkingList(filters);
        
        // Close modal
        document.getElementById('filter-modal').classList.add('hidden');
    }

    getSelectedRating() {
        const selectedStars = document.querySelectorAll('.rating-star.text-accent-400');
        return selectedStars.length;
    }

    filterParkingList(filters) {
        let filtered = [...this.nearbyParking];

        // Apply price filter
        if (filters.minPrice) {
            filtered = filtered.filter(p => p.pricePerHour >= parseFloat(filters.minPrice));
        }
        if (filters.maxPrice) {
            filtered = filtered.filter(p => p.pricePerHour <= parseFloat(filters.maxPrice));
        }

        // Apply distance filter
        filtered = filtered.filter(p => !p.distance || p.distance <= parseFloat(filters.distance));

        // Apply slot type filter
        if (filters.slotTypes.length > 0) {
            filtered = filtered.filter(p => 
                filters.slotTypes.some(type => p.slotTypes?.includes(type))
            );
        }

        // Apply features filter
        if (filters.features.length > 0) {
            filtered = filtered.filter(p => 
                filters.features.every(feature => p.features?.includes(feature))
            );
        }

        // Apply rating filter
        if (filters.rating > 0) {
            filtered = filtered.filter(p => p.rating >= filters.rating);
        }

        // Update the display
        this.nearbyParking = filtered;
        this.renderParkingList();
    }
}
