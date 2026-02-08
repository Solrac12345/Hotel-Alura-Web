import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { useTranslation } from '../i18n';

const PRICE_PER_NIGHT = 70;

const PAYMENT_METHODS = [
  { value: 'Tarjeta de Crédito', labelKey: 'payment.credit' },
  { value: 'Tarjeta de Débito', labelKey: 'payment.debit' },
  { value: 'Dinero en efectivo', labelKey: 'payment.cash' },
];

function calcularValor(entradaStr, salidaStr) {
  if (!entradaStr || !salidaStr) return 0;
  const entrada = new Date(entradaStr + 'T00:00:00');
  const salida = new Date(salidaStr + 'T00:00:00');
  const diff = (salida - entrada) / (1000 * 60 * 60 * 24);
  return diff > 0 ? diff * PRICE_PER_NIGHT : 0;
}

export default function ReservaForm() {
  const [fechaEntrada, setFechaEntrada] = useState('');
  const [fechaSalida, setFechaSalida] = useState('');
  const [formaPago, setFormaPago] = useState('Tarjeta de Crédito');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { token } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];

  const valor = useMemo(() => calcularValor(fechaEntrada, fechaSalida), [fechaEntrada, fechaSalida]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fechaEntrada || !fechaSalida) {
      setError(t('reserva.errorDates'));
      return;
    }
    if (new Date(fechaSalida) <= new Date(fechaEntrada)) {
      setError(t('reserva.errorDateOrder'));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/reservas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fecha_entrada: fechaEntrada,
          fecha_salida: fechaSalida,
          valor: String(valor),
          forma_de_pago: formaPago,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t('reserva.errorCreate'));
        return;
      }

      navigate(`/huespedes/nuevo/${data.id}`);
    } catch {
      setError(t('reserva.errorConnection'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">{t('reserva.title')}</h2>
      <p className="text-gray-500 mb-8">{t('reserva.subtitle')}</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('reserva.checkIn')}</label>
          <input
            type="date"
            min={today}
            value={fechaEntrada}
            onChange={(e) => setFechaEntrada(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('reserva.checkOut')}</label>
          <input
            type="date"
            min={fechaEntrada || today}
            value={fechaSalida}
            onChange={(e) => setFechaSalida(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('reserva.value')}</label>
          <div className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-700 font-semibold">
            ${valor.toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mt-1">${PRICE_PER_NIGHT} {t('reserva.perNight')}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('reserva.paymentMethod')}</label>
          <select
            value={formaPago}
            onChange={(e) => setFormaPago(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
          >
            {PAYMENT_METHODS.map((pm) => (
              <option key={pm.value} value={pm.value}>{t(pm.labelKey)}</option>
            ))}
          </select>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-hotel-blue hover:bg-hotel-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? t('reserva.saving') : t('reserva.next')}
        </button>
      </form>
    </div>
  );
}