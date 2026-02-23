import { auth } from '../../auth';
import { prisma } from '../../lib/prisma';
import { redirect } from 'next/navigation';
import { Button } from '../../components/ui/Button';

import Link from 'next/link';
import { EditProfileModal } from '../../components/users/EditProfileModal';



export default async function DashboardPage() {
    const session = await auth();

    if (!session) {
        redirect('/auth/login');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

            <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl">
                <h2 className="text-xl font-semibold mb-4">My Profile</h2>
                <div className="space-y-4">
                    <div>
                        <span className="font-bold">Name:</span> {user?.name}
                    </div>
                    <div>
                        <span className="font-bold">Email:</span> {user?.email}
                    </div>
                    <div>
                        <span className="font-bold">Role:</span> <span className={user?.role === 'ADMIN' ? 'text-red-500 font-bold' : 'text-blue-500'}>{user?.role}</span>
                    </div>

                    <EditProfileModal user={user} />
                </div>
            </div>

            {user?.role === 'ADMIN' && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Admin Actions</h2>
                    <div className="flex gap-4">
                        <Link href="/admin/users">
                            <Button>Manage Users</Button>
                        </Link>
                        <Button variant="secondary">View Reports</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
