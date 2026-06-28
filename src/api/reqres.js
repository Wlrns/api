const BASE_URL = 'https://reqres.in/api'

async function request(path, options = {}) {
  const response = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  return response.json()
}

export const reqres = {
  getUsers(page = 1) {
    return request(`/users?page=${page}`)
  },
  getUserById(id) {
    return request(`/users/${id}`)
  },
  login(email, password) {
    return request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },
  register(email, password) {
    return request('/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },
}
