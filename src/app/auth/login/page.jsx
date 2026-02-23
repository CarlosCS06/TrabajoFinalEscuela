import { LoginForm } from '../../../components/auth/LoginForm';
import { Social } from '../../../components/auth/Social';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-6">
                <h1 className="text-3xl font-extrabold text-blue-600">
                    ESCUELA 2026
                </h1>
            </div>

            <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-md">
                <LoginForm />
                <div className="mt-4">
                    <Social />
                </div>
            </div>
        </div>
    );
}
