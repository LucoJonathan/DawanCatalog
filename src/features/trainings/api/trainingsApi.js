import { httpGet } from '../../../core/http/httpClient';

export async function fetchTrainings() {
  const data = await httpGet('/');
  return Array.isArray(data) ? data : data?.items ?? data?.content ?? [];
}

export async function fetchTrainingBySlug(slug) {
  return httpGet(`/show/${encodeURIComponent(slug)}`);
}