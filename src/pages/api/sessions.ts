import type { APIRoute } from 'astro';
import { ACCESS_COOKIE, backendFetch, refreshSessionIfNeeded } from '../../lib/bff';

async function proxySessions(
  cookies: Parameters<APIRoute>[0]['cookies'],
  locale: Parameters<APIRoute>[0]['locals']['locale'],
  method: string,
  id?: string,
): Promise<Response> {
  let token = cookies.get(ACCESS_COOKIE)?.value ?? (await refreshSessionIfNeeded(cookies, locale));
  if (!token) {
    return new Response(JSON.stringify({ detail: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const path = id ? `/api/v1/sessions/${encodeURIComponent(id)}` : '/api/v1/sessions';
  let res = await backendFetch(path, { method, accessToken: token, locale });

  if (res.status === 401) {
    token = await refreshSessionIfNeeded(cookies, locale);
    if (!token) {
      return new Response(JSON.stringify({ detail: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    res = await backendFetch(path, { method, accessToken: token, locale });
  }

  if (res.status === 204) {
    return new Response(null, { status: 204 });
  }

  return new Response(await res.text(), {
    status: res.status,
    headers: { 'Content-Type': res.headers.get('Content-Type') ?? 'application/json' },
  });
}

export const GET: APIRoute = async ({ cookies, locals }) => {
  return proxySessions(cookies, locals.locale, 'GET');
};

export const DELETE: APIRoute = async ({ request, cookies, locals }) => {
  const url = new URL(request.url);
  const id = url.searchParams.get('id') ?? undefined;
  return proxySessions(cookies, locals.locale, 'DELETE', id);
};
