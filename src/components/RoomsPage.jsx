import React from 'react';
import { motion } from 'framer-motion';

const rooms = [
  {
    title: { en: 'Deluxe Room', al: 'Dhomë Deluxe', mk: 'Делукс Соба' },
    image: '/room1.jpg',
    price: '$120/night',
    desc: {
      en: 'Spacious room with king-size bed, balcony, and city view.',
      al: 'Dhomë e bollshme me krevat dopio, ballkon dhe pamje qyteti.',
      mk: 'Пространа соба со брачен кревет, балкон и поглед на град.',
    },
  },
  {
    title: { en: 'Superior Room', al: 'Dhomë Superior', mk: 'Супериор Соба' },
    image: '/room2.jpg',
    price: '$90/night',
    desc: {
      en: 'Elegant room with all basic amenities and cozy lighting.',
      al: 'Dhomë elegante me të gjitha kushtet bazë dhe ndriçim të ngrohtë.',
      mk: 'Елегантна соба со сите основни удобности и топло осветлување.',
    },
  },
  {
    title: { en: 'Standard Room', al: 'Dhomë Standarde', mk: 'Стандардна Соба' },
    image: '/room3.jpg',
    price: '$70/night',
    desc: {
      en: 'Affordable comfort with queen bed and private bathroom.',
      al: 'Komoditet i përballueshëm me krevat të madh dhe banjo private.',
      mk: 'Пристапен комфор со француски кревет и приватна бања.',
    },
  },
  {
    title: { en: 'Family Suite', al: 'Suitë Familjare', mk: 'Семејна Соба' },
    image: '/room4.jpg',
    price: '$150/night',
    desc: {
      en: 'Perfect for families, includes two bedrooms and a kitchen.',
      al: 'E përshtatshme për familje, përfshin dy dhoma gjumi dhe një kuzhinë.',
      mk: 'Совршено за семејства, вклучува две спални и кујна.',
    },
  },
  {
    title: { en: 'Luxury Suite', al: 'Suitë Lluksoze', mk: 'Луксузен Апартман' },
    image: '/room5.jpg',
    price: '$200/night',
    desc: {
      en: 'Luxurious suite with premium facilities and sea view.',
      al: 'Suitë lluksoze me pajisje premium dhe pamje nga deti.',
      mk: 'Луксузен апартман со премиум погодности и поглед на море.',
    },
  },
  {
    title: { en: 'Single Room', al: 'Dhomë Tek', mk: 'Еднокреветна Соба' },
    image: '/room6.jpg',
    price: '$60/night',
    desc: {
      en: 'Cozy room for solo travelers with private workspace.',
      al: 'Dhomë komode për udhëtarët e vetëm me hapësirë pune private.',
      mk: 'Удобна соба за соло патници со приватен работен простор.',
    },
  },
];

export default function RoomsPage({ lang }) {
  const heading = {
    en: 'All Rooms',
    al: 'Të gjitha Dhomat',
    mk: 'Сите Соби',
  };

  const subtext = {
    en: 'Browse our full selection of rooms available for booking.',
    al: 'Shikoni të gjitha dhomat në dispozicion për rezervim.',
    mk: 'Разгледајте ги сите соби достапни за резервација.',
  };

  return (
    <>
      <div className="relative h-64 md:h-96 w-full">
        <img src="/room-banner.jpg" alt="Rooms Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold">{heading[lang]}</h1>
        </div>
      </div>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <p className="text-gray-600">{subtext[lang]}</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={i}
              className="bg-white rounded shadow overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <img src={room.image} alt={room.title[lang]} className="w-full h-60 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{room.title[lang]}</h3>
                <p className="text-yellow-600 font-bold mb-2">{room.price}</p>
                <p className="text-gray-600 text-sm">{room.desc[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
