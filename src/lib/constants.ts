export const SITE_CONFIG = {
  name: "kaarito",
  domain: "kaarito.co",
  tagline: "Creaciones con amor",
  fullTagline: "Creaciones personalizadas con Cricut para momentos especiales",
  email: "hola@kaarito.co",
  whatsapp: "573001234567",
  whatsappMessage: "Hola Kaarito! Me interesa hacer un pedido personalizado",
  instagram: "@kaarito.co",
  instagramUrl: "https://instagram.com/kaarito.co",
  tiktokUrl: "https://tiktok.com/@kaarito.co",
  location: "Colombia",
};

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Galería", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export const WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
