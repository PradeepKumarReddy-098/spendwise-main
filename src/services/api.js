import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

export async function getExpenses() {
  const response = await api.get("/expenses");
  return response.data;
}

export async function getCategories() {
  const response = await api.get("/categories");
  return response.data;
}

export async function createExpense(expense) {
  const response = await api.post("/expenses", expense);
  return response.data;
}

export async function updateExpense(id, expense) {
  const response = await api.put(`/expenses/${id}`, expense);
  return response.data;
}

export async function deleteExpense(id) {
  const response = await api.delete(`expenses/${id}`);
}

export async function findUserByEmail(email) {
  const response = await api.get("/users", { params: { email } });
  return response.data[0] || null;
}

export async function updateUser(id, changes) {
  const response = await api.patch(`/users/${id}`, changes);
  return response.data;
}
