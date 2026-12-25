import { cookies } from 'next/headers';
import { env } from '@/env';

const TIMEOUT_MS = 55_000;

/**
 * Passes admin requests to the API. The login cookie belongs to this site and the API lives on another
 * domain, so the browser never sends the cookie there: it is read here and passed on as a header.
 */
async function forward(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
    const token = (await cookies()).get('token')?.value;
    if (!token) return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const path = (await params).path;
    if (path.some((part) => part === '.' || part === '..')) {
        return Response.json({ success: false, error: 'Not found' }, { status: 404 });
    }

    try {
        const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/${path.map(encodeURIComponent).join('/')}`, {
            method: request.method,
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: request.method === 'GET' ? undefined : (await request.text()) || undefined,
            cache: 'no-store',
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        return new Response(await response.text(), {
            status: response.status,
            headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        });
    } catch (error) {
        console.error('Admin request failed:', error);
        return Response.json({ success: false, error: 'The API did not answer' }, { status: 502 });
    }
}

export const maxDuration = 60;
export { forward as GET, forward as POST, forward as PATCH, forward as DELETE };
