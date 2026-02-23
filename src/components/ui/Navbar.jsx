import Link from 'next/link';
import { auth } from '../../auth';
import { LogoutButton } from '../auth/LogoutButton';


export default async function Navbar() {
    const session = await auth();

    return (
        <div className="w-full h-16 bg-blue-600 text-white flex items-center justify-between px-4">
            <Link href="/" className="font-bold text-xl">Escuela 2026</Link>

            <div className="flex gap-4 items-center">
                {session ? (
                    <>
                        <Link href="/dashboard">Dashboard</Link>
                        {session.user.role === 'ADMIN' && (
                            <Link href="/admin">Admin</Link>
                        )}
                        <div className="flex items-center gap-2">
                            {session.user.image && <img src={session.user.image} alt="User" className="w-8 h-8 rounded-full" />}
                            <LogoutButton />
                        </div>
                    </>
                ) : (
                    <>
                        <Link href="/auth/login">Login</Link>
                        <Link href="/auth/register">Register</Link>
                    </>
                )}
            </div>
        </div>
    );
}
