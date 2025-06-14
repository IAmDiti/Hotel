export default function LanguageSelector({ lang, setLang }) {
  return (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      className="px-2 py-1 rounded border bg-white text-sm shadow cursor-pointer"
    >
      <option value="en">En English</option>
      <option value="al">🇦🇱 Shqip</option>
      <option value="mk">🇲🇰 Македонски</option>
    </select>
  );
}
