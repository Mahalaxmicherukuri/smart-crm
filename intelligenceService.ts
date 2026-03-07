const API = "http://localhost:5000/api";

// LOGIN
export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

// REGISTER USER  ✅ (this was missing)
export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// GET LEADS
export const getLeads = async (token: string) => {
  const res = await fetch(`${API}/leads`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch leads");
  }

  return data;
};

// CREATE LEAD
export const createLead = async (token: string, lead: any) => {
  const res = await fetch(`${API}/leads/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(lead),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create lead");
  }

  return data;
};

// GET TASKS
export const getTasks = async (token: string) => {
  const res = await fetch(`${API}/tasks`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch tasks");
  }

  return data;
};

// CREATE TASK
export const createTask = async (token: string, task: any) => {
  const res = await fetch(`${API}/tasks/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create task");
  }

  return data;
};

// COMPLETE TASK
export const completeTask = async (token: string, id: string) => {
  const res = await fetch(`${API}/tasks/${id}/complete`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to complete task");
  }

  return data;
};

// DELETE LEAD
export const deleteLead = async (token: string, id: string) => {
  const res = await fetch(`${API}/leads/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete lead");
  }

  return data;
};