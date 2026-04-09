export const BASE_URL = 'http://localhost:5084/api'

const buildRequestError = async (response) => {
  try {
    const data = await response.json()
    return new Error(data.message || `Request failed with status ${response.status}`)
  } catch {
    return new Error(`Request failed with status ${response.status}`)
  }
}

export const apiRequest = async (endpoint, options = {}) => {
  const savedUser = localStorage.getItem('eduUser')
  const user = savedUser ? JSON.parse(savedUser) : null

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (user?.token) {
    headers.Authorization = `Bearer ${user.token}`
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (response.status === 401) {
    localStorage.removeItem('eduUser')
    window.location.assign('/login')
  }

  return response
}

export const apiJson = async (endpoint, options = {}) => {
  const response = await apiRequest(endpoint, options)

  if (!response.ok) {
    throw await buildRequestError(response)
  }

  if (response.status === 204) {
    return null
  }

  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export const studentsApi = {
  list: () => apiJson('/students'),
  create: (payload) =>
    apiJson('/students', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id, payload) =>
    apiJson(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    apiJson(`/students/${id}`, {
      method: 'DELETE',
    }),
}

export const teachersApi = {
  list: () => apiJson('/teachers'),
  create: (payload) =>
    apiJson('/teachers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id, payload) =>
    apiJson(`/teachers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    apiJson(`/teachers/${id}`, {
      method: 'DELETE',
    }),
}

export const classesApi = {
  list: () => apiJson('/classes'),
  create: (payload) =>
    apiJson('/classes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id, payload) =>
    apiJson(`/classes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    apiJson(`/classes/${id}`, {
      method: 'DELETE',
    }),
}

export default apiRequest
