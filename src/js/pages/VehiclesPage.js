// Vehicles Placeholder Page
export default class VehiclesPage {
    constructor() {
        this.title = 'Vehicles';
    }

    async render() {
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">My Vehicles</h1>
                <p class="text-gray-700">Vehicle management UI will be implemented here.</p>
            </div>
        `;
    }

    async init() {}
}


