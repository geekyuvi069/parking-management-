// Simple API handler placeholder to satisfy router dynamic import
export default class ApiHandler {
    constructor() {
        this.title = 'API Handler';
    }

    async render() {
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">API Handler</h1>
                <p class="text-gray-700">This route is reserved for API calls. No UI to display.</p>
            </div>
        `;
    }

    async init() {
        // No-op. This is only to prevent missing import errors.
    }
}


