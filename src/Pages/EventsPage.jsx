import React from 'react';
import { motion } from 'framer-motion';
import event1 from '../Images/weding.jpg'
import event2 from '../Images/conference.jpg'
import event3 from '../Images/birthdays.jpg'
import heroImage from '../Images/Events.jpg'


const events = [
  {
    title: { en: 'Wedding Celebrations', al: 'Dasma', mk: 'Свадби' },
    image: event1,
    desc: {
      en: 'Make your special day unforgettable with our luxury wedding packages.',
      al: 'Bëje ditën tënde të veçantë të paharrueshme me paketat tona luksoze për dasma.',
      mk: 'Направете го вашиот посебен ден незаборавен со нашите луксузни свадбени пакети.',
    },
  },
  {
    title: { en: 'Business Conferences', al: 'Konferenca Biznesi', mk: 'Бизнис Конференции' },
    image: event2,
    desc: {
      en: 'Host your next conference in our professional and fully equipped halls.',
      al: 'Mbani konferencën tuaj të ardhshme në sallat tona profesionale dhe të pajisura plotësisht.',
      mk: 'Организирајте ја вашата следна конференција во нашите професионални и целосно опремени сали.',
    },
  },
  {
    title: { en: 'Private Celebrations', al: 'Festa Private', mk: 'Приватни Прослави' },
    image: event3,
    desc: {
      en: 'Enjoy birthdays, anniversaries, and more in style and comfort.',
      al: 'Shijoni ditëlindjet, përvjetorët dhe më shumë me stil dhe rehati.',
      mk: 'Уживајте во родендени, годишнини и повеќе со стил и удобност.',
    },
  },
];

export default function EventsPage({ lang }) {
  const heading = {
    en: 'All Events',
    al: 'Të gjitha Ngjarjet',
    mk: 'Сите Настани',
  };

  const subtext = {
    en: 'Explore our professional event offerings for every occasion.',
    al: 'Eksploroni ofertat tona për çdo lloj ngjarjeje.',
    mk: 'Истражете ги нашите професионални понуди за секој настан.',
  };

  return (
    <>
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
          {events.map((event, i) => (
            <motion.div
              key={i}
              className="bg-white rounded shadow overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <img src={event.image} alt={event.title[lang]} className="w-full h-60 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{event.title[lang]}</h3>
                <p className="text-gray-600 text-sm">{event.desc[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
