import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const usersTable = sqliteTable('users', {
	id: text('id')
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),

    email: text('email').notNull().unique(),

    // null for Google-only accounts
    passwordHash: text('password_hash'),

    // Google's permanent identifier for the user (the sub claim), null for local accounts
    googleId: text('google_id').unique(),

    nickname: text('nickname').notNull().unique()
});
