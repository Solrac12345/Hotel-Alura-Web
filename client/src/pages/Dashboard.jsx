import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';

export default function Dashboard() {
  const { t, locale } = useTranslation();

  const today = new Date().toLocaleDateString(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">{t('dashboard.welcome')}</h2>
        <p className="text-gray-500 mt-1 capitalize">{today}</p>
      </div>

      <p className="text-gray-600 mb-8 max-w-2xl">
        {t('dashboard.description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
        <Link
          to="/reservas/nueva"
          className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100 group"
        >
          <div className="w-12 h-12 bg-hotel-light rounded-lg flex items-center justify-center mb-4 group-hover:bg-hotel-blue transition-colors">
            <svg className="w-6 h-6 text-hotel-blue group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">{t('dashboard.reservationCard')}</h3>
          <p className="text-sm text-gray-500 mt-1">{t('dashboard.reservationCardDesc')}</p>
        </Link>

        <Link
          to="/busqueda"
          className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100 group"
        >
          <div className="w-12 h-12 bg-hotel-light rounded-lg flex items-center justify-center mb-4 group-hover:bg-hotel-blue transition-colors">
            <svg className="w-6 h-6 text-hotel-blue group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">{t('dashboard.searchCard')}</h3>
          <p className="text-sm text-gray-500 mt-1">{t('dashboard.searchCardDesc')}</p>
        </Link>
      </div>
    </div>
  );
}
