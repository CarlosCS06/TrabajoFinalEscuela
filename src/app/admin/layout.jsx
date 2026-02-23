import { auth } from '../../auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
    const session = await auth();

    if (!session || session.user.role !== 'ADMIN') {
        // Double check protection (Middleware handles this but good to have)
        redirect('/dashboard');
    }

    return (
        <div className="admin-layout">
            {children}
        </div>
    );
}
