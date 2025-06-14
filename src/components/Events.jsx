import { Link } from 'react-router-dom';

export default function Events({ lang }) {
  const content = {
    en: {
      title: "Our Events",
      desc: "We host unforgettable experiences tailored to your needs.",
      button: "View All Events",
    },
    al: {
      title: "Eventet Tona",
      desc: "Ne organizojmë ngjarje të paharrueshme sipas kërkesave tuaja.",
      button: "Shiko të gjitha ngjarjet",
    },
    mk: {
      title: "Нашите Настани",
      desc: "Организираме незаборавни настани прилагодени на вашите потреби.",
      button: "Погледни ги сите настани",
    },
  };

  const events = [
    {
      title: {
        en: "Wedding Ceremony",
        al: "Ceremoni Dasme",
        mk: "Свадбена Церемонија",
      },
      desc: {
        en: "Celebrate your big day with elegance and charm in our luxury hall.",
        al: "Festoni ditën tuaj të madhe me elegancë dhe stil në sallën tonë luksoze.",
        mk: "Прославете го големиот ден со елеганција во нашата луксузна сала.",
      },
      image: "/event1.jpg",
    },
    {
      title: {
        en: "Business Conference",
        al: "Konferencë Biznesi",
        mk: "Бизнис Конференција",
      },
      desc: {
        en: "Host professional meetings in our fully equipped conference rooms.",
        al: "Organizoni takime profesionale në sallat tona të pajisura plotësisht.",
        mk: "Организирајте професионални состаноци во целосно опремени сали.",
      },
      image: "/event2.jpg",
    },
  ];

  const { title, desc, button } = content[lang];

  return (
    <section id="events" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-gray-600">{desc}</p>
      </div>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {events.map((event, i) => (
          <div key={i} className="rounded-lg shadow-md overflow-hidden">
            <img src={event.image} alt={event.title[lang]} className="w-full h-60 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{event.title[lang]}</h3>
              <p className="text-gray-600">{event.desc[lang]}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          to="/events"
          className="inline-block px-6 py-3 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition"
        >
          {button}
        </Link>
      </div>
    </section>
  );
}
