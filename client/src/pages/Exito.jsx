import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';

export default function Exito() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white rounded-xl shadow-md p-8 text-center max-w-md w-full">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('exito.title')}</h2>
        <p className="text-gray-500 mb-8">{t('exito.message')}</p>
        <Link
          to="/dashboard"
          className="inline-block bg-hotel-blue hover:bg-hotel-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          {t('exito.ok')}
        </Link>
      </div>
    </div>
  );
}
