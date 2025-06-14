// Booking.jsx
export default function Booking({ lang }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          {lang === 'en' ? 'Book Your Stay' : lang === 'al' ? 'Rezervo Qëndrimin' : 'Резервирајте го престојот'}
        </h1>
        <p className="text-gray-600">
          {lang === 'en'
            ? 'Please fill in your booking details below.'
            : lang === 'al'
            ? 'Ju lutem plotësoni detajet e rezervimit më poshtë.'
            : 'Ве молиме пополнете ги деталите за резервација подолу.'}
        </p>
        {/* Booking form here */}
      </div>
    </section>
  );
}