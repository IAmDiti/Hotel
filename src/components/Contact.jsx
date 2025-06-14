export default function Contact({ lang }) {
  const content = {
    en: {
      title: "Get in Touch",
      mapTitle: "Our Location",
      placeholders: {
        name: "Your Name",
        email: "Your Email",
        message: "Your Message",
        button: "Send Message"
      }
    },
    al: {
      title: "Na Kontaktoni",
      mapTitle: "Vendndodhja Jonë",
      placeholders: {
        name: "Emri Juaj",
        email: "Email-i Juaj",
        message: "Mesazhi Juaj",
        button: "Dërgo Mesazh"
      }
    },
    mk: {
      title: "Контактирајте не",
      mapTitle: "Нашата Локација",
      placeholders: {
        name: "Вашето Име",
        email: "Вашиот Емаил",
        message: "Вашата Порака",
        button: "Испрати Порака"
      }
    }
  };

  const { title, mapTitle, placeholders } = content[lang];

  return (
    <section id="contact" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <h2 className="text-4xl font-bold mb-6">{title}</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder={placeholders.name}
              className="w-full border p-3 rounded"
              required
            />
            <input
              type="email"
              placeholder={placeholders.email}
              className="w-full border p-3 rounded"
              required
            />
            <textarea
              placeholder={placeholders.message}
              className="w-full border p-3 rounded h-32"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 text-black px-6 py-2 rounded hover:bg-yellow-400"
            >
              {placeholders.button}
            </button>
          </form>
        </div>

        {/* Embedded Map */}
        <div>
          <h2 className="text-4xl font-bold mb-6">{mapTitle}</h2>
          <iframe
            title="Google Map"
            className="w-full h-80 rounded border"
            loading="lazy"
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2950.12345!2d20.95826!3d41.50992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1356e33a8c48e0e3%3A0x1234567890abcdef!2sHotel%20Kicevo%20(Rudni%C4%8Dka%2010)!5e0!3m2!1sen!2smk!4v1687001234567!5m2!1sen!2smk"
            allowFullScreen=""
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
