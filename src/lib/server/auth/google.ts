import { Google } from 'arctic';
import { env } from '$env/dynamic/private';

export function getGoogleOAuth(requestOrigin: string): Google | null {
    const clientId = env.GOOGLE_CLIENT_ID?.trim();
    const clientSecret = env.GOOGLE_CLIENT_SECRET?.trim();

    if (!clientId || !clientSecret) return null;

    const redirectURI = `${requestOrigin.replace(/\/$/, '')}/auth/google/callback`;
    return new Google(clientId, clientSecret, redirectURI);
}