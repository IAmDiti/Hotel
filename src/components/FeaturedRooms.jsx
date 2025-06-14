import { Link } from 'react-router-dom';

const rooms = [
  {
    title: { en: 'Deluxe Room', al: 'Dhomë Deluxe', mk: 'Делукс Соба' },
    image: '/room1.jpg',
    desc: {
      en: 'Spacious room with king-size bed, balcony, and city view.',
      al: 'Dhomë e bollshme me krevat dopio, ballkon dhe pamje qyteti.',
      mk: 'Пространа соба со брачен кревет, балкон и поглед на град.',
    },
  },
  {
    title: { en: 'Superior Room', al: 'Dhomë Superior', mk: 'Супериор Соба' },
    image: '/room2.jpg',
    desc: {
      en: 'Elegant room with all basic amenities and cozy lighting.',
      al: 'Dhomë elegante me të gjitha kushtet bazë dhe ndriçim të ngrohtë.',
      mk: 'Елегантна соба со сите основни удобности и топло осветлување.',
    },
  },
  {
    title: { en: 'Standard Room', al: 'Dhomë Standarde', mk: 'Стандардна Соба' },
    image: '/room3.jpg',
    desc: {
      en: 'Affordable comfort with queen bed and private bathroom.',
      al: 'Komoditet i përballueshëm me krevat të madh dhe banjo private.',
      mk: 'Пристапен комфор со француски кревет и приватна бања.',
    },
  },
];

export default function FeaturedRooms({ lang }) {
  return (
    <section id="rooms" className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          {lang === 'en' ? 'Our Rooms' : lang === 'al' ? 'Dhomat tona' : 'Нашите Соби'}
        </h2>
        <p className="text-gray-600">
          {lang === 'en'
            ? 'Explore our most popular room types.'
            : lang === 'al'
            ? 'Shikoni dhomat më të kërkuara.'
            : 'Разгледајте ги нашите најпопуларни соби.'}
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {rooms.map((room, i) => (
          <div key={i} className="bg-white rounded shadow overflow-hidden">
            <img src={room.image} alt={room.title[lang]} className="w-full h-60 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{room.title[lang]}</h3>
              <p className="text-sm text-gray-600">{room.desc[lang]}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <Link
          to="/rooms"
          className="inline-block bg-yellow-500 px-6 py-2 rounded text-black hover:bg-yellow-400"
        >
          {lang === 'en' ? 'View More Rooms' : lang === 'al' ? 'Shiko më shumë dhoma' : 'Погледни повеќе соби'}
        </Link>
      </div>
    </section>
  );
}
