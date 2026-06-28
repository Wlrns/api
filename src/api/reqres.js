const BASE_URL = "https://reqres.in/api";
const API_KEY =
  "pub_990332a26fcdfc0961c96d7b765541f8d3eac1e4b5897e2df0cd6988f60757b8";

async function request(path, options = {}) {
  const response = await fetch(BASE_URL + path, {
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    ...options,
  });
  return response.json();
}

export const reqres = {
  getUsers(page = 1) {
    return request(`/users?page=${page}`);
  },
  getUserById(id) {
    return request(`/users/${id}`);
  },
  login(email, password) {
    return request("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },
  register(email, password) {
    return request("/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },
};
