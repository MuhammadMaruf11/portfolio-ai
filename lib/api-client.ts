/**
 * Utility for making authenticated requests to Admin CMS API routes
 * Handles Bearer token propagation from localStorage and cookies.
 */

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    localStorage.getItem('maruf_admin_token') ||
    sessionStorage.getItem('maruf_admin_token') ||
    'dev-admin-master-token'
  );
}

export function setAdminToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('maruf_admin_token', token);
  sessionStorage.setItem('maruf_admin_token', token);
  document.cookie = `maruf_admin_session=${token}; path=/; max-age=2592000; SameSite=None; Secure`;
}

export function clearAdminToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('maruf_admin_token');
  sessionStorage.removeItem('maruf_admin_token');
  document.cookie = `maruf_admin_session=; path=/; max-age=0; SameSite=None; Secure`;
}

export async function fetchWithAuth(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const token = getAdminToken();
  const headers = new Headers(init?.headers);

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  headers.set('x-admin-request', 'true');

  return fetch(input, {
    ...init,
    headers,
    credentials: 'include',
  });
}
