import type { Handle } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { usersTable } from '$lib/server/db/schema';
import { getUserIdFromSession } from '$lib/server/auth/session';

/** Runs before every single request. Sets locals. user to null first — safe default.
 * Then reads the session cookie and verifies it. If valid, fetches the user from
 * the database and puts them in locals.user. Every route handler can then read
 * event.locals.user to know who is making the request — without ever trusting
 * anything the client sent.
 *
 * return resolve(event) — passes the request on to the actual route
 * handler after this hook finishes.*/
export const handle: Handle = async ({ event, resolve }) => {
    event.locals.user = null;

    const userId = await getUserIdFromSession(event);

    if (userId) {
        const rows = await db
            .select({
                id: usersTable.id,
                email: usersTable.email,
                nickname: usersTable.nickname
            })
            .from(usersTable)
            .where(eq(usersTable.id, userId))
            .limit(1);

        if (rows[0]) {
            event.locals.user = rows[0];
        }
    }

    return resolve(event);
}