import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const favorites = [
  {
    title: {
      en: 'Grilled Salmon',
      al: 'Salmon i Pjekur',
      mk: 'Печен Лосос',
    },
    image: '/menu1.jpg',
    desc: {
      en: 'Fresh Atlantic salmon grilled to perfection.',
      al: 'Salmon i freskët i pjekur me perfeksion.',
      mk: 'Свеж лосос печен до совршенство.',
    },
  },
  {
    title: {
      en: 'Caesar Salad',
      al: 'Sallatë Cezar',
      mk: 'Цезар Салата',
    },
    image: '/menu2.jpg',
    desc: {
      en: 'Classic Caesar salad with crispy croutons.',
      al: 'Sallatë klasike me bukë të thekur.',
      mk: 'Класична салата со крутони.',
    },
  },
  {
    title: {
      en: 'Beef Steak',
      al: 'Biftek Viçi',
      mk: 'Говедски Стејк',
    },
    image: '/menu3.jpg',
    desc: {
      en: 'Juicy grilled steak served with veggies.',
      al: 'Biftek i lëngshëm me perime.',
      mk: 'Сочен стејк со зеленчук.',
    },
  },
];

export default function Menu({ lang }) {
  const heading = {
    en: 'Favorite Dishes',
    al: 'Pjatat e Preferuara',
    mk: 'Омилени Јадења',
  };

  const sub = {
    en: 'A taste of what our chef recommends.',
    al: 'Një shije nga rekomandimet e kuzhinierit tonë.',
    mk: 'Вкус од препораките на нашиот готвач.',
  };

  return (
    <section id="menu" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">{heading[lang]}</h2>
        <p className="text-gray-600">{sub[lang]}</p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {favorites.map((item, i) => (
          <motion.div
            key={i}
            className="bg-white rounded shadow overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={item.image} alt={item.title[lang]} className="w-full h-60 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title[lang]}</h3>
              <p className="text-gray-600 text-sm">{item.desc[lang]}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          to="/menu"
          className="inline-block px-6 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-400"
        >
          {lang === 'en'
            ? 'View Full Menu'
            : lang === 'al'
            ? 'Shiko Menunë e Plotë'
            : 'Види го целото мени'}
        </Link>
      </div>
    </section>
  );
}
