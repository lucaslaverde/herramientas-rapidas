// Inserta en cada app: etiquetas SEO (canonical, Open Graph), datos estructurados (JSON-LD) y preguntas frecuentes.
// Uso:  node tools/seo.mjs            (usa siteUrl de shared/config.js)
// Es idempotente: vuelve a ejecutarlo siempre que cambies el dominio o el texto.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = readFileSync(join(ROOT, "shared", "config.js"), "utf8");
const SITE = (cfg.match(/siteUrl:\s*"([^"]+)"/) || [])[1].replace(/\/$/, "");
const BRAND = (cfg.match(/brand:\s*"([^"]+)"/) || [])[1];

const FAQ = {
  "": [
    ["¿Las herramientas son gratis?", "Sí. Todas se pueden usar gratis y sin registrarse. Hay una versión Pro de pago único que quita marcas de agua y añade exportaciones, pero no es obligatoria."],
    ["¿Mis archivos se suben a algún servidor?", "No. Todo se procesa dentro de tu navegador: tus PDF, fotos y datos no salen de tu dispositivo."],
    ["¿Funcionan en el móvil?", "Sí. Están pensadas para móvil y ordenador, y puedes instalarlas en la pantalla de inicio para usarlas como una app."]
  ],
  "pdf": [
    ["¿Cómo uno varios PDF en uno?", "Arrastra tus PDF a la zona de carga, ordena las páginas arrastrándolas y pulsa «Descargar PDF». Obtendrás un único archivo con todas las páginas en el orden elegido."],
    ["¿Cómo extraigo solo algunas páginas?", "Escribe las páginas que quieres en el campo de extraer, por ejemplo «1-3, 5», y pulsa «Extraer páginas». Se descargará un PDF solo con esas páginas."],
    ["¿Es seguro? ¿Se suben mis documentos?", "Es totalmente privado: el PDF se procesa en tu navegador y nunca se envía a ningún servidor. Por eso también funciona sin conexión."],
    ["¿Puedo girar una página que está al revés?", "Sí. Pulsa el botón ⟳ de la página para girarla 90° cada vez. El giro se guarda en el PDF que descargas."]
  ],
  "imagen-a-pdf": [
    ["¿Cómo convierto una foto en PDF?", "Arrastra o elige tus fotos, ordénalas con las flechas y pulsa «Crear PDF». Cada imagen será una página del documento."],
    ["¿Puedo juntar varias fotos en un solo PDF?", "Sí, todas las imágenes que añadas se unen en un único PDF, en el orden que elijas."],
    ["¿Qué tamaño de página uso para imprimir?", "A4 en Europa y Latinoamérica, y Carta en EE. UU. y México. Con «Igual que la imagen» cada página tendrá el tamaño de la foto."]
  ],
  "imagenes": [
    ["¿Cuánto se reduce el peso de una imagen?", "Normalmente entre un 50 % y un 90 %, según la foto, el formato y la calidad elegida. WebP es el formato que más reduce."],
    ["¿Pierden calidad las fotos?", "Con calidad del 75 % al 85 % la diferencia casi no se nota a simple vista y el ahorro de peso es enorme."],
    ["¿Qué formato es mejor para mi web?", "WebP: pesa menos que JPG y PNG y lo admiten todos los navegadores actuales."]
  ],
  "qr": [
    ["¿Los códigos QR caducan?", "No. Son QR estáticos: la información va dentro del propio código, así que funcionan para siempre y no dependen de ningún servicio."],
    ["¿Cómo hago un QR para el WiFi?", "Elige la pestaña WiFi, escribe el nombre de la red y la contraseña. Al escanearlo, el móvil se conecta sin teclear nada."],
    ["¿Puedo usar el QR en productos que vendo?", "Sí, puedes usar los QR que generes para lo que quieras, incluido el uso comercial, sin atribución."]
  ],
  "sueldo-neto": [
    ["¿Cómo se pasa de sueldo bruto a neto?", "Al bruto se le resta la cotización a la Seguridad Social (un 6,50 % con contrato indefinido en 2026) y la retención de IRPF, que depende de tu salario y tu situación familiar."],
    ["¿Cuánto es 30.000 € brutos en neto?", "Con 30.000 € brutos anuales, soltero y sin hijos, el neto es de unos 23.124 € al año: unos 1.928 € al mes en 12 pagas o 1.628 € en 14 pagas (con 2 pagas extra de unos 1.791 €)."],
    ["¿Es mejor cobrar en 12 o en 14 pagas?", "Cobras lo mismo al año. En 14 pagas la nómina mensual es menor, pero recibes dos pagas extra, normalmente en junio y diciembre."],
    ["¿Por qué me retienen menos IRPF con hijos?", "Los hijos aumentan el mínimo personal y familiar, que es la parte de tus ingresos que no tributa. Por eso la retención baja."]
  ],
  "finiquito": [
    ["¿Qué incluye el finiquito?", "Los días trabajados del último mes que aún no has cobrado, las vacaciones generadas y no disfrutadas y la parte proporcional de las pagas extra."],
    ["¿Cuánto es la indemnización por despido improcedente?", "33 días de salario por año trabajado, con un máximo de 24 mensualidades. Si empezaste antes del 12 de febrero de 2012, ese periodo cuenta a 45 días por año."],
    ["¿Me corresponde indemnización si me voy yo?", "No. Si es baja voluntaria solo cobras el finiquito. Con un despido objetivo la indemnización es de 20 días por año, y al terminar un contrato temporal, de 12 días por año."],
    ["¿La indemnización paga IRPF?", "La indemnización legal por despido está exenta de IRPF dentro de los límites legales. El finiquito sí tributa como una nómina."]
  ],
  "aguinaldo": [
    ["¿Cuánto me toca de aguinaldo?", "Como mínimo, 15 días de salario si trabajaste todo el año (art. 87 de la Ley Federal del Trabajo). Si trabajaste menos, te toca la parte proporcional."],
    ["¿Cuándo se paga el aguinaldo?", "Antes del 20 de diciembre."],
    ["¿El aguinaldo paga ISR?", "Solo la parte que supera 30 UMA, es decir, $3,519.30 en 2026. Lo que está por debajo de ese límite está exento."],
    ["¿Cómo se calcula el aguinaldo proporcional?", "Salario diario × días de aguinaldo × días trabajados ÷ 365. Por ejemplo, con $500 diarios y 6 meses trabajados te tocan unos $3,750."]
  ],
  "liquidacion-colombia": [
    ["¿Qué incluye la liquidación laboral en Colombia?", "Cesantías, intereses sobre las cesantías (12 % anual), prima de servicios, vacaciones pendientes y, si te despiden sin justa causa, la indemnización."],
    ["¿Cuál es el salario mínimo en 2026?", "$1.750.905 al mes, más $249.095 de auxilio de transporte para quienes ganan hasta 2 salarios mínimos."],
    ["¿Cómo se calculan las cesantías?", "(Salario + auxilio de transporte) × días trabajados ÷ 360. Los intereses son las cesantías × días × 12 % ÷ 360."],
    ["¿Cuánto es la indemnización por despido sin justa causa?", "En un contrato indefinido con salario menor de 10 SMMLV: 30 días de salario por el primer año y 20 días por cada año adicional, de forma proporcional."]
  ],
  "facturas": [
    ["¿Qué datos debe llevar una factura?", "Número de factura, fecha, tus datos y NIF, los datos del cliente, la descripción de los servicios o productos, la base imponible, el IVA aplicado y el total."],
    ["¿Qué retención de IRPF pongo como autónomo?", "En España, lo normal es el 15 %, o el 7 % durante los tres primeros años de actividad. Solo se aplica cuando facturas a empresas o a otros autónomos."],
    ["¿Cómo guardo la factura en PDF?", "Pulsa «Descargar PDF» y, en el diálogo de impresión, elige «Guardar como PDF»."]
  ],
  "iva": [
    ["¿Cómo se calcula el IVA de un precio?", "Multiplica el precio sin IVA por el tipo. Por ejemplo, 100 € × 21 % = 21 € de IVA, así que el total es de 121 €."],
    ["¿Cómo se quita el IVA de un precio?", "Divide el precio con IVA entre 1 más el tipo. Por ejemplo, 121 € ÷ 1,21 = 100 € de base imponible."],
    ["¿Cuál es el IVA en México, Colombia y Argentina?", "En México es del 16 % (8 % en la zona fronteriza), en Colombia del 19 % y en Argentina del 21 %."]
  ],
  "margenes": [
    ["¿Qué diferencia hay entre margen y markup?", "El margen es el beneficio dividido entre el precio de venta. El markup es el beneficio dividido entre el coste. Un markup del 100 % equivale a un margen del 50 %."],
    ["¿Cómo calculo el precio de venta?", "Suma todos tus costes (producto, envío, publicidad y comisiones) y aplica el margen que quieres sobre el precio sin IVA. La calculadora lo hace por ti."],
    ["¿Cuánto cobra Amazon de comisión?", "Depende de la categoría, pero suele rondar el 15 % del precio de venta, sin contar el envío por FBA."]
  ],
  "prestamos": [
    ["¿Cómo se calcula la cuota de una hipoteca?", "Con el sistema francés: la cuota es fija y se calcula a partir del importe, el interés y el plazo. Al principio se pagan más intereses y al final, más capital."],
    ["¿Merece la pena amortizar anticipadamente?", "Normalmente sí: cada euro que adelantas ahorra intereses. Usa el campo de aportación extra para ver cuánto ahorras y cuánto antes terminas."],
    ["¿Qué es la tabla de amortización?", "Es el desglose de cada cuota: qué parte son intereses, qué parte capital y cuánto te queda por pagar."]
  ],
  "horas": [
    ["¿Dónde se guardan mis horas?", "En tu navegador, en este dispositivo. No se envían a ningún servidor. Puedes exportarlas a CSV para guardarlas o abrirlas en Excel."],
    ["¿Sigue contando si cierro la página?", "Sí. El cronómetro guarda la hora de inicio, así que al volver sigue en marcha."],
    ["¿Cómo calculo lo que tengo que cobrar?", "Pon tu tarifa por hora en cada proyecto: el resumen te muestra las horas y el importe a facturar por periodo."]
  ],
  "gastos": [
    ["¿Cómo se reparten los gastos entre amigos?", "Apunta cada gasto, quién lo pagó y entre quién se reparte. La app calcula cuánto debe cada uno y las transferencias mínimas para quedar en paz."],
    ["¿Los demás necesitan instalar algo?", "No. Pulsa «Compartir enlace» o «Enviar por WhatsApp» y cualquiera podrá ver el reparto desde el navegador."],
    ["¿Puedo repartir un gasto solo entre algunos?", "Sí. Al añadir el gasto, desmarca a quienes no participan."]
  ],
  "cv": [
    ["¿Qué debe incluir un buen currículum?", "Tus datos de contacto, un perfil breve, tu experiencia con logros concretos, tu formación, tus habilidades y tus idiomas. Lo ideal es que ocupe una o dos páginas."],
    ["¿Este CV pasa los filtros ATS?", "Sí. Usa texto real (no imágenes) y una estructura sencilla que los programas de selección leen bien."],
    ["¿Cómo lo descargo en PDF?", "Pulsa «Descargar PDF» y elige «Guardar como PDF» en el diálogo de impresión."]
  ],
  "firma-email": [
    ["¿Cómo pongo la firma en Gmail?", "Pulsa «Copiar firma» y ve a Configuración → Ver todos los ajustes → General → Firma. Crea una nueva y pega con Ctrl+V."],
    ["¿Funciona en Outlook?", "Sí. Ve a Configuración → Correo → Redactar y responder → Firma de correo electrónico y pega la firma."],
    ["¿Por qué no se ve mi foto?", "La foto tiene que estar publicada en internet (por ejemplo en tu web o en LinkedIn). Pega su dirección en el campo de foto."]
  ],
  "texto": [
    ["¿Cuántas palabras debe tener un artículo para SEO?", "No hay un número fijo, pero los artículos que responden bien a la búsqueda suelen tener entre 800 y 2.000 palabras."],
    ["¿Cuántos caracteres debe tener un título SEO?", "Entre 30 y 60 caracteres, y la meta descripción entre 70 y 160, para que Google no los corte."],
    ["¿Cómo se calcula el tiempo de lectura?", "Dividimos el número de palabras entre 230, la velocidad media de lectura en español."]
  ],
  "conversor": [
    ["¿De dónde salen los tipos de cambio?", "De una fuente de datos de divisas que se actualiza cada día. Son orientativos: tu banco aplicará su propio cambio y sus comisiones."],
    ["¿Cuántas millas es un kilómetro?", "1 km equivale a 0,621371 millas, y 1 milla a 1,609344 km."],
    ["¿Cómo paso de grados Celsius a Fahrenheit?", "Multiplica por 9/5 y suma 32. Por ejemplo, 100 °C = 212 °F."]
  ],
  "dias": [
    ["¿Cuántos días hábiles tiene un mes?", "Normalmente entre 20 y 23, según los fines de semana y los festivos de ese mes."],
    ["¿Se cuenta el primer día?", "Por defecto contamos los días que pasan entre las dos fechas. Marca «Incluir el último día» si quieres contar las dos fechas."],
    ["¿Qué festivos se tienen en cuenta?", "Los nacionales de España (incluido Viernes Santo) o los oficiales de México. Puedes añadir festivos locales o autonómicos a mano."]
  ],
  "contrasenas": [
    ["¿Cómo debe ser una contraseña segura?", "Larga (16 caracteres o más), aleatoria y distinta para cada sitio. Lo mejor es usar un gestor de contraseñas."],
    ["¿Es seguro generar contraseñas aquí?", "Sí. Se generan en tu dispositivo con el generador criptográfico del navegador y nunca se envían ni se guardan."],
    ["¿Qué es una frase de contraseña?", "Varias palabras al azar unidas, como «Faro-Tigre-Nube-Mango-Sal42». Es fácil de recordar y muy difícil de adivinar."]
  ]
};

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
let n = 0;
for (const [slug, faq] of Object.entries(FAQ)) {
  const file = join(ROOT, slug, "index.html");
  if (!existsSync(file)) { console.warn("No existe", file); continue; }
  let html = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const title = html.match(/<title>([^<]*)<\/title>/)[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1];
  const url = `${SITE}/${slug ? slug + "/" : ""}`;
  const img = `${SITE}/og.png`;

  const head = `<!--seo:head-->
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:locale" content="es_ES">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#4f46e5">
<link rel="manifest" href="${slug ? "../" : ""}manifest.webmanifest">
<link rel="apple-touch-icon" href="${slug ? "../" : ""}icon-192.png">
<script type="application/ld+json">${JSON.stringify(slug ? {
    "@context": "https://schema.org", "@type": "WebApplication", name: title, url, description: desc,
    applicationCategory: "UtilitiesApplication", operatingSystem: "Web", inLanguage: "es",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }
  } : { "@context": "https://schema.org", "@type": "WebSite", name: BRAND, url, inLanguage: "es" })}</script>
<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  })}</script>
<!--/seo:head-->`;

  const body = `<!--seo:faq-->
  <section class="faq no-print" aria-labelledby="faq-t">
    <h2 id="faq-t">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `    <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
  </section>
<!--/seo:faq-->`;

  html = html.replace(/<!--seo:head-->[\s\S]*?<!--\/seo:head-->\n?/, "").replace(/\n?<!--seo:faq-->[\s\S]*?<!--\/seo:faq-->/, "");
  html = html.replace("</head>", head + "\n</head>");
  html = html.replace(/\n<\/main>/, "\n" + body + "\n</main>");
  writeFileSync(file, html);
  n++;
}

// sitemap con la fecha de hoy
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(FAQ).map(s => `  <url><loc>${SITE}/${s ? s + "/" : ""}</loc><lastmod>${today}</lastmod></url>`);
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
writeFileSync(join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /tools/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`✔ SEO aplicado a ${n} páginas con dominio ${SITE}`);
