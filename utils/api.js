

export async function loginUser(username, password) {
  const res = await fetch("/api/login", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  console.log('LOG', res);

  if (!res.ok) throw new Error("Login failed");

  const data = await res.json();
  localStorage.setItem("authToken", data.token);
  return data;
}

export async function fetchUserData() {
  const token = localStorage.getItem("authToken");

  const res = await fetch("/api/user", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch user data");

  return res.json();
}
