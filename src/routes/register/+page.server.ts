import { fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { usersTable } from '$lib/server/db/schema';
import { createSession } from '$lib/server/auth/session';

export const load: PageServerLoad = async ({ locals }) => {
    if (locals.user) redirect(303, '/profile');
    return {};
};

function validatePassword(password: string): string | null {
    if (password.length < 8)
        return 'Password must be at least 8 characters.';
    if (!/[A-Z]/.test(password))
        return 'Password must contain an uppercase letter.';
    if (!/[a-z]/.test(password))
        return 'Password must contain a lowercase letter.';
    if (!/[0-9]/.test(password))
        return 'Password must contain a number.';
    if (!/[^A-Za-z0-9]/.test(password))
        return 'Password must contain a special character.';
    return null;
}

const registerSchema = z.object({
    email: z.string().trim().email('Please enter a valid email address.'),
    nickname: z.string().trim()
        .min(2, 'Nickname must be at least 2 characters.')
        .max(48, 'Nickname can be at most 48 characters.'),
    password: z.string().min(1, 'Password is required.')
});

export const actions: Actions = {
    default: async (event) => {
        const formData = await event.request.formData();

        const parsed = registerSchema.safeParse({
            email: formData.get('email'),
            nickname: formData.get('nickname'),
            password: formData.get('password')
        });

        if (!parsed.success) {
            return fail(400, {
                error: parsed.error.issues[0]?.message ?? 'Invalid input.',
                email: formData.get('email')?.toString() ?? '',
                nickname: formData.get('nickname')?.toString() ?? ''
            });
        }

        const { email, nickname, password } = parsed.data;

        const strengthError = validatePassword(password);
        if (strengthError) {
            return fail(400, {
                error: strengthError,
                email,
                nickname
            });
        }

        // Check email taken
        const existingEmail = await db
            .select({ id: usersTable.id })
            .from(usersTable)
            .where(eq(usersTable.email, email))
            .limit(1);

        // Generic message — prevents user enumeration (OWASP)
        if (existingEmail.length > 0) {
            return fail(400, {
                error: 'Registration failed. Please try different details.',
                email,
                nickname
            });
        }

        // Check nickname taken
        const existingNick = await db
            .select({ id: usersTable.id })
            .from(usersTable)
            .where(eq(usersTable.nickname, nickname))
            .limit(1);

        if (existingNick.length > 0) {
            return fail(400, {
                error: 'This nickname is already taken.',
                email,
                nickname
            });
        }

        // Hash password with Argon2id
        const passwordHash = await argon2.hash(password, {
            type: argon2.argon2id
        });

        const [created] = await db
            .insert(usersTable)
            .values({ email, nickname, passwordHash })
            .returning({ id: usersTable.id });

        if (!created) {
            return fail(500, { error: 'Registration failed. Please try again.' });
        }

        await createSession(event, created.id);
        redirect(303, '/profile');
    }
};