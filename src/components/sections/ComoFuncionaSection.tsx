import { PASOS } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";

export default function ComoFuncionaSection() {
  return (
    <section id="como-funciona" className="bg-crema py-20 md:py-28 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-lavanda-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rosa-100 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-lavanda-100 text-lavanda-500 px-4 py-1.5 rounded-full text-sm font-medium font-inter mb-4">
            El proceso
          </span>
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-taupe mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-taupe/60 text-lg font-inter max-w-xl mx-auto">
            Pedir tu diseño personalizado es muy fácil. Solo sigue estos pasos
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-px bg-gradient-to-r from-rosa-200 via-lavanda-200 to-oro-300 z-0" style={{ left: "16.66%", right: "16.66%" }} />

          {PASOS.map((paso, index) => (
            <div key={paso.numero} className="relative z-10">
              {/* Step card */}
              <div className="bg-white rounded-3xl p-8 text-center border border-rosa-100/50 hover:border-rosa-200 hover:shadow-xl hover:shadow-rosa-100/50 hover:-translate-y-1 transition-all duration-300 h-full">
                {/* Number + Icon */}
                <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
                  <span className="absolute font-playfair font-bold text-5xl text-rosa-100 select-none leading-none">
                    {paso.numero}
                  </span>
                  <div className="relative w-14 h-14 bg-gradient-to-br from-rosa-100 to-lavanda-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                    {paso.icono}
                  </div>
                </div>

                <h3 className="font-playfair font-bold text-xl text-taupe mb-3">
                  {paso.titulo}
                </h3>
                <p className="text-taupe/60 text-sm leading-relaxed font-inter">
                  {paso.descripcion}
                </p>
              </div>

              {/* Arrow between cards (desktop) */}
              {index < PASOS.length - 1 && (
                <div className="hidden md:flex absolute top-14 -right-4 z-20 w-8 h-8 bg-white rounded-full border border-rosa-200 items-center justify-center text-rosa-400 text-sm shadow-sm">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-rosa-500 hover:bg-rosa-600 text-white px-8 py-4 rounded-full text-base font-medium font-inter transition-all hover:shadow-lg hover:shadow-rosa-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>¡Empieza tu pedido ahora!</span>
            <span className="text-lg">✨</span>
          </a>
        </div>
      </div>
    </section>
  );
}
