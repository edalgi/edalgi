"use client";

import { WHATSAPP_URL } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-crema">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-rosa-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-lavanda-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-oro-200 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-20 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 bg-rosa-100 text-rosa-600 px-4 py-2 rounded-full text-sm font-medium font-inter mb-6">
              <span>✨</span>
              <span>Creaciones únicas, hechas con amor</span>
            </div>

            {/* Headline */}
            <h1 className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-taupe leading-tight mb-6">
              Regala algo que{" "}
              <span className="text-rosa-500 italic">nadie más</span> tiene
            </h1>

            {/* Subheading */}
            <p className="text-taupe/70 text-lg md:text-xl leading-relaxed font-inter mb-8 max-w-lg mx-auto lg:mx-0">
              Diseños personalizados con Cricut para tus momentos más especiales.
              Bodas, cumpleaños, baby showers y mucho más.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href="#galeria"
                className="bg-rosa-500 hover:bg-rosa-600 text-white px-8 py-4 rounded-full text-base font-medium font-inter transition-all hover:shadow-lg hover:shadow-rosa-200 hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                Ver catálogo
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-rosa-300 text-rosa-600 hover:bg-rosa-50 px-8 py-4 rounded-full text-base font-medium font-inter transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                "⭐ +200 clientas felices",
                "🎁 Envío a todo Colombia",
                "💝 Hecho a mano con amor",
              ].map((badge) => (
                <span
                  key={badge}
                  className="bg-white/80 text-taupe/70 text-xs px-3 py-1.5 rounded-full font-inter border border-arena"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Decorative craft display */}
          <div className="relative flex items-center justify-center">
            {/* Main card */}
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Center circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-rosa-100 to-lavanda-100 rounded-full animate-float shadow-xl shadow-rosa-200/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-2">✂️</div>
                  <p className="font-dancing text-2xl text-rosa-500 font-bold">
                    Cricut
                  </p>
                  <p className="font-inter text-sm text-taupe/60 mt-1">
                    & Manualidades
                  </p>
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "0.5s" }}>
                <span className="text-2xl">🎁</span>
                <div>
                  <p className="text-xs font-semibold text-taupe font-inter">Regalos</p>
                  <p className="text-xs text-taupe/60 font-inter">Personalizados</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 animate-float" style={{ animationDelay: "1s" }}>
                <span className="text-2xl">🌸</span>
                <div>
                  <p className="text-xs font-semibold text-taupe font-inter">Eventos</p>
                  <p className="text-xs text-taupe/60 font-inter">Decoración</p>
                </div>
              </div>

              <div className="absolute top-1/2 -right-12 -translate-y-1/2 bg-rosa-500 text-white rounded-2xl shadow-lg p-3 text-center animate-float" style={{ animationDelay: "1.5s" }}>
                <p className="text-lg font-bold font-playfair">5⭐</p>
                <p className="text-xs font-inter opacity-90">Rating</p>
              </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div className="absolute top-4 left-4 w-3 h-3 bg-rosa-300 rounded-full opacity-60" />
              <div className="absolute top-16 right-0 w-2 h-2 bg-lavanda-300 rounded-full opacity-60" />
              <div className="absolute bottom-8 right-12 w-4 h-4 bg-oro-300 rounded-full opacity-40" />
              <div className="absolute bottom-4 left-8 w-2 h-2 bg-rosa-400 rounded-full opacity-50" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L48 50C96 40 192 20 288 16.7C384 13.3 480 26.7 576 30C672 33.3 768 26.7 864 23.3C960 20 1056 20 1152 23.3C1248 26.7 1344 33.3 1392 36.7L1440 40V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F0E6D6" />
        </svg>
      </div>
    </section>
  );
}
