// 404 Not Found Page Component
export default class NotFoundPage {
    constructor() {
        this.title = 'Page Not Found';
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
                    <div class="flex justify-center mb-8">
                        <div class="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                            <svg class="w-12 h-12 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 7.291A7.962 7.962 0 0012 5c-2.34 0-4.29 1.009-5.824 2.709"></path>
                            </svg>
                        </div>
                    </div>
                    
                    <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
                    <h2 class="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
                    <p class="text-gray-600 mb-8">
                        Sorry, we couldn't find the page you're looking for. 
                        The page might have been moved, deleted, or doesn't exist.
                    </p>
                    
                    <div class="space-y-4">
                        <button onclick="window.app.router.navigate('/')" 
                                class="btn btn-primary w-full sm:w-auto">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                            </svg>
                            Go Home
                        </button>
                        
                        <button onclick="window.history.back()" 
                                class="btn btn-outline w-full sm:w-auto ml-0 sm:ml-4">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                            </svg>
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        // No initialization needed for 404 page
    }
}
