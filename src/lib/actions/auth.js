'use server';

import { signIn, signOut } from '../../auth';
import { prisma } from '../prisma';

import bcrypt from 'bcryptjs';
import { AuthError } from 'next-auth';
import { z } from 'zod';
import { redirect } from 'next/navigation';


const RegisterSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

const LoginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(1, 'Password is required'),
});

export async function registerUser(formData) {
    const rawData = Object.fromEntries(formData.entries());
    const validatedFields = RegisterSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return { error: 'Invalid fields' };
    }

    const { name, email, password } = validatedFields.data;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        return { error: 'Email already in use' };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user (default role USER)
    await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: 'USER',
        },
    });

    redirect('/auth/login?success=Account created');
}

export async function loginUser(prevState, formData) {
    const rawData = Object.fromEntries(formData.entries());
    const validatedFields = LoginSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return 'Invalid inputs';
    }

    const { email, password } = validatedFields.data;

    try {
        await signIn('credentials', {
            email,
            password,
            redirectTo: '/dashboard',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

export async function socialLogin(provider) {
    await signIn(provider, { redirectTo: '/dashboard' });
}

export async function logoutUser() {
    await signOut({ redirectTo: '/' });
}

export async function updateUser(prevState, formData) {
    const session = await auth();
    if (!session) return { error: 'Not authenticated' };

    const rawData = Object.fromEntries(formData.entries());
    const id = rawData.id;
    const name = rawData.name;
    const image = rawData.image;

    // Authorization: User can update self, Admin can update anyone
    const isSelf = session.user.id === id;
    const isAdmin = session.user.role === 'ADMIN';

    if (!isSelf && !isAdmin) {
        return { error: 'Not authorized' };
    }

    try {
        await prisma.user.update({
            where: { id },
            data: { name, image },
        });

        const { revalidatePath } = await import('next/cache');
        revalidatePath('/dashboard');
        revalidatePath('/admin/users');
        return { success: 'Profile updated!' };
    } catch (error) {
        return { error: 'Failed to update user' };
    }
}

export async function deleteUser(id) {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
        throw new Error('Unauthorized');
    }

    try {
        await prisma.user.delete({ where: { id } });
        const { revalidatePath } = await import('next/cache');
        revalidatePath('/admin/users');
    } catch (error) {
        throw new Error('Failed to delete user');
    }
}
