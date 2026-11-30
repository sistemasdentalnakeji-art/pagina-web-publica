// Plantilla DN-RW v1 (28-11-2026): reporte diario de la página www.nakejidental.com.
// Adaptada del formato LD-RW v2 de Luminous Dental. Uso: editar CODE, FECHA y los datos de abajo; `node armar.cjs` genera reporte.html.
// Fotos: si existen img/<nombre>.jpg se ponen; si no, queda un marco vacío «FOTO POR AGREGAR» (las capturas antes/ahora van aparte).
// Texto de cada hoja: «Qué se cambió» y «Por qué» en 1–2 frases cortas. Cifras: solo las que salgan de git, QA o archivos; nada inventado.
const fs = require('fs');
const path = require('path');
const D = __dirname;
const CODE = 'DN-RW-2026-01', FECHA = '28 de noviembre de 2026';
const HECHO = 'Hecho';

const img = (n, pos) => (n && fs.existsSync(path.join(D, 'img', n + '.jpg')) ? `<img src="img/${n}.jpg" alt=""${pos ? ` style="height:100%;object-fit:cover;object-position:${pos}"` : ''}>` : '<div class="ph-empty">FOTO POR AGREGAR</div>');
const pill = (k) => `<span class="pill ${k}">${k === 'antes' ? 'ANTES' : 'AHORA'}</span>`;
const frame = (n, k, h, pos) => `<div class="frame"${h ? ` style="height:${h}in;overflow:hidden;border-radius:4px"` : ''}>${img(n, h && (pos || 'top'))}${pill(k)}</div>`;
const sechead = (t) => `<div class="sechead">${t}</div>`;
const kpis = (a) => `<div class="kpis">${a.map(([l, v, s]) => `<div class="kpi"><span class="kl">${l}</span><b>${v}</b>${s ? `<span class="ks">${s}</span>` : ''}</div>`).join('')}</div>`;
const head = (blue, black) => `<div class="phead"><h2 class="big"><span class="hb">${blue}</span><span class="vl"></span><span>${black}</span></h2></div>`;
const table = (cols, rows) => `<table class="dt"><tr><th>${cols[0]}</th><th class="a">${cols[1]}</th><th class="n">${cols[2]}</th></tr>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;

// datos de reporte (los mismos cuatro en cada hoja)
const PAG = (v, s) => ['Páginas', v, s];
const LANG = ['Idiomas', 'ES y EN', 'las dos versiones'];
const PROBADO = ['Probado en', '2 tamaños', 'PC 1440 y celular 375'];
const REV = ['Revisión', 'Typecheck y build', 'sin errores (30-11); QA sin correr'];

const pages = [];
let no = 0;
function change(c) {
  no++;
  const info = `<div class="info">
    <div class="eyebrow"><span class="no">${String(no).padStart(2, '0')}</span><span>${c.group}</span></div>
    <h2 class="title">${c.title}</h2>
    <div class="status done">${c.status || HECHO}</div>
    <div class="qp que"><h3>Qué se cambió</h3><p>${c.que}</p></div>
    <div class="qp why"><h3>Por qué</h3><p>${c.porque}</p></div>
    <div class="blk"><h3>Datos</h3>${kpis(c.kpis)}</div>
  </div>`;
  const cel = c.cel ? `<div class="celrow">${sechead('En celular')}<div class="celgrid">${c.cel.map((n, i) => frame(n, i ? 'ahora' : 'antes', c.celH || 2.5)).join('')}</div></div>` : (c.celNota ? `<p class="dnote">${c.celNota}</p>` : '');
  const ph = c.pcH || 2.5;
  const right = c.right || `<div class="shots">${sechead('En escritorio')}<div class="shot">${frame(c.foto && c.foto[0], 'antes', ph, c.pos)}</div><div class="shot">${frame(c.foto && c.foto[1], 'ahora', ph, c.pos)}</div>${cel}</div>`;
  pages.push({ title: c.title, group: c.group, kind: 'chg', html: `<div class="chg">${info}${right}</div>` });
}

// ---------- CAMBIOS DEL DÍA (28-11-2026, página Dental Nakeji; fuente: git diff contra el commit 4221b6a y docs/animaciones-quitadas.md) ----------
change({ group: 'Velocidad', title: 'Fondos de prismas quitados',
  que: 'Se quitó la red de puntos y líneas de colores que se movía a los lados de 6 secciones del inicio (solo se veía en computadora).',
  porque: 'Gastaba procesador sin aportar información; el sitio se sentía pesado.',
  kpis: [PAG('Inicio', '6 secciones, ES y EN'), LANG, PROBADO, REV],
  foto: ['antes-pc-prismas', 'ahora-pc-prismas'], pos: 'center', pcH: 2.9,
  celNota: 'En celular (menos de 960 px) los prismas ya no se mostraban, por eso esta hoja solo lleva fotos de computadora. Captura con movimiento normal: con «reducir movimiento» el fondo no se dibuja.' });

change({ group: 'Velocidad', title: 'Fibras de luz del héroe quitadas',
  que: 'La primera pantalla ya no lleva los hilos de luz animados detrás del título. Siguen en la página Nosotros.',
  porque: 'Eran la animación más costosa del inicio, sobre todo en celular.',
  kpis: [PAG('Inicio', 'solo el héroe'), LANG, PROBADO, REV],
  foto: ['antes-pc-heroe', 'ahora-pc-heroe'], cel: ['antes-cel-heroe', 'ahora-cel-heroe'], celH: 3.3 });

change({ group: 'Velocidad', title: 'Animaciones que se calman',
  que: 'El contorno luminoso, el brillo del título y del logo y el pulso del botón de WhatsApp se mueven unas veces y se quedan quietos. Las manchas de luz del fondo ya no se desplazan.',
  porque: 'Repetirlas sin fin mantenía al celular muy ocupado en la primera pantalla.',
  kpis: [PAG('Todo el sitio', 'botón y logo en todas'), LANG, PROBADO, REV],
  right: `<div class="shots">${sechead('Cuántas veces se mueven')}${table(['Animación', 'Antes', 'Ahora'], [
    ['Contorno luminoso (giro y respiro)', 'sin fin', '3 veces'],
    ['Brillo del título y del logo', 'sin fin', '2 veces'],
    ['Pulso del botón de WhatsApp', 'sin fin', '3 veces'],
    ['Manchas de luz del fondo', 'se movían (32 s)', 'quietas'],
    ['Burbujas del héroe', 'con desenfoque de vidrio', 'sin desenfoque'],
    ['Párrafo del héroe en computadora', 'con desenfoque', 'fundido y subida'],
  ])}<p class="dnote">Para que vuelvan a ser infinitas se cambia el número por «infinite». Detalle en docs/animaciones-quitadas.md.</p></div>` });

change({ group: 'Velocidad', title: 'Videos de testimonios con portada',
  que: 'Cada video muestra una portada y se descarga solo al darle play. Antes el navegador bajaba parte de los 5 videos al abrir la página.',
  porque: 'Los videos (2 a 4 MB cada uno) competían con la carga del inicio.',
  kpis: [PAG('Inicio', 'Testimonios'), LANG, ['Videos pedidos al abrir', '5 → 0', '13.6 MB declarados → 0; medido en servidor de pruebas'], REV],
  foto: ['antes-pc-testimonios', 'ahora-pc-testimonios'], cel: ['antes-cel-testimonios', 'ahora-cel-testimonios'], celH: 3.3,
  celNota: 'Las dos versiones se ven igual: la mejora está en lo que se descarga al abrir (ver Datos).' });

change({ group: 'Velocidad', title: 'Reseñas de Google al acercarse',
  que: 'Las reseñas se piden cuando la sección está a unos 800 px de la pantalla, no al abrir la página.',
  porque: 'Así la petición no compite con la carga del inicio. La sección se ve igual.',
  kpis: [PAG('Inicio', 'Reseñas'), LANG, PROBADO, REV],
  right: `<div class="shots">${sechead('Cómo cambia')}${table(['Momento', 'Antes', 'Ahora'], [
    ['Cuándo se piden las reseñas<small>medido al abrir /en/, 4 corridas en PC y celular</small>', 'entre 0.45 y 0.61 s de abrir', 'no se piden al abrir; salen al acercarse'],
    ['Si no hay conexión', 'se quedan los marcadores', 'igual'],
  ])}</div>` });

change({ group: 'Velocidad', title: 'Medidas de velocidad (celular)',
  que: 'Se abrió el Inicio en un celular simulado (375 px, procesador 4 veces más lento) y se midió la carga y los cuadros por segundo al bajar toda la página. Tres corridas por versión; se muestra la mediana y, entre paréntesis, el rango.',
  porque: 'Para comprobar con números, y no solo a ojo, si los cambios del día ayudan.',
  kpis: [['Corridas', '3 + 3', 'antes y ahora, intercaladas'], ['Celular', 'simulado', '375 px, CPU ×4'], ['Servidor', 'compilado', 'vite preview, sin internet'], ['Bajada', '8 s', '10 216 px de página'] ],
  right: `<div class="shots">${sechead('Inicio en celular · mediana (rango)')}${table(['Medida', 'Antes', 'Ahora'], [
    ['Cuadros por segundo al bajar<small>más es mejor; 60 es lo fluido</small>', '1.6 (1.5 a 1.8)', '59.4 (51.5 a 60.0)'],
    ['Cuadros trabados (más de 50 ms)<small>de los que se dibujaron al bajar</small>', '13 de 13 (13 a 15)', '0 de 476 (0 a 2)'],
    ['Tiempo bloqueado en los primeros 6 s<small>suma de tareas largas, menos es mejor</small>', '2 701 ms (2 068 a 3 060)', '680 ms (570 a 1 464)'],
    ['Carga completa (evento load)', '2.83 s (2.70 a 3.19)', '1.99 s (1.80 a 2.21)'],
    ['Primer contenido visible (FCP)', '0.91 s (0.68 a 2.55)', '0.79 s (0.74 a 0.93)'],
    ['Peticiones y KB al abrir<small>sube porque ahora se piden las 5 portadas</small>', '24 · 428 KB', '36 · 527 KB'],
  ])}<p class="dnote"><b>Cómo leerlo.</b> Las pruebas corrieron en una computadora con la tarjeta de video simulada por software, así que el WebGL de las fibras se ve mucho más lento que en un teléfono real: los cuadros por segundo «antes» exageran la diferencia. El tiempo bloqueado y la carga son más confiables. Falta repetir en un teléfono real. Datos: docs/reportes/plantilla-DN/medidas-perf.json.</p></div>` });

change({ group: 'Carga', title: 'Estilos de cada ruta en el HTML',
  que: 'El HTML de cada página ya trae el CSS propio de su ruta (por ejemplo el del blog) antes del script.',
  porque: 'Evita que la página se vea un momento sin estilo mientras llega el JavaScript.',
  kpis: [PAG('Páginas con CSS propio', 'blog y similares'), LANG, ['Archivo', 'prerender', 'scripts/prerender.mjs'], REV],
  right: `<div class="shots">${sechead('Sin foto')}<p class="dnote">Es un cambio interno: la página se ve igual, pero ya no parpadea sin estilo al cargar.</p></div>` });

change({ group: 'Pruebas', title: 'Pruebas esperan al inicio completo',
  que: 'Las pruebas de pantallas esperan a que las 8 secciones del inicio estén montadas antes de capturar o dar clic.',
  porque: 'En desarrollo las secciones llegan un momento después del héroe y las pruebas fallaban a medias.',
  kpis: [['Archivo', 'pantallas', 'tests/pantallas.spec.ts'], ['Secciones', '8', 'héroe + 7'], ['Para', 'Pruebas', 'no cambia el sitio'], REV],
  right: `<div class="shots">${sechead('Sin foto')}<p class="dnote">Solo toca las pruebas automáticas.</p></div>` });

// ---------- resumen ----------
const resumen = `<div class="sum">${head('Resumen', 'Lo que cambió el 28 de noviembre')}
  <div class="bigkpis">${[
    [pages.length - 1, 'cambios del día'], ['33', 'archivos tocados (contra el último commit)'], ['−323', 'líneas de código netas (+144 / −467)'],
    ['6', 'secciones sin prismas'], ['5', 'videos con portada'], ['13.6 MB', 'de video declarado que ya no se pide al abrir'], ['0', 'commits nuevos'], ['0', 'cambios publicados'],
  ].map(([v, l]) => `<div class="bk"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <div class="two tall">
    <div class="panel"><h3>Cambios por área</h3>
      <div class="lhead"><span>Qué cambió · en qué páginas</span><span class="lang es">ES</span><span class="lang en">EN</span></div>
      <div class="larea">Velocidad</div>
      <div class="lrow"><div><b>Prismas, fibras y animaciones calmadas</b><span>Inicio</span></div><em>1</em><em>1</em></div>
      <div class="lrow"><div><b>Videos con portada y reseñas diferidas</b><span>Inicio</span></div><em>1</em><em>1</em></div>
      <div class="lrow"><div><b>Botón de WhatsApp y logo</b><span>Todas las páginas</span></div><em>45</em><em>45</em></div>
      <p class="lnote">45 páginas por idioma, contadas en la compilación (npm run build).</p>
    </div>
    <div class="panel"><h3>Pruebas de QA</h3>
      <div class="agent"><div class="ah"><span class="an">QA</span><span class="at">Pendiente</span><span class="chip">Por correr</span></div><p>No se ha corrido QA formal sobre estos cambios. Sí hay capturas antes/ahora del Inicio (PC 1440 y celular 375), la medida de videos y reseñas al abrir y la medida de velocidad en celular simulado.</p></div>
      <div class="verdict"><b>Resultado general:</b> typecheck y build sin errores. En celular simulado: 1.6 → 59.4 cuadros por segundo al bajar y carga de 2.83 s → 1.99 s. Falta QA y probar en un teléfono real.</div>
    </div>
  </div></div>`;

// ---------- pendientes ----------
const pend = [
  ['1', 'Verificación', 'Alta', ['Correr QA (funcional y accesibilidad) sobre el inicio y las páginas con botón de WhatsApp.', 'Repetir la medida de fluidez en un teléfono real (la de este reporte usa tarjeta de video simulada y exagera la diferencia en cuadros por segundo).', 'Las hojas de animaciones calmadas, reseñas, estilos de ruta y pruebas no llevan foto: el cambio no se ve en una imagen fija.']],
  ['2', 'Publicación', 'Media', ['Commit y subida a la rama de versión solo cuando el dueño lo ordene.']],
  ['3', 'Contenido', 'Media', ['Documentos de Salud y Legal que bloquean publicar el video (ver pendientes del dueño).']],
];
const pendHtml = `<div class="sum">${head('Pendientes', 'Lo que falta')}
  <p class="lead">Pendientes de Jadro Montes (Sistemas), por tema y en orden de prioridad.</p>
  <div class="pend">${pend.map(([n, t, p, items]) => `<div class="pcard"><div class="ph"><span class="pn">${n}</span><h3>${t}</h3><span class="prio ${p === 'Alta' ? 'hi' : 'mid'}">Prioridad ${p.toLowerCase()}</span><span class="cnt">${items.length}</span></div><ul class="todo">${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="firmas">
    <div class="firma"><span class="fl">Elaboró</span><div class="fline"></div><b>Ing. Jadro Montes</b><span class="fr">Encargado del área tecnológica</span></div>
    <div class="firma"><span class="fl">Recibió</span><div class="fline"></div><b>Dirección</b></div>
  </div></div>`;

// ---------- armado ----------
const all = [{ title: 'Resumen del día', group: 'Resumen', kind: 'sum', html: resumen }, ...pages, { title: 'Pendientes', group: 'Pendientes', kind: 'sum', html: pendHtml }];
const TOTAL = all.length + 2;
const pageNo = (i) => i + 3;
const groups = [];
all.forEach((p, i) => { let g = groups.find((x) => x.g === p.group); if (!g) { g = { g: p.group, items: [] }; groups.push(g); } g.items.push({ t: p.title, n: pageNo(i) }); });
const indexHtml = `<div class="sum">${head('Contenido', 'Índice')}<div class="toc">${groups.map((g, gi) => `<div class="tg"><div class="tgh"><span class="tgn">${String(gi + 1).padStart(2, '0')}</span><span>${g.g}</span></div>${g.items.map((it) => `<div class="ti"><span class="tt">${it.t}</span><span class="dots"></span><span class="tn">${it.n}</span></div>`).join('')}</div>`).join('')}</div></div>`;

const rh = `<div class="rh"><b>${CODE}</b><span>Dental Nakeji · Tijuana, B.C.</span><span class="sep">|</span><span>IT · Páginas web</span><span class="sep">|</span><span>${FECHA}</span><span class="c">Confidencial</span></div>`;
const ft = (n, sec) => `<div class="ft"><span>Dirigido a Dirección &nbsp;|&nbsp; Elaboró Jadro Montes &nbsp;|&nbsp; Documento interno de uso exclusivo de la empresa</span><span><em>${sec}</em> &nbsp; HOJA ${n} DE ${TOTAL}</span></div>`;

const cover = `<section class="sheet cover">
  <div class="stamp">CONFIDENCIAL</div>
  <div class="logochip"><img class="logo" src="logo.webp" alt="Dental Nakeji"></div>
  <div class="mid"><div class="t1">Proyecto página web</div><h1>Dental Nakeji</h1><div class="rule"></div></div>
  <div class="fields">
    <div><span>Reporte</span><b>${CODE}</b></div>
    <div><span>Empresa</span><b>Dental Nakeji · Tijuana, B.C.</b></div>
    <div><span>Departamento</span><b>IT · Páginas web</b></div>
    <div><span>Dirigido a</span><b>Dirección</b></div>
    <div><span>Elaboró</span><b>Jadro Montes</b></div>
    <div><span>Fecha</span><b>${FECHA}</b></div>
  </div>
  <div class="conf"><span>Documento interno de uso exclusivo de la empresa</span>
  <p>Aviso de confidencialidad. Este documento es propiedad de Dental Nakeji y contiene información reservada. Queda prohibido copiarlo, distribuirlo o divulgarlo, en todo o en parte, sin autorización por escrito de la empresa. Si usted lo recibió por error, avise a quien se lo envió y elimínelo.</p></div>
</section>`;

const extra = `.logochip{align-self:flex-start;background:#fff;border-radius:10px;padding:10px 16px;margin-top:.1in}.logochip .logo{width:1.9in;margin:0;display:block}
.ph-empty{display:flex;align-items:center;justify-content:center;min-height:2.2in;border:1.5px dashed #b9c3d6;border-radius:4px;color:#8a95ab;font:700 9px/1 var(--ui);letter-spacing:.18em}`;
const css = fs.readFileSync(path.join(D, 'reporte.css'), 'utf8') + '\n' + extra;
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${CODE} · Reporte Dental Nakeji</title><style>${css}</style></head><body>
${cover}
<section class="sheet is-sum">${rh}<div class="body">${indexHtml}</div>${ft(2, 'Índice')}</section>
${all.map((p, i) => `<section class="sheet is-${p.kind}">${rh}<div class="body">${p.html}</div>${ft(pageNo(i), p.group)}</section>`).join('\n')}
</body></html>`;
fs.writeFileSync(path.join(D, 'reporte.html'), html);
console.log('hojas', TOTAL);
