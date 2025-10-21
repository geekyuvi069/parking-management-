// Reset Password Page Component
import { AuthService } from '../auth.js';
import { ToastService } from '../utils.js';

export default class ResetPasswordPage {
    constructor() {
        this.auth = new AuthService();
        this.toast = new ToastService();
        this.title = 'Reset Password';
    }

    async render() {
        return `
            <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div class="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 class="mt-6 text-center text-3xl font-bold text-gray-900">
                        Create a new password
                    </h2>
                </div>
                <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                        <form id="reset-form" class="space-y-6">
                            <div>
                                <label for="password" class="form-label">New Password</label>
                                <input id="password" type="password" class="form-input" placeholder="••••••••" required />
                            </div>
                            <div>
                                <label for="confirm" class="form-label">Confirm Password</label>
                                <input id="confirm" type="password" class="form-input" placeholder="••••••••" required />
                            </div>
                            <button type="submit" class="btn btn-primary w-full">Reset Password</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    async init() {
        const form = document.getElementById('reset-form');
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const confirm = document.getElementById('confirm').value;
            if (password !== confirm) {
                this.toast.error('Passwords do not match');
                return;
            }
            const params = new URLSearchParams(window.location.search);
            const token = params.get('token') || '';
            try {
                await this.auth.resetPassword(token, password);
                this.toast.success('Password reset successfully');
                window.app.router.navigate('/login');
            } catch {}
        });
    }
}


