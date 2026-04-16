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

const loginSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(1)
});

export const actions: Actions = {
    default: async (event) => {
        const formData = await event.request.formData();

        const parsed = loginSchema.safeParse({
            email: formData.get('email'),
            password: formData.get('password')
        });

        if (!parsed.success) {
            return fail(400, { error: 'Invalid email or password.' });
        }

        const { email, password } = parsed.data;

        const rows = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.email, email))
            .limit(1);

        const user = rows[0] ?? null;

        // Timing attack prevention: always run Argon2 regardless of whether
        // the user exists, so response time cannot reveal email existence.
        if (!user || !user.passwordHash) {
            await argon2.hash(password, { type: argon2.argon2id });
            return fail(400, { error: 'Invalid email or password.' });
        }

        const passwordOk = await argon2.verify(user.passwordHash, password);
        if (!passwordOk) {
            return fail(400, { error: 'Invalid email or password.' });
        }

        await createSession(event, user.id);
        redirect(303, '/profile');
    }
};