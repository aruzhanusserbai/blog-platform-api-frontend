const API = "http://localhost:8080";

export async function register(data) {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const text = await res.text();
  console.log("REGISTER RESPONSE:", text);

  return JSON.parse(text);
}

export async function login(data) {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const text = await res.text();
  console.log("LOGIN RESPONSE:", text);

  return JSON.parse(text);
}

export async function getPosts() {
  const res = await fetch(`${API}/posts`);
  return res.json();
}

export async function createPost(data, token) {
  const res = await fetch(`${API}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getPost(id) {
  const res = await fetch(`http://localhost:8080/posts/${id}`);

  if (!res.ok) {
    throw new Error("Post not found");
  }

  return res.json();
}

export async function getNotifications(token) {
  const res = await fetch("http://localhost:8081/notifications", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}

export async function deleteNotification(id, token) {
  const res = await fetch(`http://localhost:8081/notifications/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}

export async function getUnreadNotifications(token) {
  const res = await fetch("http://localhost:8081/notifications/unread", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}