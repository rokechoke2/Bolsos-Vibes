import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://bolsos-vibes.com",
    defaultLocale: "es",
  },
  business: {
    name: "Bolsos Vibes",
    legalName: "Bolsos Vibes",
    logoText: "Bolsos Vibes",
    logo: "/logo.jpg",
    phone: "+57 321 436 4089",
    whatsapp: "573214364089",
    instagram: "bolsos_vibes",
    hours: {
      es: "Pedidos y consultas por WhatsApp",
      en: "Orders and inquiries via WhatsApp",
    },
  },
  brand: {
    headingFont: "Playfair Display",
    bodyFont: "Jost",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Estilo · Elegancia · Actitud",
      en: "Style · Elegance · Attitude",
    },
    title: {
      es: "Elegancia y actitud en cada bolso",
      en: "Elegance and attitude in every bag",
    },
    subtitle: {
      es: "Carteras, bolsos y mochilas elegidos para que tu look hable por vos. Encuentra tu próximo favorito y pídelo por WhatsApp.",
      en: "Handbags and backpacks chosen so your look speaks for you. Find your next favorite and order it on WhatsApp.",
    },
    ctaText: {
      es: "Pide el tuyo",
      en: "Get yours",
    },
    backgroundImage: "/nosotros.webp",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Colección",
      en: "Collection",
    },
    subtitle: {
      es: "Piezas seleccionadas que combinan diseño, calidad y ese toque que marca la diferencia.",
      en: "Curated pieces that blend design, quality and that little touch that sets you apart.",
    },
    items: [
      {
        name: { es: "Bandolera Acolchada", en: "Quilted Crossbody" },
        slug: "bandolera-acolchada",
        description: {
          es: "Bandolera acolchada en tono crema con monedero a juego y correa removible. Compacta, práctica y siempre elegante.",
          en: "Cream quilted crossbody with a matching coin purse and removable strap. Compact, practical and always elegant.",
        },
        image: "/productos/bandolera-acolchada.webp",
      },
      {
        name: { es: "Bolso Black Fashion", en: "Black Fashion Bag" },
        slug: "bolso-black-fashion",
        description: {
          es: "Bolso estructurado en negro con textura sofisticada y dije decorativo. El acompañante perfecto para el día y la noche.",
          en: "Structured black bag with a sophisticated texture and a decorative charm. The perfect companion for day and night.",
        },
        image: "/productos/bolso-black-fashion.webp",
      },
      {
        name: { es: "Mini Bolso Perlas", en: "Pearl Mini Bag" },
        slug: "mini-bolso-perlas",
        description: {
          es: "Mini bolso tweed con manija de perlas, cadena dorada y detalles brillantes. Pura delicadeza para ocasiones especiales.",
          en: "Tweed mini bag with a pearl handle, gold chain and sparkling details. Pure delicacy for special occasions.",
        },
        image: "/productos/mini-bolso-perlas.webp",
      },
      {
        name: { es: "Mochila Yandibag", en: "Yandibag Backpack" },
        slug: "mochila-yandibag",
        description: {
          es: "Mochila amplia y resistente con múltiples compartimentos. Pensada para el día a día sin resignar estilo.",
          en: "Spacious, sturdy backpack with multiple compartments. Made for everyday life without giving up style.",
        },
        image: "/productos/mochila-yandibag.webp",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Nuestra historia",
      en: "Our story",
    },
    title: {
      es: "Bolsos que cuentan tu estilo",
      en: "Bags that tell your style",
    },
    body: {
      es: [
        "Bolsos Vibes nació del amor por los detalles y por esos accesorios que transforman un look completo. Seleccionamos cada cartera, bolso y mochila pensando en mujeres que quieren verse y sentirse bien todos los días.",
        "Más que vender bolsos, queremos acompañar tu estilo. Elegimos materiales de calidad, diseños actuales y piezas con personalidad, para que cada una sume elegancia y actitud a lo que ya sos.",
      ],
      en: [
        "Bolsos Vibes was born from a love for detail and for those accessories that complete a whole look. We hand-pick every handbag and backpack with women who want to look and feel great every day in mind.",
        "More than selling bags, we want to support your style. We choose quality materials, current designs and pieces with personality, so each one adds elegance and attitude to who you already are.",
      ],
    },
    highlights: [
      { value: "Estilo", label: { es: "En cada pieza", en: "In every piece" } },
      { value: "Calidad", label: { es: "Materiales elegidos", en: "Chosen materials" } },
      { value: "Actitud", label: { es: "Que te define", en: "That defines you" } },
    ],
    image: "/productos/mini-bolso-perlas.webp",
  },
  contact: {
    title: {
      es: "Pide tu bolso",
      en: "Order your bag",
    },
    subtitle: {
      es: "Escríbenos por WhatsApp y coordinamos tu pedido al instante.",
      en: "Message us on WhatsApp and we'll arrange your order right away.",
    },
    whatsappMessage: {
      es: "¡Hola Bolsos Vibes! Quiero hacer un pedido.",
      en: "Hi Bolsos Vibes! I'd like to place an order.",
    },
  },
  seo: {
    title: {
      es: "Bolsos Vibes — Carteras, bolsos y mochilas con estilo",
      en: "Bolsos Vibes — Stylish handbags and backpacks",
    },
    description: {
      es: "Carteras, bolsos y mochilas que combinan elegancia y actitud. Descubre tu próximo favorito y pídelo por WhatsApp en Bolsos Vibes.",
      en: "Handbags and backpacks that blend elegance and attitude. Discover your next favorite and order it on WhatsApp at Bolsos Vibes.",
    },
    keywords: [
      "bolsos",
      "carteras",
      "mochilas",
      "accesorios de moda",
      "bolsos elegantes",
      "Bolsos Vibes",
    ],
    ogImage: "/nosotros.webp",
  },
};
