// =====================================================================
//  CONFIGURACIÓN DE NEGOCIO — edita SOLO este archivo para monetizar
// =====================================================================
window.MA_CONFIG = {
  brand: "Herramientas Rápidas",
  siteUrl: "https://tu-dominio.com",        // pon aquí tu dominio cuando lo publiques

  // ---- Versión Pro (pago único) ----
  proPrice: "4,99 €",
  // Enlace de pago (Stripe Payment Link, Lemon Squeezy, Gumroad...). Ej: "https://buy.stripe.com/xxxx"
  payLink: "",
  // Email al que te escriben si aún no tienes enlace de pago
  contactEmail: "",
  // Hashes SHA-256 de los códigos Pro válidos. Genéralos con:  node tools/generar-codigos.mjs 50
  proCodeHashes: [
  ],

  // ---- Anuncios (Google AdSense) ----
  adsenseClient: "",   // "ca-pub-1234567890123456"
  adsenseSlot: "",     // id del bloque de anuncio

  // ---- Donaciones (Ko-fi, Buy Me a Coffee, PayPal.me) ----
  donateLink: ""
};
