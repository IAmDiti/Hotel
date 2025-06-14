import React, { useState } from 'react';
import { motion } from 'framer-motion';
import heroImage from '../Images/restaurant.jpg'; 

const menuCategories = [
  {
    id: 'starters',
    label: { en: 'Starters', al: 'Parapjata', mk: 'Предјадења' },
    items: [
      {
        title: { en: 'Bruschetta', al: 'Brusketa', mk: 'Брускета' },
        image: '/starter1.jpg',
        desc: {
          en: 'Grilled bread with tomato and basil.',
          al: 'Bukë e pjekur me domate dhe borzilok.',
          mk: 'Печен леб со домат и босилек.',
        },
      },
      {
        title: { en: 'Soup of the Day', al: 'Supë e Ditës', mk: 'Дневна Супа' },
        image: '/starter2.jpg',
        desc: {
          en: 'Chef’s choice freshly prepared soup.',
          al: 'Supë e freskët sipas përzgjedhjes së kuzhinierit.',
          mk: 'Супа подготвена по избор на готвачот.',
        },
      },
    ],
  },
  {
    id: 'main',
    label: { en: 'Main Dishes', al: 'Pjata Kryesore', mk: 'Главни Јадења' },
    items: [
      {
        title: { en: 'Grilled Salmon', al: 'Salmon i Pjekur', mk: 'Печен Лосос' },
        image: '/menu1.jpg',
        desc: {
          en: 'Fresh Atlantic salmon grilled to perfection.',
          al: 'Salmon i freskët i pjekur me perfeksion.',
          mk: 'Свеж лосос печен до совршенство.',
        },
      },
      {
        title: { en: 'Beef Steak', al: 'Biftek Viçi', mk: 'Говедски Стејк' },
        image: '/menu3.jpg',
        desc: {
          en: 'Juicy grilled steak served with veggies.',
          al: 'Biftek i lëngshëm me perime.',
          mk: 'Сочен стејк со зеленчук.',
        },
      },
    ],
  },
  {
    id: 'desserts',
    label: { en: 'Desserts', al: 'Ëmbëlsira', mk: 'Десерти' },
    items: [
      {
        title: { en: 'Chocolate Cake', al: 'Tortë Çokollate', mk: 'Чоколадна Торта' },
        image: '/dessert1.jpg',
        desc: {
          en: 'Rich and moist chocolate cake.',
          al: 'Tortë çokollate e pasur dhe e lagësht.',
          mk: 'Богата и сочна чоколадна торта.',
        },
      },
    ],
  },
  {
    id: 'drinks',
    label: { en: 'Drinks', al: 'Pije', mk: 'Пијалоци' },
    items: [
      {
        title: { en: 'Red Wine', al: 'Vere e Kuqe', mk: 'Црвено Вино' },
        image: '/drink1.jpg',
        desc: {
          en: 'Glass of fine red wine.',
          al: 'Gotë me verë të kuqe cilësore.',
          mk: 'Чаша квалитетно црвено вино.',
        },
      },
    ],
  },
];

export default function MenuPage({ lang }) {
  const [selected, setSelected] = useState('starters');

  const heading = {
    en: 'Restaurant Menu',
    al: 'Menuja e Restorantit',
    mk: 'Мени на Ресторанот',
  };

  const subtext = {
    en: 'Explore our delicious meals prepared by top chefs.',
    al: 'Eksploroni ushqimet tona të shijshme të përgatitura nga kuzhinierë të nivelit të lartë.',
    mk: 'Истражете ги нашите вкусни јадења подготвени од врвни готвачи.',
  };

  const activeCategory = menuCategories.find((cat) => cat.id === selected);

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

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center mb-8">
          <p className="text-gray-600 mb-4">{subtext[lang]}</p>

          <div className="flex justify-center gap-6 flex-wrap">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                className={`pb-2 border-b-2 transition font-medium text-lg ${
                  selected === cat.id ? 'border-yellow-500 text-yellow-600' : 'border-transparent text-gray-600 hover:text-black'
                }`}
                onClick={() => setSelected(cat.id)}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {activeCategory.items.map((item, i) => (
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
      </section>
    </>
  );
}
