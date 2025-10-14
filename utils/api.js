

export async function loginUser(username, password) {
  const res = await fetch("http://localhost:8000/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error("Login failed");

  const data = await res.json();
  localStorage.setItem("authToken", data.token);
  return data;
}

export async function fetchUserData() {
  const token = localStorage.getItem("authToken");

  const res = await fetch("http://localhost:8000/api/user", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch user data");

  return res.json();
}
