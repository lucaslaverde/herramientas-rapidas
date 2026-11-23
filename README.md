# Micro Apps — 20 herramientas online que generan ingresos

Sitio estático (HTML + JS, sin servidor ni base de datos). Alojarlo es **gratis** (Vercel, Netlify o Cloudflare Pages)
y todo se procesa en el navegador del usuario, así que no hay costes por usuario.

| # | App | Carpeta | Qué busca la gente en Google | Qué es Pro |
|---|-----|---------|------------------------------|------------|
| 1 | Generador de facturas | `facturas/` | "generador de facturas gratis", "factura autónomo pdf" | Sin marca de agua, logo |
| 2 | Generador de QR | `qr/` | "generar código qr", "qr wifi", "qr whatsapp" | Logo, SVG |
| 3 | Compresor de imágenes | `imagenes/` | "comprimir imagen", "convertir a webp" | Sin límite, ZIP |
| 4 | Firma de email | `firma-email/` | "firma gmail", "firma outlook profesional" | Sin "creada con" |
| 5 | Préstamos / hipotecas | `prestamos/` | "calculadora hipoteca", "cuota préstamo" | CSV |
| 6 | Creador de CV | `cv/` | "hacer curriculum gratis", "cv pdf" | Plantilla moderna, sin marca |
| 7 | Contador de palabras + SEO | `texto/` | "contador de palabras", "contar caracteres" | (gratis, vive de anuncios) |
| 8 | Dividir gastos | `gastos/` | "dividir gastos viaje", "quién debe a quién" | CSV |
| 9 | Calculadora de margen | `margenes/` | "calcular precio de venta", "margen de beneficio" | CSV |
| 10 | Registro de horas | `horas/` | "control de horas freelance", "time tracker" | CSV |
| 11 | Unir y dividir PDF | `pdf/` | "unir pdf", "dividir pdf", "rotar pdf" | Más de 3 PDF, separar en ZIP |
| 12 | Imagen a PDF | `imagen-a-pdf/` | "jpg a pdf", "convertir foto a pdf" | Más de 10 imágenes |
| 13 | Sueldo neto España 2026 | `sueldo-neto/` | "calculadora sueldo neto", "bruto a neto" | (anuncios) |
| 14 | Finiquito e indemnización | `finiquito/` | "calcular finiquito", "indemnización despido" | (anuncios) |
| 15 | Aguinaldo México 2026 | `aguinaldo/` | "calcular aguinaldo" (pico en nov–dic) | (anuncios) |
| 16 | Liquidación Colombia 2026 | `liquidacion-colombia/` | "liquidación laboral", "cesantías", "prima" | (anuncios) |
| 17 | Calculadora de IVA | `iva/` | "calcular iva", "quitar iva" | (anuncios) |
| 18 | Conversor de unidades y divisas | `conversor/` | "convertir euros a dólares", "km a millas" | (anuncios) |
| 19 | Calculadora de días | `dias/` | "días entre fechas", "días hábiles" | (anuncios) |
| 20 | Generador de contraseñas | `contrasenas/` | "generador de contraseñas" | (anuncios) |

**Actualizar cada año** (enero): parámetros fiscales en `sueldo-neto/` (escala de IRPF, Seguridad Social),
`aguinaldo/` (UMA y tabla de ISR) y `liquidacion-colombia/` (SMMLV y auxilio de transporte). El título "2026" posiciona bien en Google: cámbialo a "2027".

## Cómo gana dinero

1. **Pro (pago único de 4,99 €)**: desbloquea funciones Pro en todas las apps.
2. **Anuncios (AdSense)**: se muestran solo a usuarios gratis.
3. **Donaciones**: un enlace de Ko-fi o PayPal en el pie de página.

Todo se configura en **`shared/config.js`**. No hay que tocar nada más.

## Puesta en marcha (unos 30 minutos)

### 1. Publicar (gratis)
Opción más fácil, **sin instalar nada**: entra en https://app.netlify.com/drop y arrastra la carpeta `micro-apps`.
Al momento tendrás una URL pública.

Opción con terminal (Vercel):
```
cd C:\Users\PC\micro-apps
npx vercel login
npx vercel --prod
```

### 2. Poner la dirección real (obligatorio para el SEO)
Pon la dirección pública en `siteUrl` dentro de `shared/config.js` (al principio vale la gratuita `https://xxx.netlify.app`) y ejecuta:
```
node tools/seo.mjs
```
Así se actualizan las URL canónicas, la imagen para compartir, `sitemap.xml` y `robots.txt` de las 21 páginas. Vuelve a publicar.
Cuando ganes dinero, compra un dominio propio (≈10 €/año), conéctalo en Netlify (Domain settings → Add domain) y repite este paso.

### 2b. Datos legales y estadísticas (gratis)
- En `config.js` rellena `ownerName`, `contactEmail` y `ownerCountry`: aparecen en `/privacidad/` y `/aviso-legal/`. AdSense las exige.
  Son plantillas generales: revísalas si tienes empresa o dudas legales.
- Crea una cuenta gratis en https://www.goatcounter.com y pon tu código en `goatcounter`. Verás las visitas por herramienta, sin cookies.

### 3. Cobrar la versión Pro
1. Crea un producto de **4,99 €** en **Lemon Squeezy** o **Gumroad**. Ambos gestionan el IVA europeo por ti.
   Stripe Payment Links también sirve, pero el IVA lo tendrías que gestionar tú.
2. Genera códigos: `node tools/generar-codigos.mjs 100`
   - Los hashes se añaden solos a `shared/config.js`, y es seguro publicarlos.
   - Los códigos en texto quedan en `C:\Users\PC\micro-apps-CODIGOS-PRIVADOS.txt`, **fuera** del sitio. Nunca los publiques.
3. En Gumroad o Lemon Squeezy, entrega un código por compra. Gumroad: "Content", o un mensaje de agradecimiento con el código.
4. Pega el enlace de pago en `payLink` y vuelve a publicar.
5. (El código de prueba ya se eliminó: no hay ningún código Pro válido hasta que generes los tuyos.)

Atajo: si compartes `https://tu-dominio.com/?pro=CODIGO`, el Pro se activa con solo abrir el enlace.

> Límite honesto: como no hay servidor, una persona con conocimientos técnicos podría saltarse el Pro.
> Es lo normal en las herramientas de pago único de este tipo y, para empezar, compensa. Si las ventas despegan,
> el siguiente paso es validar las licencias con la API de Lemon Squeezy desde una función serverless.

### 4. Anuncios
Cuando el sitio tenga algo de tráfico, solicita **Google AdSense**. Después pon `adsenseClient` y `adsenseSlot` en `config.js`.
Para las visitas de Europa, Google exige un aviso de consentimiento certificado: actívalo gratis en AdSense → Privacidad y mensajes → RGPD.

## Qué incluye cada página (SEO y conversión)
- Preguntas frecuentes visibles con datos estructurados (FAQPage), que pueden aparecer desplegadas en Google.
- Datos estructurados WebApplication, URL canónica, Open Graph e imagen `og.png` para que se vea bien al compartir.
- «También te puede servir»: 3 herramientas relacionadas y botones para compartir (WhatsApp, X, Facebook).
- App instalable (manifest y service worker) que funciona sin conexión.

### 5. Conseguir tráfico (aquí está el dinero)
- Da de alta el sitio en **Google Search Console** y envía `sitemap.xml` (cambia antes `tu-dominio.com` por tu dominio).
- Cada app tiene ya su título y su descripción pensados para lo que busca la gente.
- Publica cada herramienta en Reddit (r/autonomos, r/spain, r/emprendedores), en grupos de Facebook de autónomos, en Product Hunt y en foros.
- Las apps de gastos y QR se comparten solas: cada enlace o QR compartido lleva a gente nueva al sitio.

## Probar en local
```
cd C:\Users\PC\micro-apps
python -m http.server 8080
```
Abre http://localhost:8080
