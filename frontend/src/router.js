import { store } from './store.js';
import { renderLogin }        from './pages/Login.js';
import { renderRegister }     from './pages/Register.js';
import { renderHome }         from './pages/Home.js';
import { renderCreateTrip }   from './pages/CreateTrip.js';
import { renderItinerary }    from './pages/Itinerary.js';
import { renderTripList }     from './pages/TripList.js';
import { renderProfile }      from './pages/Profile.js';
import { renderSearch }       from './pages/Search.js';
import { renderItineraryView} from './pages/ItineraryView.js';
import { renderCommunity }    from './pages/Community.js';
import { renderCalendar }     from './pages/Calendar.js';
import { renderAdmin }        from './pages/Admin.js';

const routes = {
  '#/login':     { render: renderLogin,         auth: false },
  '#/register':  { render: renderRegister,      auth: false },
  '#/home':      { render: renderHome,          auth: true  },
  '#/trips':     { render: renderTripList,      auth: true  },
  '#/trips/new': { render: renderCreateTrip,    auth: true  },
  '#/itinerary': { render: renderItinerary,     auth: true  },
  '#/itinerary-view': { render: renderItineraryView, auth: true },
  '#/profile':   { render: renderProfile,       auth: true  },
  '#/search':    { render: renderSearch,        auth: true  },
  '#/community': { render: renderCommunity,     auth: true  },
  '#/calendar':  { render: renderCalendar,      auth: true  },
  '#/admin':     { render: renderAdmin,         auth: true  },
};

export function navigate(hash) {
  window.location.hash = hash;
}

async function handleRoute() {
  const app = document.getElementById('app');
  const fullHash = window.location.hash || '#/login';
  const basePath = fullHash.split('?')[0] || '#/login';
  const route = routes[basePath] || routes['#/login'];

  // Auth guard
  if (route.auth && !store.isAuth()) {
    navigate('#/login');
    return;
  }
  if (!route.auth && store.isAuth() && (basePath === '#/login' || basePath === '#/register')) {
    navigate('#/home');
    return;
  }

  // Clear and render
  app.innerHTML = '';
  const toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  document.body.appendChild(toastContainer);

  await route.render(app);

  // Re-init lucide icons
  if (window.lucide) lucide.createIcons();
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
