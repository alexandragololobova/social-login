import { error, redirect, isRedirect } from '@sveltejs/kit';
import { OAuth2RequestError } from 'arctic';
import type { RequestHandler } from './$types';
import { getGoogleOAuth } from '$lib/server/auth/google';
import { findOrCreateGoogleUser } from '$lib/server/auth/google-user';
import { createSession } from '$lib/server/auth/session';

const STATE_COOKIE = 'google_oauth_state';
const PKCE_COOKIE  = 'google_oauth_pkce';

type GoogleUserInfo = {
    sub:   string;
    email: string;
    name?: string;
};

export const GET: RequestHandler = async (event) => {
    const google = getGoogleOAuth(event.url.origin);
    if (!google) error(503, 'Google OAuth not configured.');

    const code = event.url.searchParams.get('code');
    const returnedState = event.url.searchParams.get('state');
    const storedState = event.cookies.get(STATE_COOKIE);
    const codeVerifier = event.cookies.get(PKCE_COOKIE);

    // Delete immediately — single-use, prevents replay attacks
    event.cookies.delete(STATE_COOKIE, { path: '/' });
    event.cookies.delete(PKCE_COOKIE,  { path: '/' });

    if (
        !code || !returnedState || !storedState || returnedState !== storedState || !codeVerifier) {
        error(400, 'Invalid OAuth callback. Please try logging in again.');
    }

    try {
        const tokens = await google.validateAuthorizationCode(code, codeVerifier);

        const response = await fetch(
            'https://openidconnect.googleapis.com/v1/userinfo',
            { headers: { Authorization: `Bearer ${tokens.accessToken()}` } }
        );

        if (!response.ok) {
            error(502, 'Could not retrieve Google profile.');
        }

        const profile = await response.json() as GoogleUserInfo;

        if (!profile.sub || !profile.email) {
            error(502, 'Google profile missing required fields.');
        }

        const userId = await findOrCreateGoogleUser({
            googleId: profile.sub,
            email: profile.email,
            displayName: profile.name ?? profile.email.split('@')[0]
        });

        await createSession(event, userId);
        redirect(303, '/profile');

    } catch (e) {
        if (isRedirect(e)) throw e;
        if (e instanceof OAuth2RequestError) {
            error(400, 'Google rejected the authorization. Please try again.');
        }
        throw e;
    }
};