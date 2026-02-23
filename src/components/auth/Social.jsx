'use client';

import { socialLogin } from '../../lib/actions/auth';
import { Button } from '../ui/Button';

export function Social() {
    return (
        <div className="flex flex-col gap-3 w-full max-w-sm mx-auto">
            <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">O continuar con</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <div className="grid grid-cols-3 gap-3">
                <Button
                    variant="outline"
                    className="flex items-center justify-center p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => socialLogin('google')}
                >
                    Google
                </Button>
                <Button
                    variant="outline"
                    className="flex items-center justify-center p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => socialLogin('github')}
                >
                    GitHub
                </Button>
                <Button
                    variant="outline"
                    className="flex items-center justify-center p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors bg-[#5865F2] text-white border-none hover:bg-[#4752C4]"
                    onClick={() => socialLogin('discord')}
                >
                    Discord
                </Button>
            </div>
        </div>
    );
}
