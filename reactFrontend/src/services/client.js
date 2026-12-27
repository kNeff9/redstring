// "/api" is passed on to the backend by Caddy (Caddyfile) or by the dev server (vite.config.js)
const API_URL = import.meta.env.VITE_API_URL ?? "/api"

export async function fetchAPI(endpoint, options = {}){

    const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
    })

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.detail || `Request failed: ${response.status}`);
    }

    // handle 204 No Content
    if (response.status === 204) return null;

    
    return response.json();
}
