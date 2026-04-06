const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${apiUrl}${path}`, {
      ...options,
      signal: controller.signal,
    });

    let body = null;

    try {
      body = await response.json();
    } catch (_error) {
      body = null;
    }

    if (!response.ok) {
      throw new Error(
        body?.message ||
          `Request failed with status ${response.status}. Check that the backend is running and VITE_API_URL is correct.`,
      );
    }

    return body;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The auth API timed out. Check that the backend server is running on the expected URL.");
    }

    if (error instanceof TypeError) {
      throw new Error("Could not reach the auth API. Check that the backend server is running and VITE_API_URL is correct.");
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function syncProfile(accessToken, payload = {}) {
  return request("/auth/sync-profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function fetchMe(accessToken) {
  return request("/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
