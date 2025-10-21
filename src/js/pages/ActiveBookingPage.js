// Active Booking Placeholder Page
export default class ActiveBookingPage {
    constructor() {
        this.title = 'Active Booking';
    }

    async render() {
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">Active Booking</h1>
                <div class="card">
                    <div class="card-body">
                        <p class="text-gray-700">Live timer, current charges, and QR code will appear here.</p>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {}
}


