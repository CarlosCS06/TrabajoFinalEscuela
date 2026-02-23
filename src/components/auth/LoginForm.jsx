'use client';

import { useActionState } from 'react';
import { loginUser } from '../../lib/actions/auth';
import { Button } from '../ui/Button';
import Link from 'next/link';

export function LoginForm() {
    const [errorMessage, dispatch] = useActionState(loginUser, undefined);

    return (
        <form action={dispatch} className="space-y-4 w-full max-w-sm mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Iniciar Sesión
            </h1>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">
                        Correo electrónico
                    </label>
                    <input
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        id="email"
                        type="email"
                        name="email"
                        placeholder="tu@email.com"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        id="password"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        required
                        minLength={6}
                    />
                </div>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors mt-6">
                Entrar
            </Button>

            {errorMessage && (
                <p className="text-sm text-red-500 text-center mt-2">{errorMessage}</p>
            )}

            <div className="text-center mt-6 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                    ¿No tienes cuenta?{' '}
                    <Link href="/auth/register" className="text-blue-600 font-semibold hover:underline">
                        Registrate
                    </Link>
                </p>
            </div>
        </form>
    );
}
