export default function Buttons({ active, setActive }) {
  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <button
        onClick={() => setActive("creator")}
        className={`py-4 rounded-xl font-semibold transition-all duration-300
        ${
          active === "creator"
            ? "bg-pink-600 text-white shadow-lg scale-[1.02]"
            : "bg-pink-100 text-pink-700 hover:bg-pink-200"
        }`}
      >
        For Creators
      </button>

      <button
        onClick={() => setActive("sponsor")}
        className={`py-4 rounded-xl font-semibold transition-all duration-300
        ${
          active === "sponsor"
            ? "bg-purple-600 text-white shadow-lg scale-[1.02]"
            : "bg-purple-100 text-purple-700 hover:bg-purple-200"
        }`}
      >
        For Sponsors
      </button>
    </div>
  );
}
