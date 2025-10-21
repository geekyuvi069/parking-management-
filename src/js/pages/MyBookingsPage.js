// My Bookings Placeholder Page
export default class MyBookingsPage {
    constructor() {
        this.title = 'My Bookings';
    }

    async render() {
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">My Bookings</h1>
                <p class="text-gray-700">Bookings list will be shown here.</p>
            </div>
        `;
    }

    async init() {}
}


