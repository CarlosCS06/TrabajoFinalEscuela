'use client';

import { deleteUser } from '../../lib/actions/auth';
import { Button } from '../ui/Button';

import { useRouter } from 'next/navigation';

export function DeleteUserButton({ id }) {
    const router = useRouter();

    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(id);
                router.refresh();
            } catch (error) {
                alert(error.message);
            }
        }
    };

    return (
        <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:text-red-900"
            onClick={handleDelete}
        >
            Delete
        </Button>
    );
}
