import React, { useState } from 'react';

export default function BookingPage({ lang }) {
  const heading = {
    en: 'Book Your Stay',
    al: 'Rezervo Qëndrimin',
    mk: 'Резервирајте го престојот',
  };

  const subtext = {
    en: 'Fill in the form below to reserve your room with us.',
    al: 'Plotësoni formularin më poshtë për të rezervuar dhomën tuaj.',
    mk: 'Пополнете го формуларот подолу за да ја резервирате вашата соба.',
  };

  const placeholders = {
    name: lang === 'en' ? 'Full Name' : lang === 'al' ? 'Emri i Plotë' : 'Име и Презиме',
    email: lang === 'en' ? 'Email Address' : lang === 'al' ? 'Email Adresa' : 'Емаил Адреса',
    checkin: lang === 'en' ? 'Check-In Date' : lang === 'al' ? 'Data e Hyrjes' : 'Датум на Пристигнување',
    checkout: lang === 'en' ? 'Check-Out Date' : lang === 'al' ? 'Data e Daljes' : 'Датум на Заминување',
    adults: lang === 'en' ? 'Adults' : lang === 'al' ? 'Të rritur' : 'Возрасни',
    kids: lang === 'en' ? 'Kids' : lang === 'al' ? 'Fëmijë' : 'Деца',
    room: lang === 'en' ? 'Select Room' : lang === 'al' ? 'Zgjidh Dhomen' : 'Изберете Соба',
    submit: lang === 'en' ? 'Submit Booking' : lang === 'al' ? 'Dërgo Rezervimin' : 'Поднеси Резервација',
  };

  const roomOptions = [
    { label: 'Deluxe Room', price: '$120/night' },
    { label: 'Superior Room', price: '$90/night' },
    { label: 'Standard Room', price: '$70/night' },
    { label: 'Family Suite', price: '$150/night' },
    { label: 'Luxury Suite', price: '$200/night' },
    { label: 'Single Room', price: '$60/night' },
  ];

  const [form, setForm] = useState({
    name: '',
    email: '',
    checkin: '',
    checkout: '',
    adults: '',
    kids: '',
    room: '',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };
    setForm(updatedForm);
    setErrors(validate(updatedForm));
  };

  const validate = values => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = 'Name is required.';
    if (!/\S+@\S+\.\S+/.test(values.email)) newErrors.email = 'Email is invalid.';
    if (!values.checkin) newErrors.checkin = 'Check-in is required.';
    if (!values.checkout) newErrors.checkout = 'Check-out is required.';
    if (values.checkin && values.checkout && values.checkout <= values.checkin)
      newErrors.checkout = 'Check-out must be after check-in.';
    if (!values.adults || parseInt(values.adults) <= 0)
      newErrors.adults = 'Adults must be a positive number.';
    if (values.kids && parseInt(values.kids) < 0) newErrors.kids = 'Kids must be 0 or more.';
    if (!values.room) newErrors.room = 'Room selection is required.';
    return newErrors;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      const res = await fetch('https://formspree.io/f/mzzgrqgj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', checkin: '', checkout: '', adults: '', kids: '', room: '' });
      }
    } catch (err) {
      console.error('Booking submission failed.', err);
    }
  };

  const inputStyle = name =>
    `w-full border p-3 rounded ${errors[name] ? 'border-red-500' : 'border-gray-300'}`;

  return (
    <section className="min-h-screen bg-gray-50 pt-20">
      <div className="relative h-72 w-full">
        <img src="/booking-hero.jpg" className="w-full h-full object-cover" alt="Booking Hero" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">{heading[lang]}</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-10 px-4">
        <p className="text-center text-gray-600 mb-6">{subtext[lang]}</p>

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            ✅ Booking submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder={placeholders.name}
            className={inputStyle('name')}
            required
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder={placeholders.email}
            className={inputStyle('email')}
            required
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <input
            name="checkin"
            value={form.checkin}
            onChange={handleChange}
            type="date"
            className={inputStyle('checkin')}
            required
          />
          {errors.checkin && <p className="text-red-500 text-sm">{errors.checkin}</p>}

          <input
            name="checkout"
            value={form.checkout}
            onChange={handleChange}
            type="date"
            className={inputStyle('checkout')}
            required
          />
          {errors.checkout && <p className="text-red-500 text-sm">{errors.checkout}</p>}

          <input
            name="adults"
            value={form.adults}
            onChange={handleChange}
            type="number"
            placeholder={placeholders.adults}
            className={inputStyle('adults')}
            required
          />
          {errors.adults && <p className="text-red-500 text-sm">{errors.adults}</p>}

          <input
            name="kids"
            value={form.kids}
            onChange={handleChange}
            type="number"
            placeholder={placeholders.kids}
            className={inputStyle('kids')}
          />
          {errors.kids && <p className="text-red-500 text-sm">{errors.kids}</p>}

          <select
            name="room"
            value={form.room}
            onChange={handleChange}
            className={inputStyle('room')}
            required
          >
            <option value="">{placeholders.room}</option>
            {roomOptions.map((room, idx) => (
              <option key={idx} value={`${room.label} - ${room.price}`}>
                {room.label} - {room.price}
              </option>
            ))}
          </select>
          {errors.room && <p className="text-red-500 text-sm">{errors.room}</p>}

          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 rounded w-full"
          >
            {placeholders.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
