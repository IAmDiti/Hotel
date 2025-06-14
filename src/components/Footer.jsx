import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer({ lang }) {
  const content = {
    en: {
      links: ["Home", "Rooms", "Events", "Menu", "Contact"],
      copyright: "All rights reserved.",
    },
    al: {
      links: ["Ballina", "Dhomat", "Evenimente", "Menu", "Kontakti"],
      copyright: "Të gjitha të drejtat e rezervuara.",
    },
    mk: {
      links: ["Дома", "Соби", "Настани", "Мени", "Контакт"],
      copyright: "Сите права се задржани.",
    },
  };

  const { links, copyright } = content[lang];

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo or Name */}
        <div className="text-2xl font-bold">Hotel Kercova</div>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-sm">
          <li><a href="#home" className="hover:text-yellow-400">{links[0]}</a></li>
          <li><a href="#rooms" className="hover:text-yellow-400">{links[1]}</a></li>
          <li><a href="#events" className="hover:text-yellow-400">{links[2]}</a></li>
          <li><a href="#menu" className="hover:text-yellow-400">{links[3]}</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">{links[4]}</a></li>
        </ul>

        {/* Social Media */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-yellow-400"><FaFacebookF /></a>
          <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
        </div>
      </div>

      <div className="text-center text-sm mt-6 text-gray-400">
        &copy; {new Date().getFullYear()} Hotel Kercova {copyright}
      </div>
    </footer>
  );
}
