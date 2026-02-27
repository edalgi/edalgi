"use client";

import { useState } from "react";
import { GALERIA_ITEMS } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";

const CATEGORIAS = ["Todos", "Regalos", "Eventos", "Stickers"];

export default function GaleriaSection() {
  const [activeFilter, setActiveFilter] = useState("Todos");

  const filtered = activeFilter === "Todos"
    ? GALERIA_ITEMS
    : GALERIA_ITEMS.filter((item) => item.categoria === activeFilter);

  return (
    <section id="galeria" className="bg-arena py-20 md:py-28 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-oro-200 text-oro-600 px-4 py-1.5 rounded-full text-sm font-medium font-inter mb-4">
            Nuestro trabajo
          </span>
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-taupe mb-4">
            Galería de Creaciones
          </h2>
          <p className="text-taupe/60 text-lg font-inter max-w-xl mx-auto">
            Cada foto es una historia. Aquí algunas de nuestras piezas favoritas
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium font-inter transition-all ${
                activeFilter === cat
                  ? "bg-rosa-500 text-white shadow-md shadow-rosa-200"
                  : "bg-white text-taupe/60 hover:text-rosa-500 border border-arena"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-rosa-100/50 ${
                index === 0 ? "row-span-2 col-span-1" : ""
              }`}
              style={{
                minHeight: index === 0 ? "320px" : "160px",
                background: `linear-gradient(135deg, ${item.color}CC, ${item.color}88)`,
              }}
            >
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <span className={`${index === 0 ? "text-6xl" : "text-4xl"} mb-3`}>
                  {item.emoji}
                </span>
                <p className={`font-dancing font-bold text-taupe text-center ${index === 0 ? "text-xl" : "text-base"}`}>
                  {item.titulo}
                </p>
                <span className="mt-2 text-xs bg-white/60 text-taupe/70 px-3 py-1 rounded-full font-inter">
                  {item.categoria}
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-rosa-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 rounded-3xl">
                <p className="font-dancing text-white text-xl font-bold text-center mb-2">
                  {item.titulo}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white text-rosa-500 text-xs px-4 py-2 rounded-full font-medium font-inter hover:bg-rosa-50 transition-colors"
                >
                  Pedir similar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-taupe/60 font-inter mb-4">
            ¿Te enamoraste de algo? ¡Podemos hacerlo para ti!
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-rosa-300 text-rosa-600 hover:bg-rosa-50 px-8 py-3 rounded-full text-sm font-medium font-inter transition-all hover:-translate-y-0.5"
          >
            Pedir algo similar
          </a>
        </div>
      </div>
    </section>
  );
}
