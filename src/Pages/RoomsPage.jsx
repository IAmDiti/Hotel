import React from 'react';
import { motion } from 'framer-motion';
import singleRoom from '../Images/singleRoom.jpg'
import twinRoom from '../Images/twinRoom.jpg'
import tripleRoom from '../Images/tripleRoom.jpg'
import doubleRoom from '../Images/doubleRoom.jpg'
import heroImage from '../Images/Rooms.jpg'; 

const rooms = [
  {
    title: { en: 'Single Room', al: 'Dhomë Tek', mk: 'Еднокреветна Соба' },
    image: singleRoom,
    price: '$120/night',
    desc: {
      en: 'Air conditioning,Attached bathroom,Flat-screen TV,Free Wifi',
      al: 'Kondicionim ajri, Banjo e lidhur, TV me ekran të sheshtë, Wifi falas',
      mk: 'Клима уред, Прикачена бања, ТВ со рамнен екран, Бесплатен Wifi',
    },
  },
  {
    title: { en: 'Basic Triple Room', al: 'Dhomë Triple Standard', mk: 'Основна Тројна Соба' },
    image: twinRoom,
    price: '$120/night',
    desc: {
      en: 'Air conditioning,Attached bathroom,Flat-screen TV,Free Wifi',
      al: 'Kondicionim ajri, Banjo e lidhur, TV me ekran të sheshtë, Wifi falas',
      mk: 'Клима уред, Прикачена бања, ТВ со рамнен екран, Бесплатен Wifi',
    },
  },
  {
    title: { en: 'Standart Twin Room', al: 'Dhomë Standarde Dyshe', mk: 'Стандардна Двоекреветна Соба' },
    image: tripleRoom,
    price: '$120/night',
    desc: {
      en: 'Air conditioning,Attached bathroom,Flat-screen TV,Free Wifi',
      al: 'Kondicionim ajri, Banjo e lidhur, TV me ekran të sheshtë, Wifi falas',
      mk: 'Клима уред, Прикачена бања, ТВ со рамнен екран, Бесплатен Wifi',
    },
  },
  {
    title: { en: 'Double Room', al: 'Dhomë Dyshe', mk: 'Двојна Собаа' },
    image: doubleRoom,
    price: '$120/night',
    desc: {
      en: 'Air conditioning,Attached bathroom,Flat-screen TV,Free Wifi',
      al: 'Kondicionim ajri, Banjo e lidhur, TV me ekran të sheshtë, Wifi falas',
      mk: 'Клима уред, Прикачена бања, ТВ со рамнен екран, Бесплатен Wifi',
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
      {/* ✅ Hero Section with background cover */}
      <div
        className="relative h-screen w-full bg-center bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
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
