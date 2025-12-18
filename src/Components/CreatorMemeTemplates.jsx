import { useState } from "react";
import { TEMPLATE_LIST } from "../data/MemeTemplates";

export default function CreatorMemeTemplates() {
  const [templates] = useState(TEMPLATE_LIST);
  const [selected, setSelected] = useState(null);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");

  return (
    <div className="w-full max-w-6xl mx-auto mt-16 px-4">

      {/* TEMPLATE GRID */}
      <h2 className="text-2xl font-bold mb-6 text-center">
        Choose a Meme Template
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            onClick={() => setSelected(tpl)}
            className={`cursor-pointer rounded-xl overflow-hidden border-4 transition
              ${selected?.id === tpl.id
                ? "border-purple-500 scale-105"
                : "border-transparent hover:scale-105"
              }`}
          >
            <img
              src={tpl.image}
              alt={tpl.name}
              className="w-full h-48 object-cover"
            />
            <p className="text-center py-2 bg-black/60">
              {tpl.name}
            </p>
          </div>
        ))}
      </div>

      {/* TEXT INPUT + PREVIEW */}
      {selected && (
        <div className="mt-12 grid md:grid-cols-2 gap-10 items-start">

          {/* PREVIEW */}
          <div className="relative">
            <img
              src={selected.image}
              alt="Preview"
              className="rounded-xl w-full"
            />

            {/* TOP TEXT */}
            <div className="absolute top-4 w-full text-center px-4">
              <span className="text-white text-2xl font-extrabold uppercase drop-shadow-lg">
                {topText}
              </span>
            </div>

            {/* BOTTOM TEXT */}
            <div className="absolute bottom-4 w-full text-center px-4">
              <span className="text-white text-2xl font-extrabold uppercase drop-shadow-lg">
                {bottomText}
              </span>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">
              Customize Text
            </h3>

            <input
              type="text"
              placeholder="Top text"
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              className="p-3 rounded bg-gray-800 text-white outline-none"
            />

            <input
              type="text"
              placeholder="Bottom text"
              value={bottomText}
              onChange={(e) => setBottomText(e.target.value)}
              className="p-3 rounded bg-gray-800 text-white outline-none"
            />

            <button
              className="mt-4 bg-purple-600 hover:bg-purple-700 transition py-3 rounded text-lg font-semibold"
            >
              Generate Meme (API Later)
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
