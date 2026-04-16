import { fail, redirect } from '@sveltejs/kit';
import { eq, and, ne } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { usersTable } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.user) {
        redirect(303, '/login');
    }

    return { user: locals.user };
};

const nicknameSchema = z.object({
    nickname: z.string().trim()
        .min(2, 'Nickname must be at least 2 characters.')
        .max(48, 'Nickname can be at most 48 characters.')
});

export const actions: Actions = {
    default: async (event) => {
        // Identity from session only — never trust client-supplied user ID
        const me = event.locals.user;
        if (!me) {
            redirect(303, '/login');
        }

        const formData = await event.request.formData();
        const parsed = nicknameSchema.safeParse({
            nickname: formData.get('nickname')
        });

        if (!parsed.success) {
            return fail(400, {
                error: parsed.error.issues[0]?.message ?? 'Invalid nickname.',
                user: me
            });
        }

        const { nickname } = parsed.data;

        // ne = not equal — allows saving your own existing nickname without error
        const clash = await db
            .select({ id: usersTable.id })
            .from(usersTable)
            .where(
                and(
                    eq(usersTable.nickname, nickname),
                    ne(usersTable.id, me.id)
                )
            )
            .limit(1);

        if (clash.length > 0) {
            return fail(400, {
                error: 'This nickname is already taken.',
                user: me
            });
        }

        // WHERE id = me.id prevents updating any other user's row (IDOR prevention)
        await db
            .update(usersTable)
            .set({ nickname })
            .where(eq(usersTable.id, me.id));

        // Redirect back to profile to show updated nickname
        redirect(303, '/profile');
    }
};