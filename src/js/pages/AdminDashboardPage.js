// Admin Dashboard Placeholder Page
export default class AdminDashboardPage {
    constructor() {
        this.title = 'Admin Dashboard';
    }

    async render() {
        return `
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">Admin Dashboard</h1>
                <p class="text-gray-700">Admin analytics and management tools will be implemented here.</p>
            </div>
        `;
    }

    async init() {}
}


