import { error, redirect } from '@sveltejs/kit';
import { generateCodeVerifier, generateState } from 'arctic';
import type { RequestHandler } from './$types';
import { getGoogleOAuth } from '$lib/server/auth/google';

const STATE_COOKIE = 'google_oauth_state';
const PKCE_COOKIE  = 'google_oauth_pkce';

export const GET: RequestHandler = async (event) => {
    const google = getGoogleOAuth(event.url.origin);
    if (!google) {
        error(503, 'Google OAuth is not configured on this server.');
    }

    // state: random value stored in cookie, must match what Google sends back
    // prevents CSRF on the OAuth flow
    const state = generateState();

    // codeVerifier: PKCE — if the authorization code is intercepted,
    // it cannot be used without this verifier which only the server holds
    const codeVerifier = generateCodeVerifier();

    const url = google.createAuthorizationURL(
        state,
        codeVerifier,
        ['openid', 'profile', 'email']
    );

    const isHttps = event.url.protocol === 'https:';
    const cookieOpts = {
        path:     '/',
        httpOnly: true,
        sameSite: 'lax' as const,
        maxAge:   600,
        secure:   isHttps
    };

    event.cookies.set(STATE_COOKIE, state, cookieOpts);
    event.cookies.set(PKCE_COOKIE, codeVerifier, cookieOpts);

    redirect(302, url.toString());
};