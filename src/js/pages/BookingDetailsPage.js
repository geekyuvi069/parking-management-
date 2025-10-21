// Booking Details Placeholder Page
export default class BookingDetailsPage {
    constructor() {
        this.title = 'Booking Details';
    }

    async render() {
        const bookingId = this.params?.id || '';
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">Booking Details</h1>
                <p class="text-gray-600">Booking ID: ${bookingId}</p>
            </div>
        `;
    }

    async init() {}
}


