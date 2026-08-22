import { store } from './store.js';

const BASE = '/api';

async function request(method, path, body = null, isFormData = false) {
  const headers = {};
  const token = store.getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (!isFormData && body) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : null,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  // Auth
  register: (body)       => request('POST', '/auth/register', body),
  login:    (body)       => request('POST', '/auth/login', body),
  getMe:    ()           => request('GET',  '/auth/me'),

  // Landing
  getLanding: ()         => request('GET', '/landing'),

  // Trips
  getTrips:    (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request('GET', `/trips${qs ? '?' + qs : ''}`);
  },
  getTripById: (id)      => request('GET',  `/trips/${id}`),
  createTrip:  (body)    => request('POST', '/trips', body),
  updateTrip:  (id, body)=> request('PUT',  `/trips/${id}`, body),
  deleteTrip:  (id)      => request('DELETE',`/trips/${id}`),
  addSection:  (id, body)=> request('POST', `/trips/${id}/sections`, body),
  getCalendar: (params)  => {
    const qs = new URLSearchParams(params).toString();
    return request('GET', `/trips/calendar?${qs}`);
  },

  // Users
  getProfile:       ()       => request('GET', '/users/profile'),
  updateProfile:    (body)   => request('PUT', '/users/profile', body),
  updateProfilePhoto:(form)  => request('PUT', '/users/profile/photo', form, true),

  // Community
  getPosts:   (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request('GET', `/community${qs ? '?' + qs : ''}`);
  },
  createPost: (body)     => request('POST', '/community', body),
  likePost:   (id)       => request('PUT',  `/community/${id}/like`),
  addComment: (id, body) => request('POST', `/community/${id}/comment`, body),

  // Admin
  adminGetUsers:       (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request('GET', `/admin/users${qs ? '?' + qs : ''}`);
  },
  adminGetCities:      () => request('GET', '/admin/popular-cities'),
  adminGetActivities:  () => request('GET', '/admin/popular-activities'),
  adminGetAnalytics:   () => request('GET', '/admin/analytics'),

  // Destinations
  getDestinations: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request('GET', `/destinations${qs ? '?' + qs : ''}`);
  },
  getTopRegional: () => request('GET', '/destinations/top-regional'),
  getDestinationById: (id) => request('GET', `/destinations/${id}`),
};
