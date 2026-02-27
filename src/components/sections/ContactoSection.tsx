"use client";

import { useState } from "react";
import { SITE_CONFIG, WHATSAPP_URL } from "@/lib/constants";

const TIPOS_PRODUCTO = [
  "Regalos Personalizados",
  "Decoración para Eventos",
  "Stickers y Etiquetas",
  "Cajas y Packaging",
  "Otro",
];

export default function ContactoSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    whatsapp: "",
    tipo: "",
    mensaje: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission (replace with actual Formspree endpoint)
    await new Promise((res) => setTimeout(res, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" className="bg-arena py-20 md:py-28 px-4 md:px-8 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-rosa-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-lavanda-100 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-rosa-100 text-rosa-600 px-4 py-1.5 rounded-full text-sm font-medium font-inter mb-4">
            ¿Lista para crear algo bonito?
          </span>
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-taupe mb-4">
            Haz tu Pedido Hoy
          </h2>
          <p className="text-taupe/60 text-lg font-inter max-w-xl mx-auto">
            Cuéntanos tu idea y en menos de 24 horas te enviamos una cotización sin compromiso
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-rosa-100">
                <div className="text-5xl mb-4">💝</div>
                <h3 className="font-playfair font-bold text-2xl text-taupe mb-2">
                  ¡Mensaje recibido!
                </h3>
                <p className="text-taupe/60 font-inter">
                  Te responderemos en menos de 24 horas. Mientras tanto, puedes escribirnos por WhatsApp.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium font-inter mt-6 transition-colors"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chatear por WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 border border-rosa-100/50 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-taupe/70 font-inter mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-xl border border-arena bg-crema text-taupe placeholder-taupe/30 font-inter text-sm focus:outline-none focus:border-rosa-300 focus:ring-2 focus:ring-rosa-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-taupe/70 font-inter mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-arena bg-crema text-taupe placeholder-taupe/30 font-inter text-sm focus:outline-none focus:border-rosa-300 focus:ring-2 focus:ring-rosa-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-taupe/70 font-inter mb-2">
                      WhatsApp / Teléfono
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+57 300 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-arena bg-crema text-taupe placeholder-taupe/30 font-inter text-sm focus:outline-none focus:border-rosa-300 focus:ring-2 focus:ring-rosa-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-taupe/70 font-inter mb-2">
                      Tipo de producto
                    </label>
                    <select
                      name="tipo"
                      value={formData.tipo}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-arena bg-crema text-taupe font-inter text-sm focus:outline-none focus:border-rosa-300 focus:ring-2 focus:ring-rosa-100 transition-all"
                    >
                      <option value="">Selecciona...</option>
                      {TIPOS_PRODUCTO.map((tipo) => (
                        <option key={tipo} value={tipo}>
                          {tipo}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-taupe/70 font-inter mb-2">
                    Cuéntanos más sobre tu idea...
                  </label>
                  <textarea
                    name="mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    placeholder="Describe lo que tienes en mente: colores, medidas, ocasión, cantidad..."
                    className="w-full px-4 py-3 rounded-xl border border-arena bg-crema text-taupe placeholder-taupe/30 font-inter text-sm focus:outline-none focus:border-rosa-300 focus:ring-2 focus:ring-rosa-100 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-rosa-500 hover:bg-rosa-600 disabled:bg-rosa-300 text-white py-4 rounded-full font-medium font-inter transition-all hover:shadow-lg hover:shadow-rosa-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <span>✨</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* WhatsApp CTA */}
            <div className="bg-green-50 border border-green-200 rounded-3xl p-6">
              <h3 className="font-playfair font-bold text-xl text-taupe mb-2">
                ¿Prefieres WhatsApp?
              </h3>
              <p className="text-taupe/60 text-sm font-inter mb-4">
                Respuesta inmediata, sin esperar. ¡Escríbenos ahora!
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium font-inter transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chatear por WhatsApp
              </a>
            </div>

            {/* Contact details */}
            <div className="bg-white rounded-3xl p-6 border border-rosa-100/50 space-y-4">
              <h3 className="font-playfair font-bold text-xl text-taupe">
                Información de contacto
              </h3>
              <div className="space-y-3 text-sm font-inter">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-taupe/60 hover:text-rosa-500 transition-colors"
                >
                  <span className="text-lg">📧</span>
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-taupe/60 hover:text-rosa-500 transition-colors"
                >
                  <span className="text-lg">📸</span>
                  {SITE_CONFIG.instagram}
                </a>
                <div className="flex items-center gap-3 text-taupe/60">
                  <span className="text-lg">⏰</span>
                  Lun – Sáb, 9am – 7pm
                </div>
                <div className="flex items-center gap-3 text-taupe/60">
                  <span className="text-lg">📍</span>
                  {SITE_CONFIG.location}
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="bg-rosa-50 rounded-3xl p-6 border border-rosa-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">⚡</span>
                <h4 className="font-playfair font-bold text-taupe">Respuesta rápida</h4>
              </div>
              <p className="text-taupe/60 text-sm font-inter">
                Respondemos todos los mensajes en menos de <strong className="text-rosa-500">24 horas</strong>. ¡Sin compromiso!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
