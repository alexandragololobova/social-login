import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { deleteSession } from '$lib/server/auth/session';

// POST only — GET requests cannot trigger logout,
// preventing logout-via-link attacks from third-party sites
export const POST: RequestHandler = async (event) => {
    deleteSession(event);
    redirect(303, '/login');
};