import { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { useTranslation } from '../i18n';

const PRICE_PER_NIGHT = 70;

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

const PAYMENT_METHODS = [
  { value: 'Tarjeta de Crédito', labelKey: 'payment.credit' },
  { value: 'Tarjeta de Débito', labelKey: 'payment.debit' },
  { value: 'Dinero en efectivo', labelKey: 'payment.cash' },
];

function formatDate(val) {
  if (!val) return '';
  const d = new Date(val);
  return d.toISOString().split('T')[0];
}

export default function Busqueda() {
  const { token } = useAuth();
  const { t } = useTranslation();
  const [tab, setTab] = useState('reservas');
  const [searchId, setSearchId] = useState('');
  const [reservas, setReservas] = useState([]);
  const [huespedes, setHuespedes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [error, setError] = useState('');

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  const fetchReservas = async () => {
    try {
      const res = await fetch('/api/reservas', { headers });
      if (res.ok) setReservas(await res.json());
    } catch { /* ignore */ }
  };

  const fetchHuespedes = async () => {
    try {
      const res = await fetch('/api/huespedes', { headers });
      if (res.ok) setHuespedes(await res.json());
    } catch { /* ignore */ }
  };

  useEffect(() => {
    fetchReservas();
    fetchHuespedes();
  }, []);

  const handleSearch = async () => {
    setError('');
    if (!searchId.trim()) {
      fetchReservas();
      fetchHuespedes();
      return;
    }
    try {
      if (tab === 'reservas') {
        const res = await fetch(`/api/reservas/${searchId}`, { headers });
        if (res.ok) {
          setReservas([await res.json()]);
        } else {
          setReservas([]);
          setError(t('busqueda.errorNotFoundReserva'));
        }
      } else {
        const res = await fetch(`/api/huespedes/${searchId}`, { headers });
        if (res.ok) {
          setHuespedes([await res.json()]);
        } else {
          setHuespedes([]);
          setError(t('busqueda.errorNotFoundHuesped'));
        }
      }
    } catch {
      setError(t('busqueda.errorConnection'));
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditData({ ...item });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleEditChange = (field, value) => {
    const updated = { ...editData, [field]: value };
    if (tab === 'reservas' && (field === 'fecha_entrada' || field === 'fecha_salida')) {
      const entrada = new Date(field === 'fecha_entrada' ? value : updated.fecha_entrada);
      const salida = new Date(field === 'fecha_salida' ? value : updated.fecha_salida);
      const diff = (salida - entrada) / (1000 * 60 * 60 * 24);
      updated.valor = diff > 0 ? String(diff * PRICE_PER_NIGHT) : '0';
    }
    setEditData(updated);
  };

  const saveEdit = async () => {
    setError('');
    try {
      const endpoint = tab === 'reservas' ? '/api/reservas' : '/api/huespedes';
      const body = { ...editData };
      delete body.id;
      const res = await fetch(`${endpoint}/${editingId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setError(t('busqueda.errorUpdate'));
        return;
      }
      setEditingId(null);
      setEditData({});
      if (tab === 'reservas') fetchReservas(); else fetchHuespedes();
    } catch {
      setError(t('busqueda.errorConnection'));
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      const endpoint = tab === 'reservas' ? '/api/reservas' : '/api/huespedes';
      const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        setError(t('busqueda.errorDelete'));
        return;
      }
      setDeleteConfirm(null);
      if (tab === 'reservas') fetchReservas(); else fetchHuespedes();
    } catch {
      setError(t('busqueda.errorConnection'));
    }
  };

  const translatePayment = (dbValue) => {
    const found = PAYMENT_METHODS.find((pm) => pm.value === dbValue);
    return found ? t(found.labelKey) : dbValue;
  };

  const tabClass = (tabName) =>
    `px-6 py-3 font-semibold transition-colors ${
      tab === tabName
        ? 'text-hotel-blue border-b-2 border-hotel-blue'
        : 'text-gray-500 hover:text-gray-700'
    }`;

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">{t('busqueda.title')}</h2>
      <p className="text-gray-500 mb-6">{t('busqueda.subtitle')}</p>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex border-b">
          <button className={tabClass('reservas')} onClick={() => { setTab('reservas'); setEditingId(null); setSearchId(''); setError(''); }}>
            {t('busqueda.tabs.reservations')}
          </button>
          <button className={tabClass('huespedes')} onClick={() => { setTab('huespedes'); setEditingId(null); setSearchId(''); setError(''); }}>
            {t('busqueda.tabs.guests')}
          </button>
        </div>

        <div className="p-4 border-b flex gap-3">
          <input
            type="text"
            placeholder={t('busqueda.searchPlaceholder')}
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-blue focus:border-transparent outline-none"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-hotel-blue hover:bg-hotel-dark text-white font-semibold rounded-lg transition-colors"
          >
            {t('busqueda.searchButton')}
          </button>
        </div>

        {error && (
          <div className="mx-4 mt-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
        )}

        <div className="overflow-x-auto">
          {tab === 'reservas' ? (
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.id')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.checkIn')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.checkOut')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.value')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.paymentMethod')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {reservas.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{r.id}</td>
                    <td className="px-4 py-3">
                      {editingId === r.id ? (
                        <input type="date" value={formatDate(editData.fecha_entrada)} onChange={(e) => handleEditChange('fecha_entrada', e.target.value)} className="border rounded px-2 py-1 w-36" />
                      ) : formatDate(r.fecha_entrada)}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === r.id ? (
                        <input type="date" value={formatDate(editData.fecha_salida)} onChange={(e) => handleEditChange('fecha_salida', e.target.value)} className="border rounded px-2 py-1 w-36" />
                      ) : formatDate(r.fecha_salida)}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === r.id ? (
                        <span className="font-semibold">${editData.valor}</span>
                      ) : `$${r.valor}`}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === r.id ? (
                        <select value={editData.forma_de_pago} onChange={(e) => handleEditChange('forma_de_pago', e.target.value)} className="border rounded px-2 py-1">
                          {PAYMENT_METHODS.map((pm) => (
                            <option key={pm.value} value={pm.value}>{t(pm.labelKey)}</option>
                          ))}
                        </select>
                      ) : translatePayment(r.forma_de_pago)}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === r.id ? (
                        <div className="flex gap-2">
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 font-semibold">{t('busqueda.save')}</button>
                          <button onClick={cancelEdit} className="text-gray-500 hover:text-gray-700 font-semibold">{t('busqueda.cancel')}</button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button onClick={() => startEdit(r)} className="text-hotel-blue hover:text-hotel-dark font-semibold">{t('busqueda.edit')}</button>
                          <button onClick={() => setDeleteConfirm(r.id)} className="text-red-500 hover:text-red-700 font-semibold">{t('busqueda.delete')}</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {reservas.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">{t('busqueda.noReservations')}</td></tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.id')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.name')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.lastName')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.birthDate')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.nationality')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.phone')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.reservation')}</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">{t('busqueda.columns.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {huespedes.map((h) => (
                  <tr key={h.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{h.id}</td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <input type="text" value={editData.nombre} onChange={(e) => handleEditChange('nombre', e.target.value)} className="border rounded px-2 py-1 w-28" />
                      ) : h.nombre}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <input type="text" value={editData.apellido} onChange={(e) => handleEditChange('apellido', e.target.value)} className="border rounded px-2 py-1 w-28" />
                      ) : h.apellido}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <input type="date" value={formatDate(editData.fecha_nacimiento)} onChange={(e) => handleEditChange('fecha_nacimiento', e.target.value)} className="border rounded px-2 py-1 w-36" />
                      ) : formatDate(h.fecha_nacimiento)}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <select value={editData.nacionalidad} onChange={(e) => handleEditChange('nacionalidad', e.target.value)} className="border rounded px-2 py-1 w-32">
                          {NACIONALIDADES.map((n) => (
                            <option key={n} value={n}>{n}</option>
                          ))}
                        </select>
                      ) : h.nacionalidad}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <input type="tel" value={editData.telefono} onChange={(e) => handleEditChange('telefono', e.target.value)} className="border rounded px-2 py-1 w-28" />
                      ) : h.telefono}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <input type="number" value={editData.id_reserva} onChange={(e) => handleEditChange('id_reserva', Number(e.target.value))} className="border rounded px-2 py-1 w-20" />
                      ) : h.id_reserva}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === h.id ? (
                        <div className="flex gap-2">
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 font-semibold">{t('busqueda.save')}</button>
                          <button onClick={cancelEdit} className="text-gray-500 hover:text-gray-700 font-semibold">{t('busqueda.cancel')}</button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button onClick={() => startEdit(h)} className="text-hotel-blue hover:text-hotel-dark font-semibold">{t('busqueda.edit')}</button>
                          <button onClick={() => setDeleteConfirm(h.id)} className="text-red-500 hover:text-red-700 font-semibold">{t('busqueda.delete')}</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {huespedes.length === 0 && (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">{t('busqueda.noGuests')}</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">{t('busqueda.confirmTitle')}</h3>
            <p className="text-gray-600 mb-6">
              {t('busqueda.confirmMessage')}
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-semibold"
              >
                {t('busqueda.cancel')}
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
              >
                {t('busqueda.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
