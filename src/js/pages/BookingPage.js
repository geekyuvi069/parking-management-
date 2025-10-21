// Booking Flow Placeholder Page
export default class BookingPage {
    constructor() {
        this.title = 'Book Parking';
    }

    async render() {
        const parkingId = this.params?.parkingId || '';
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">Booking Flow</h1>
                <p class="text-gray-600 mb-6">Parking ID: ${parkingId}</p>
                <div class="card">
                    <div class="card-body">
                        <p class="text-gray-700">This is a placeholder for the multi-step booking flow.</p>
                        <div class="mt-4">
                            <button class="btn btn-primary" onclick="window.app.router.navigate('/booking/active')">Go to Active Booking</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {}
}


