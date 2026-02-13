// src/api/authApi.js

const BASE_URL = import.meta.env.VITE_BACKEND_URL; // /security/api
console.log("Backend URL:", BASE_URL);

export async function login({ username, password }) {
  const response = await fetch(`${BASE_URL}/auth/login`, {  
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    let errorMessage = "Login failed";

    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch (_) {
      // response was not JSON (e.g., HTML error page)
    }

    throw new Error(errorMessage);
  }

  return await response.json();
}
