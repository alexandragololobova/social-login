import { SignJWT, jwtVerify } from 'jose';
import type { RequestEvent } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

const COOKIE_NAME = 'session';

/** Reads AUTH_SECRET from .env and converts it to bytes.
 * Called every time a token is created or verified.
 * Crashes immediately if the secret is missing or too short —
 * better to crash loudly than silently use a weak key.*/
function getSecret(): Uint8Array {
    const secret = env.AUTH_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('AUTH_SECRET must be at least 32 characters');
    }
    return new TextEncoder().encode(secret);
}

// httpOnly: JS in the browser cannot read this cookie
// sameSite lax: cookie not sent on cross-site requests, prevents CSRF
const COOKIE_OPTIONS = {
    path: '/',
    httpOnly: true,
    sameSite: 'lax' as const
};

/** Called right after successful login or registration.
 * Builds a JWT containing the user's ID as the sub field, signs it
 * with the secret, sets it as a cookie. The cookie lives 7 days.
 * secure: event.url.protocol === 'https:' means in production over HTTPS
 * the cookie is HTTPS-only, but on localhost (HTTP) it still works.*/
export async function createSession(event: RequestEvent, userId: string): Promise<void> {
    const token = await new SignJWT({})
        .setSubject(userId)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(getSecret());

    event.cookies.set(COOKIE_NAME, token, {
        ...COOKIE_OPTIONS,
        maxAge: 60 * 60 * 24 * 7,
        secure: event.url.protocol === 'https:'
    });
}

/** Called on logout. Tells the browser to delete the cookie.
 * Without this the user would stay logged in until the 7-day expiry.*/
export function deleteSession(event: RequestEvent): void {
    event.cookies.delete(COOKIE_NAME, { path: '/' })
}

/** Called on every request by hooks.server.ts.
 * Reads the cookie, verifies the signature and expiry with jwtVerify.
 * If anything is wrong (expired, tampered, missing) it returns null silently
 * and the user is treated as logged out. Never throws to the user.*/
export async function getUserIdFromSession(event: RequestEvent): Promise<string | null> {
    const token = event.cookies.get(COOKIE_NAME);
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, getSecret());
        const sub = payload.sub;
        return typeof sub === 'string' ? sub : null;
    } catch {
        return null;
    }
}
