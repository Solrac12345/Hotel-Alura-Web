import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { useTranslation } from '../i18n';

const LANGS = ['es', 'en', 'fr'];

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const { t, lang, setLang } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'
    }`;

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-hotel-blue text-white flex flex-col">
      <div className="p-6 border-b border-white/20">
        <h1 className="text-2xl font-bold">Hotel Alura</h1>
        <p className="text-sm text-white/70 mt-1">{t('nav.system')}</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4" />
          </svg>
          {t('nav.home')}
        </NavLink>
        <NavLink to="/reservas/nueva" className={linkClass}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {t('nav.newReservation')}
        </NavLink>
        <NavLink to="/busqueda" className={linkClass}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {t('nav.search')}
        </NavLink>
      </nav>

      <div className="p-4 border-t border-white/20 space-y-3">
        <div>
          <p className="text-xs text-white/50 mb-2">{t('nav.language')}</p>
          <div className="flex gap-1">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex-1 px-2 py-1 text-xs font-semibold rounded transition-colors ${
                  lang === l ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-white/70">{t('nav.user')}: {usuario}</p>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          {t('nav.logout')}
        </button>
      </div>
    </aside>
  );
}
