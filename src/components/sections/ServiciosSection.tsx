import { SERVICIOS } from "@/lib/data";

const colorMap: Record<string, { bg: string; icon: string; badge: string }> = {
  rosa: { bg: "bg-rosa-50", icon: "bg-rosa-100", badge: "bg-rosa-500 text-white" },
  lavanda: { bg: "bg-lavanda-50", icon: "bg-lavanda-100", badge: "bg-lavanda-400 text-white" },
  oro: { bg: "bg-amber-50", icon: "bg-amber-100", badge: "bg-oro-500 text-white" },
};

export default function ServiciosSection() {
  return (
    <section id="servicios" className="bg-arena py-20 md:py-28 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-rosa-100 text-rosa-600 px-4 py-1.5 rounded-full text-sm font-medium font-inter mb-4">
            Lo que creamos
          </span>
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-taupe mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-taupe/60 text-lg font-inter max-w-xl mx-auto">
            Cada pieza es única, diseñada especialmente para ti con amor y dedicación
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICIOS.map((servicio) => {
            const colors = colorMap[servicio.color] || colorMap.rosa;
            return (
              <div
                key={servicio.id}
                className="group bg-white rounded-3xl p-7 border border-rosa-100/50 hover:border-rosa-200 hover:shadow-xl hover:shadow-rosa-100/50 hover:-translate-y-1 transition-all duration-300 cursor-default relative"
              >
                {/* Badge */}
                {servicio.badge && (
                  <div className={`absolute top-4 right-4 text-xs px-3 py-1 rounded-full font-medium font-inter ${colors.badge}`}>
                    {servicio.badge}
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 ${colors.icon} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {servicio.icon}
                </div>

                {/* Content */}
                <h3 className="font-playfair font-bold text-xl text-taupe mb-3">
                  {servicio.titulo}
                </h3>
                <p className="text-taupe/60 text-sm leading-relaxed font-inter">
                  {servicio.descripcion}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div className="mt-16 bg-white rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { numero: "200+", label: "Clientas felices" },
            { numero: "100%", label: "Personalizable" },
            { numero: "3-5 días", label: "Entrega rápida" },
            { numero: "5 ⭐", label: "Calificación" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-playfair font-bold text-3xl text-rosa-500 mb-1">{stat.numero}</p>
              <p className="text-taupe/60 text-sm font-inter">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
