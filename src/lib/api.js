const RAW_BASE = import.meta.env.VITE_API_BASE_URL || '';
export const API_BASE = RAW_BASE.replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status, payload = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}

async function parseBody(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function normalizeBundles(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.bundles)) return payload.bundles;
  if (payload && Array.isArray(payload.items)) return payload.items;
  if (payload && Array.isArray(payload.data)) return payload.data;
  return [];
}

function assertBaseUrl() {
  if (!API_BASE) {
    throw new ApiError(
      'Missing VITE_API_BASE_URL configuration. Check your .env.local file.',
      0
    );
  }
}

export async function fetchBundles(signal) {
  assertBaseUrl();
  const response = await fetch(`${API_BASE}/bundles`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  const payload = await parseBody(response);

  if (!response.ok) {
    throw new ApiError(
      payload?.message || payload?.error || `Failed to load bundles (${response.status}).`,
      response.status,
      payload
    );
  }

  return normalizeBundles(payload);
}

export async function createBundle({ itemType, quantity, pickupZone }) {
  assertBaseUrl();
  const response = await fetch(`${API_BASE}/bundles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      itemType: itemType.trim(),
      quantity: Number(quantity),
      pickupZone: pickupZone.trim(),
    }),
  });

  const payload = await parseBody(response);

  if (!response.ok) {
    throw new ApiError(
      payload?.message || payload?.error || `Failed to create bundle (${response.status}).`,
      response.status,
      payload
    );
  }

  return { status: response.status, data: payload };
}

export async function claimBundle(bundleId) {
  assertBaseUrl();
  const response = await fetch(
    `${API_BASE}/bundles/${encodeURIComponent(bundleId)}/claim`,
    {
      method: 'PATCH',
      headers: { Accept: 'application/json' },
    }
  );

  const payload = await parseBody(response);

  if (!response.ok) {
    throw new ApiError(
      payload?.message || payload?.error || `Could not claim bundle (${response.status}).`,
      response.status,
      payload
    );
  }

  return { status: response.status, data: payload };
}
