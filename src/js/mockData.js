// Mock data for the Smart Parking System
export const mockData = {
    // Nearby parking spots
    nearbyParking: [
        {
            id: 'p1',
            name: 'Central Plaza Parking',
            address: '123 Main St, Downtown',
            location: { lat: 40.7128, lng: -74.0060 },
            availableSlots: 15,
            totalSlots: 50,
            pricePerHour: 5.99,
            distance: 0.5,
            rating: 4.5,
            features: ['covered', 'security', 'ev_charging'],
            slotTypes: ['standard', 'compact', 'handicapped'],
            images: ['/src/assets/parking1.jpg']
        },
        {
            id: 'p2',
            name: 'Riverside Garage',
            address: '456 River Rd, Eastside',
            location: { lat: 40.7138, lng: -74.0050 },
            availableSlots: 8,
            totalSlots: 30,
            pricePerHour: 4.50,
            distance: 0.8,
            rating: 4.0,
            features: ['security', 'valet'],
            slotTypes: ['standard', 'compact'],
            images: ['/src/assets/parking2.jpg']
        },
        {
            id: 'p3',
            name: 'Westfield Mall Parking',
            address: '789 Shopping Ave, Westside',
            location: { lat: 40.7118, lng: -74.0080 },
            availableSlots: 25,
            totalSlots: 100,
            pricePerHour: 3.99,
            distance: 1.2,
            rating: 3.8,
            features: ['covered', 'security', 'car_wash'],
            slotTypes: ['standard', 'compact', 'handicapped', 'ev'],
            images: ['/src/assets/parking3.jpg']
        }
    ],
    
    // User bookings
    bookings: [
        {
            id: 'b1',
            parkingId: 'p1',
            parkingName: 'Central Plaza Parking',
            startTime: new Date(Date.now() + 3600000).toISOString(),
            endTime: new Date(Date.now() + 7200000).toISOString(),
            status: 'upcoming',
            totalPrice: 11.98,
            slotNumber: 'A-15'
        }
    ],
    
    // User profile
    userProfile: {
        id: 'u1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        vehicles: [
            {
                id: 'v1',
                licensePlate: 'ABC-1234',
                make: 'Toyota',
                model: 'Camry',
                color: 'Silver'
            }
        ],
        paymentMethods: [
            {
                id: 'pm1',
                type: 'credit_card',
                last4: '4242',
                expiryMonth: 12,
                expiryYear: 2025,
                isDefault: true
            }
        ]
    }
};

// Helper function to get mock data with a delay to simulate API call
export const getMockData = (path, params = {}) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Parse the path to determine what data to return
            if (path === '/parking/nearby') {
                // Adjust the current location of the mock data based on params
                const mockParkingData = mockData.nearbyParking.map(parking => ({
                    ...parking,
                    location: {
                        lat: params.lat + (Math.random() * 0.01 - 0.005),
                        lng: params.lng + (Math.random() * 0.01 - 0.005)
                    }
                }));
                resolve({ data: mockParkingData });
            } else if (path.startsWith('/parking/') && path.split('/').length === 3) {
                const parkingId = path.split('/')[2];
                const parking = mockData.nearbyParking.find(p => p.id === parkingId);
                resolve({ data: parking || null });
            } else if (path === '/bookings') {
                resolve({ data: mockData.bookings });
            } else if (path === '/user/profile') {
                resolve({ data: mockData.userProfile });
            } else {
                // Default empty response
                resolve({ data: [] });
            }
        }, 500); // Simulate network delay
    });
};