"use client";

import { useState, useEffect } from "react";
import { TESTIMONIOS } from "@/lib/data";

export default function TestimoniosSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonios" className="bg-crema py-20 md:py-28 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rosa-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-lavanda-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-rosa-100 text-rosa-600 px-4 py-1.5 rounded-full text-sm font-medium font-inter mb-4">
            Lo que dicen nuestras clientas
          </span>
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-taupe mb-4">
            Amor Real de <span className="text-rosa-500 italic">Clientas Reales</span>
          </h2>
          <p className="text-taupe/60 text-lg font-inter max-w-xl mx-auto">
            No lo decimos nosotras, lo dicen ellas
          </p>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {TESTIMONIOS.map((testimonio) => (
            <TestimonioCard key={testimonio.id} testimonio={testimonio} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <TestimonioCard testimonio={TESTIMONIOS[active]} />

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIOS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all ${
                  i === active ? "w-6 h-2 bg-rosa-500" : "w-2 h-2 bg-rosa-200"
                }`}
                aria-label={`Testimonio ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Decorative quote */}
        <div className="text-center mt-14">
          <p className="font-dancing text-3xl text-rosa-400 opacity-60">
            &ldquo;Cada creación es un abrazo hecho realidad&rdquo;
          </p>
          <p className="text-taupe/40 text-sm font-inter mt-2">— kaarito.co</p>
        </div>
      </div>
    </section>
  );
}

function TestimonioCard({
  testimonio,
}: {
  testimonio: (typeof TESTIMONIOS)[0];
}) {
  return (
    <div className="bg-white rounded-3xl p-8 border border-rosa-100/50 hover:border-rosa-200 hover:shadow-xl hover:shadow-rosa-100/50 transition-all duration-300 relative">
      {/* Large decorative quote mark */}
      <div className="absolute top-6 right-8 text-7xl font-playfair text-rosa-100 leading-none select-none">
        &ldquo;
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonio.estrellas }).map((_, i) => (
          <span key={i} className="text-oro-400 text-lg">⭐</span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-taupe/70 text-sm leading-relaxed font-inter italic mb-6 relative z-10">
        &ldquo;{testimonio.texto}&rdquo;
      </p>

      {/* Product tag */}
      <span className="inline-block bg-rosa-50 text-rosa-500 text-xs px-3 py-1 rounded-full font-inter mb-4">
        {testimonio.producto}
      </span>

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-rosa-50 pt-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-taupe font-inter"
          style={{ backgroundColor: testimonio.color }}
        >
          {testimonio.iniciales}
        </div>
        <div>
          <p className="font-semibold text-taupe text-sm font-inter">{testimonio.nombre}</p>
          <p className="text-taupe/50 text-xs font-inter">{testimonio.ubicacion}</p>
        </div>
      </div>
    </div>
  );
}
