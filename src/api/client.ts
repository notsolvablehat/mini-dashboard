// Mutable base URL — set from the web component's `api-base` attribute
// before React mounts, so all fetch calls use the correct host.
let baseURL = 'https://jsonplaceholder.typicode.com';

export const setBaseURL = (url: string): void => {
  baseURL = url.replace(/\/$/, ''); // strip trailing slash
};

export const getBaseURL = (): string => baseURL;

/**
 * Thin fetch wrapper. Prepends baseURL, asserts ok status,
 * and parses the JSON response.
 */
export const apiFetch = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${baseURL}${path}`);
  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }
  return response.json() as Promise<T>;
};
