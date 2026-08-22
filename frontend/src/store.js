// ── Auth Store ────────────────────────────────
const STORAGE_KEY = 'gt_auth';

let _state = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { token: null, user: null };
  } catch { return { token: null, user: null }; }
})();

export const store = {
  getToken: ()  => _state.token,
  getUser:  ()  => _state.user,
  isAuth:   ()  => !!_state.token,

  setAuth(token, user) {
    _state = { token, user };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  },

  updateUser(user) {
    _state.user = { ..._state.user, ...user };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  },

  clearAuth() {
    _state = { token: null, user: null };
    localStorage.removeItem(STORAGE_KEY);
  },
};
