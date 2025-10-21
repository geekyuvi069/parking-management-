// Forgot Password Page Component
import { AuthService } from '../auth.js';
import { ToastService } from '../utils.js';

export default class ForgotPasswordPage {
    constructor() {
        this.auth = new AuthService();
        this.toast = new ToastService();
        this.title = 'Forgot Password';
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div class="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 class="mt-6 text-center text-3xl font-bold text-gray-900">
                        Reset your password
                    </h2>
                    <p class="mt-2 text-center text-sm text-gray-600">
                        Enter your email to receive a reset link
                    </p>
                </div>
                <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                        <form id="forgot-form" class="space-y-6">
                            <div>
                                <label for="email" class="form-label">Email</label>
                                <input id="email" type="email" class="form-input" placeholder="you@example.com" required />
                            </div>
                            <button type="submit" class="btn btn-primary w-full">Send reset link</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        const form = document.getElementById('forgot-form');
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            try {
                await this.auth.forgotPassword(email);
                this.toast.success('Reset link sent to your email');
                window.app.router.navigate('/login');
            } catch {}
        });
    }
}


