import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { APPS_SCRIPT_URL } from '../config';

export default function CheckoutPage({ lang }) {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const bookingId = searchParams.get('bookingId') || searchParams.get('b');
  const room = searchParams.get('room') || '';

  const heading = {
    en: 'Express Checkout',
    al: 'Dalim i Shpejtë',
    mk: 'Брзо Одјавување',
  };

  const subtitle = {
    en: 'Confirm to complete your checkout.',
    al: 'Konfirmoni për të përfunduar daljen.',
    mk: 'Потврдете за да го завршите одјавувањето.',
  };

  const cta = {
    en: 'Confirm Checkout',
    al: 'Konfirmo Daljen',
    mk: 'Потврди Одјавување',
  };

  const missing = useMemo(() => !bookingId, [bookingId]);
  const notConfigured = APPS_SCRIPT_URL.includes('DEPLOYMENT_ID');

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'checkout',
          bookingId,
          room,
          timestamp: new Date().toISOString(),
          source: 'web',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => ({}));
      setResult(data?.message || 'Checked out successfully.');
    } catch (e) {
      setError(e?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">{heading[lang]}</h1>
        <p className="text-gray-600 mb-6">{subtitle[lang]}</p>

        {notConfigured && (
          <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 p-3 rounded mb-4">
            Update <code>src/config.js</code> with your <span className="font-semibold">APPS_SCRIPT_URL</span>.
          </div>
        )}

        {missing ? (
          <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 p-3 rounded">
            Missing booking reference. Please scan the QR code in your room or use the link provided at check-in.
          </div>
        ) : (
          <div className="bg-white rounded shadow p-6 space-y-4">
            <div className="text-sm text-gray-600">
              <div><span className="font-semibold">Booking:</span> {bookingId}</div>
              {room && <div><span className="font-semibold">Room:</span> {room}</div>}
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading || notConfigured}
              className="bg-yellow-500 hover:bg-yellow-400 disabled:opacity-60 text-black px-6 py-3 rounded w-full font-semibold"
            >
              {loading ? 'Processing…' : cta[lang]}
            </button>
            {result && (
              <div className="bg-green-50 border border-green-300 text-green-800 p-3 rounded">{result}</div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-800 p-3 rounded">{error}</div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
