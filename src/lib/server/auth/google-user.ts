import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { usersTable } from '$lib/server/db/schema';

function sanitizeNickname(raw: string): string {
    const cleaned = raw
        .trim()
        .slice(0, 48)
        .replace(/\s+/g, '_')
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .replace(/_+/g, '_');

    return cleaned.length >= 2 ? cleaned : `user_${crypto.randomUUID().slice(0, 8)}`;
}

async function pickUniqueNickname(preferred: string): Promise<string> {
    let candidate = sanitizeNickname(preferred);

    for (let attempt = 0; attempt < 12; attempt++) {
        const clash = await db
            .select({ id: usersTable.id })
            .from(usersTable)
            .where(eq(usersTable.nickname, candidate))
            .limit(1);

        if (clash.length === 0) return candidate;

        candidate = `${sanitizeNickname(preferred).slice(0, 40)}_${crypto.randomUUID().slice(0, 8)}`;
    }

    return `user_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
}

export async function findOrCreateGoogleUser(params: {
    googleId: string;
    email: string;
    displayName: string;
}): Promise<string> {
    const { googleId, email, displayName } = params;

    // Case 1: returning Google user
    const byGoogleId = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(eq(usersTable.googleId, googleId))
        .limit(1);

    if (byGoogleId[0]) return byGoogleId[0].id;

    // Case 2: email exists, link Google to existing local account
    const byEmail = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(eq(usersTable.email, email))
        .limit(1);

    if (byEmail[0]) {
        await db
            .update(usersTable)
            .set({ googleId })
            .where(eq(usersTable.id, byEmail[0].id));
        return byEmail[0].id;
    }

    // Case 3: new user
    const nickname = await pickUniqueNickname(
        displayName || email.split('@')[0]
    );

    const [created] = await db
        .insert(usersTable)
        .values({
            email,
            googleId,
            nickname,
            passwordHash: null
        })
        .returning({ id: usersTable.id });

    if (!created?.id) throw new Error('Failed to create Google user');

    return created.id;
}