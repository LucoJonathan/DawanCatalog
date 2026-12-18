import { env } from '../config/env';

export async function httpGet(path = '') {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), env.httpTimeoutMs);

  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const url = `${env.apiBaseUrl}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Erreur API (${response.status})`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}