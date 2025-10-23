import React from 'react';
import { GOOGLE_FORM_EMBED_URL } from '../config';

export default function ReceptionPage({ lang }) {
  const heading = {
    en: 'Reception Bookings',
    al: 'Rezervime nga Recepsioni',
    mk: 'Резервации од Рецепција',
  };

  const note = {
    en: 'Use the form below to record bookings. Submissions go to Google Sheets automatically.',
    al: 'Përdorni formularin më poshtë për të regjistruar rezervimet. Dërgesat shkojnë automatikisht në Google Sheets.',
    mk: 'Користете ја формата подолу за да ги евидентирате резервациите. Поднесувањата автоматски одат во Google Sheets.',
  };

  const notConfigured = GOOGLE_FORM_EMBED_URL.includes('FORM_ID');

  return (
    <section className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">{heading[lang]}</h1>
        <p className="text-gray-600 mb-6">{note[lang]}</p>

        {notConfigured ? (
          <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 p-4 rounded">
            <p>
              Google Form URL is not configured. Update <code>src/config.js</code> with your
              <span className="font-semibold"> GOOGLE_FORM_EMBED_URL</span>.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded shadow overflow-hidden">
            <iframe
              title="Reception Booking Form"
              src={GOOGLE_FORM_EMBED_URL}
              width="100%"
              height="1400"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
            >
              Loading…
            </iframe>
          </div>
        )}
      </div>
    </section>
  );
}
