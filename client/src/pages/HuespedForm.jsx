import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../App';
import { useTranslation } from '../i18n';

const NACIONALIDADES = [
  'Afganistan', 'Alemania', 'Argentina', 'Belgica', 'Brasil', 'Colombia', 'Chile', 'China',
  'Canada', 'Dinamarca', 'Egipto', 'Estados Unidos', 'El Salvador', 'España', 'Eslovenia',
  'Filipinas', 'Finlandia', 'Francia', 'Grecia', 'Guyana', 'Guatemala', 'Honduras', 'Hungria',
  'Holanda', 'India', 'Irak', 'Irlanda', 'Italia', 'Jamaica', 'Japón', 'Jordania', 'Kenia',
  'Kuwait', 'Libia', 'Lituania', 'Luxemburgo', 'Marruecos', 'Mexico', 'Mongolia', 'Nicaragua',
  'Nigeria', 'Noruega', 'Nueva Zelanda', 'Omán', 'Panamá', 'Paraguay', 'Perú', 'Portugal',
  'Polonia', 'Qatar', 'Reino Unido', 'República Dominicana', 'Rumanía', 'Rusia', 'Senegal',
  'Serbia', 'Tailandia', 'Turquía', 'Túnez', 'Ucrania', 'Uganda', 'Uruguay', 'Venezuela',
  'Vietnam', 'Yemen', 'Zambia',
];

export default function HuespedForm() {
  const { reservaId } = useParams();
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [nacionalidad, setNacionalidad] = useState(NACIONALIDADES[0]);
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/huespedes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nombre,
          apellido,
          fecha_nacimiento: fechaNacimiento,
          nacionalidad,
          telefono,
          id_reserva: Number(reservaId),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t('huesped.errorCreate'));
        return;
      }

      navigate('/exito');
    } catch {
      setError(t('huesped.errorConnection'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">{t('huesped.title')}</h2>
      <p className="text-gray-500 mb-8">{t('huesped.subtitle')}</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.name')}</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.lastName')}</label>
          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.birthDate')}</label>
          <input
            type="date"
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.nationality')}</label>
          <select
            value={nacionalidad}
            onChange={(e) => setNacionalidad(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
          >
            {NACIONALIDADES.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.phone')}</label>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('huesped.reservationNumber')}</label>
          <div className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-700 font-semibold">
            {reservaId}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-hotel-blue hover:bg-hotel-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? t('huesped.saving') : t('huesped.save')}
        </button>
      </form>
    </div>
  );
}
