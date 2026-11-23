// Núcleo compartido: cabecera, pie, anuncios, versión Pro, utilidades.
(function () {
  const C = window.MA_CONFIG || {};

  const CATS = ["PDF e imágenes", "Calculadoras laborales", "Negocio y finanzas", "Utilidades"];
  const APPS = [
    { cat: 0, slug: "pdf",          ico: "📑", name: "Unir y dividir PDF",          desc: "Une varios PDF, separa páginas, rota, reordena y elimina. Sin subir tus archivos." },
    { cat: 0, slug: "imagen-a-pdf", ico: "🗂", name: "Imagen a PDF",                desc: "Convierte fotos JPG o PNG en un único PDF. Ideal para escanear documentos con el móvil." },
    { cat: 0, slug: "imagenes",     ico: "🖼", name: "Compresor de imágenes",       desc: "Reduce el peso, cambia el tamaño y pasa a WebP/JPG sin subir nada a internet." },
    { cat: 0, slug: "qr",           ico: "▦",  name: "Generador de códigos QR",     desc: "QR para webs, WiFi, WhatsApp o vCard. Con colores, logo y descarga en PNG o SVG." },
    { cat: 1, slug: "sueldo-neto",  ico: "💶", name: "Sueldo neto España 2026",     desc: "Pasa tu salario de bruto a neto: retención de IRPF y Seguridad Social, en 12 o 14 pagas." },
    { cat: 1, slug: "finiquito",    ico: "📋", name: "Finiquito e indemnización",   desc: "Calcula tu finiquito y la indemnización por despido en España: vacaciones, pagas extra y días." },
    { cat: 1, slug: "aguinaldo",    ico: "🎁", name: "Aguinaldo México 2026",       desc: "Aguinaldo completo o proporcional, parte exenta, ISR y lo que recibes neto." },
    { cat: 1, slug: "liquidacion-colombia", ico: "💼", name: "Liquidación Colombia 2026", desc: "Cesantías, intereses, prima, vacaciones e indemnización con el salario mínimo 2026." },
    { cat: 2, slug: "facturas",     ico: "🧾", name: "Generador de facturas",       desc: "Crea facturas profesionales en PDF en 1 minuto. Con IVA, IRPF y tu logo." },
    { cat: 2, slug: "iva",          ico: "🧮", name: "Calculadora de IVA",          desc: "Añade o quita el IVA de un precio. España, México, Colombia, Argentina, Chile y más." },
    { cat: 2, slug: "margenes",     ico: "📈", name: "Calculadora de margen",       desc: "Precio de venta, margen, IVA y comisiones de Amazon, Etsy, Shopify o Mercado Libre." },
    { cat: 2, slug: "prestamos",    ico: "🏦", name: "Calculadora de préstamos",    desc: "Cuota mensual, intereses totales y tabla de amortización de hipotecas y préstamos." },
    { cat: 2, slug: "horas",        ico: "⏱", name: "Registro de horas",           desc: "Cronómetro por proyecto, horas facturables e importe a cobrar. Exporta a CSV." },
    { cat: 2, slug: "gastos",       ico: "💸", name: "Dividir gastos",              desc: "Reparte los gastos de un viaje o piso y calcula quién paga a quién con el mínimo de pagos." },
    { cat: 3, slug: "cv",           ico: "📄", name: "Creador de CV",               desc: "Currículum limpio y listo para imprimir o guardar en PDF." },
    { cat: 3, slug: "firma-email",  ico: "✉",  name: "Firma de email",              desc: "Firmas profesionales para Gmail y Outlook. Copiar y pegar." },
    { cat: 3, slug: "texto",        ico: "🔤", name: "Contador de palabras y SEO",  desc: "Palabras, caracteres, tiempo de lectura, densidad de palabras clave y vista previa en Google." },
    { cat: 3, slug: "conversor",    ico: "⇄",  name: "Conversor de unidades y divisas", desc: "Longitud, peso, temperatura, volumen, velocidad y monedas con el cambio del día." },
    { cat: 3, slug: "dias",         ico: "📅", name: "Calculadora de días",         desc: "Días entre dos fechas, días hábiles y sumar o restar días a una fecha." },
    { cat: 3, slug: "contrasenas",  ico: "🔐", name: "Generador de contraseñas",    desc: "Contraseñas seguras y frases fáciles de recordar. Comprueba lo fuerte que es la tuya." }
  ];

  // ---------- almacenamiento seguro ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ma:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("ma:" + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem("ma:" + k); } catch (e) {} }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  async function sha256(s) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  }

  function toast(msg, ms = 2200) {
    const t = el(`<div class="ma-toast" role="status">${esc(msg)}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  function download(name, data, type = "application/octet-stream") {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function toCSV(rows) {
    return "﻿" + rows.map(r => r.map(v => {
      const s = String(v ?? "");
      return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(";")).join("\n");
  }

  function money(n, cur = "EUR") {
    try { return new Intl.NumberFormat("es-ES", { style: "currency", currency: cur }).format(n || 0); }
    catch (e) { return (n || 0).toFixed(2) + " " + cur; }
  }
  // Fecha local YYYY-MM-DD (toISOString usa UTC y puede dar el día siguiente)
  function isoDate(d = new Date()) { const z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }
  function num(v) { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : 0; }

  // ---------- versión Pro ----------
  function isPro() { return store.get("pro", false) === true; }

  async function activate(code) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return false;
    const h = await sha256(clean);
    if ((C.proCodeHashes || []).includes(h)) { store.set("pro", true); return true; }
    return false;
  }

  function openPro(feature) {
    const buy = C.payLink
      ? `<a class="btn primary" href="${esc(C.payLink)}" target="_blank" rel="noopener">Comprar Pro · ${esc(C.proPrice)}</a>`
      : C.contactEmail
        ? `<a class="btn primary" href="mailto:${esc(C.contactEmail)}?subject=Quiero%20la%20versi%C3%B3n%20Pro">Comprar Pro · ${esc(C.proPrice)}</a>`
        : `<span class="muted small">El pago se activará muy pronto.</span>`;
    const m = el(`
      <div class="ma-modal" role="dialog" aria-modal="true">
        <div class="card stack">
          <h2>Desbloquea la versión Pro <span class="pro-tag">PRO</span></h2>
          ${feature ? `<p><strong>${esc(feature)}</strong> es una función Pro.</p>` : ""}
          <p class="muted">Un solo pago de <strong>${esc(C.proPrice)}</strong> desbloquea las funciones Pro en <strong>todas las herramientas</strong>, para siempre:</p>
          <ul>
            <li>Sin marca de agua en facturas, CV y firmas</li>
            <li>Exportar a CSV, SVG y ZIP</li>
            <li>Logo en facturas y códigos QR</li>
            <li>PDF e imágenes sin límite de archivos</li>
          </ul>
          <div class="row">${buy}</div>
          <div>
            <label for="ma-code">¿Ya tienes un código?</label>
            <div class="row"><input id="ma-code" class="grow" placeholder="XXXX-XXXX-XXXX" autocomplete="off"><button class="btn" id="ma-act">Activar</button></div>
          </div>
          <div class="row"><button class="btn ghost" id="ma-close">Ahora no</button></div>
        </div>
      </div>`);
    document.body.appendChild(m);
    const close = () => m.remove();
    m.addEventListener("click", e => { if (e.target === m) close(); });
    $("#ma-close", m).onclick = close;
    $("#ma-act", m).onclick = async () => {
      if (await activate($("#ma-code", m).value)) {
        close(); toast("¡Pro activado! Gracias por tu apoyo 🙌");
        document.dispatchEvent(new CustomEvent("ma:pro"));
        renderProButton();
      } else toast("Código no válido");
    };
    setTimeout(() => $("#ma-code", m).focus(), 50);
  }

  function requirePro(feature) { if (isPro()) return true; openPro(feature); return false; }

  function renderProButton() {
    const slot = $("#ma-pro-slot");
    if (!slot) return;
    slot.innerHTML = isPro()
      ? `<span class="pro-tag">PRO</span>`
      : `<button class="btn small pro" type="button">Hazte Pro</button>`;
    const b = $("button", slot); if (b) b.onclick = () => openPro();
  }

  // ---------- cabecera / pie / anuncios ----------
  function mount() {
    const body = document.body;
    const root = body.dataset.root || "../";
    const current = body.dataset.app || "";
    const app = APPS.find(a => a.slug === current);

    body.prepend(el(`
      <header class="ma-header"><div class="wrap">
        <a class="ma-brand" href="${root}"><i aria-hidden="true"></i><span class="ma-bname">${esc(C.brand || "Herramientas")}</span></a>
        ${app ? `<span class="ma-sep">/</span><span class="ma-apptitle">${esc(app.name)}</span>` : ""}
        <span class="ma-spacer"></span>
        <button class="btn small ghost ma-install" id="ma-install" type="button">Instalar</button>
        <span id="ma-pro-slot"></span>
      </div></header>`));

    if (C.adsenseClient) {
      const s = document.createElement("script");
      s.async = true; s.crossOrigin = "anonymous";
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(C.adsenseClient);
      document.head.appendChild(s);
    }
    const main = $("main");
    if (main && C.adsenseClient && !isPro()) {
      const ad = el(`<div class="ma-ad wrap no-print"><ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="${esc(C.adsenseClient)}" data-ad-slot="${esc(C.adsenseSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`);
      main.after(ad);
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    }

    // Herramientas relacionadas (misma categoría primero) + compartir
    if (main && app) {
      const rel = [...APPS.filter(a => a.cat === app.cat && a.slug !== current), ...APPS.filter(a => a.cat !== app.cat)].slice(0, 3);
      const url = location.origin + location.pathname, txt = `${app.name} gratis y sin registro: `;
      main.appendChild(el(`
        <section class="ma-related no-print">
          <h2>También te puede servir</h2>
          <div class="apps">${rel.map(a => `<a class="card app-card" href="${root}${a.slug}/"><div class="ico" aria-hidden="true">${a.ico}</div><h2>${esc(a.name)}</h2><p>${esc(a.desc)}</p></a>`).join("")}</div>
          <div class="ma-share">¿Te ha sido útil? Compártela:
            <a class="btn small" href="https://wa.me/?text=${encodeURIComponent(txt + url)}" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn small" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(txt)}&url=${encodeURIComponent(url)}" target="_blank" rel="noopener">X</a>
            <a class="btn small" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a>
            <button class="btn small" type="button" id="ma-copylink">Copiar enlace</button>
          </div>
        </section>`));
      $("#ma-copylink").onclick = () => navigator.clipboard.writeText(url).then(() => toast("Enlace copiado"), () => toast("No se pudo copiar"));
    }

    const others = APPS.filter(a => a.slug !== current)
      .map(a => `<a href="${root}${a.slug}/">${esc(a.name)}</a>`).join("");
    body.appendChild(el(`
      <footer class="ma-footer no-print"><div class="wrap">
        <div class="links">${others}</div>
        <p>Todo se procesa en tu navegador: tus datos no salen de tu dispositivo.
        ${C.donateLink ? ` · <a href="${esc(C.donateLink)}" target="_blank" rel="noopener">Invítame a un café ☕</a>` : ""}
        ${C.contactEmail ? ` · <a href="mailto:${esc(C.contactEmail)}">Contacto</a>` : ""}</p>
        <p>© ${new Date().getFullYear()} ${esc(C.brand || "")} · <a href="${root}privacidad/">Privacidad y cookies</a> · <a href="${root}aviso-legal/">Aviso legal</a></p>
      </div></footer>`));

    renderProButton();
    setupInstall();
    analytics();
  }

  // ---------- app instalable (PWA) ----------
  let deferredInstall = null;
  function setupInstall() {
    const b = $("#ma-install"); if (!b) return;
    window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; b.classList.add("show"); });
    b.onclick = async () => { if (!deferredInstall) return; deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; b.classList.remove("show"); };
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      const root = document.body.dataset.root || "../";
      navigator.serviceWorker.register(root + "sw.js").catch(() => {});
    }
  }

  // ---------- estadísticas sin cookies (GoatCounter, opcional) ----------
  function analytics() {
    if (!C.goatcounter || location.hostname === "localhost") return;
    const s = document.createElement("script");
    s.async = true; s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${C.goatcounter}.goatcounter.com/count`;
    document.head.appendChild(s);
  }

  // Activación por enlace: ?pro=CODIGO
  async function urlActivate() {
    const p = new URLSearchParams(location.search).get("pro");
    if (p && await activate(p)) {
      toast("¡Pro activado!");
      history.replaceState(null, "", location.pathname);
      document.dispatchEvent(new CustomEvent("ma:pro"));
      renderProButton();
    }
  }

  window.MA = { APPS, CATS, store, $, $$, el, esc, toast, download, toCSV, money, num, isoDate, isPro, requirePro, openPro, activate, config: C };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { mount(); urlActivate(); });
  else { mount(); urlActivate(); }
})();
