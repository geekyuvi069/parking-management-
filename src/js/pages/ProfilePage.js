// Profile Placeholder Page
export default class ProfilePage {
    constructor() {
        this.title = 'Profile';
    }

    async render() {
        return `
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-4">Profile</h1>
                <p class="text-gray-700">User profile and settings will go here.</p>
            </div>
        `;
    }

    async init() {}
}


