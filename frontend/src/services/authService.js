export async function register({
  fullName,
  email,
  username,
  password,
  confirmPassword,
}) {
  return await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      fullName,
      email,
      username,
      password,
      confirmPassword,
    }),
  });
}

export async function activation({ code }) {
  return await fetch(`${import.meta.env.VITE_API_URL}/auth/activation`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      code,
    }),
  });
}

export async function login({ identifier, password }) {
  return await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      identifier,
      password
    }),
  });
}

export async function getUser(token){
    return await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Authorization": `Bearer ${token}`
    }
  });
}
