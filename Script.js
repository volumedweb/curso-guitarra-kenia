/* ==========================================================================
   SITE_DATA
   ----------------------------------------------------------------------
   Única fuente de verdad del contenido. Estructura:

   [
     {
       id: "slug-tema",           // único, se usa para anclas
       titulo: "Nombre del tema",
       descripcion: "opcional",
       subtemas: [
         {
           id: "slug-subtema",    // único dentro del tema
           titulo: "Nombre del subtema",

           // Formato simple (compatibilidad):
           parrafos: ["texto...", "texto..."],

           // Formato completo:
           bloques: [
             { tipo: "texto", texto: "..." },
             { tipo: "codigo", lenguaje: "python", codigo: "..." },
             { tipo: "formula", formula: "E = mc^2" },
             { tipo: "imagen", src: "url", alt: "...", pie: "opcional" },
             { tipo: "video", youtubeId: "XXXXXXXXXXX" },
             { tipo: "destacado", variante: "importante|definicion|ejemplo|atencion", titulo: "opcional", texto: "..." },
             { tipo: "tabla", encabezados: ["A","B"], filas: [["1","2"]] },
           ]
         }
       ]
     }
   ]
   ========================================================================== */

const SITE_DATA = [
  {
    id: "bienvenida",
    titulo: "Bienvenida",
    descripcion: "Tu punto de partida en el curso de guitarra para principiantes.",
    subtemas: [
      {
        id: "hola",
        titulo: "Bienvenido/a a tu curso de guitarra 🎸",
        parrafos: [
          "¡Bienvenido/a a tu curso de guitarra para principiantes! Este es tu archivo de estudio personal, donde vas a encontrar toda la teoría, ejercicios y videos organizados a medida que avanzás.",
          "No hace falta ningún conocimiento previo: vamos a ir paso a paso, desde conocer el instrumento hasta tocar tus primeras canciones. Usá el menú lateral para navegar entre los módulos y temas."
        ]
      }
    ]
  },
  {
    id: "modulo-1-fundamentos-y-preparacion",
    titulo: "Módulo 1: Fundamentos y Preparación",
    descripcion: "Conociendo el terreno.",
    subtemas: [
      {
        id: "conocimiento-del-instrumento",
        titulo: "Conocimiento del instrumento",
        bloques: [
          {
            tipo: "texto",
            texto: "Antes de intentar tocar tu primera canción o hacer sonar un acorde, es fundamental que te familiarices con tu nueva compañera: la guitarra. No necesitas saber de música todavía; solo necesitas entender cómo funciona la herramienta que tienes en las manos."
          },
          {
            tipo: "texto",
            texto: "Para hacerlo muy sencillo, imagina que la guitarra se divide igual que el cuerpo humano en tres partes principales:<br><br><strong>La Cabeza (o Clavijero):</strong> Es la parte superior. Aquí se enrollan las cuerdas y se encuentran las \"clavijas\", que son esas pequeñas perillas que giraremos más adelante para afinar el instrumento.<br><br><strong>El Cuello (o Mástil):</strong> Es la parte larga y delgada por donde paseará tu mano. Si te fijas bien, está dividido por unas barritas de metal llamadas trastes. Piensa en los trastes como si fueran los escalones de una escalera: cada vez que pisas la cuerda en un \"escalón\" diferente, el sonido cambia.<br><br><strong>El Cuerpo:</strong> Es la parte más grande. En una guitarra acústica, es una caja hueca de madera que sirve para atrapar el sonido de las cuerdas y hacerlo sonar fuerte (como un altavoz natural). En una guitarra eléctrica, el cuerpo es sólido y usa pastillas magnéticas (que funcionan como pequeños micrófonos) para enviar el sonido a un amplificador."
          },
          {
            tipo: "destacado",
            variante: "importante",
            titulo: "La regla de oro: tu postura",
            texto: "Conocer las partes es importante, pero el secreto para avanzar rápido y no abandonar en el intento es la <strong>ergonomía</strong>. Sostener la guitarra correctamente desde el primer minuto evita que te duelan la espalda, los hombros y las muñecas. La regla de oro es la relajación: la guitarra debe acomodarse de forma natural a tu cuerpo cuando te sientas, no debes encorvarte tú sobre ella. Si sientes tensión, estás haciendo un esfuerzo innecesario que frenará tu agilidad."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Tus Clases De Guitarra: \"Conoce tu guitarra: Postura y Anatomía\". Explica de manera detallada y visual la ergonomía correcta y cada componente esencial para evitar tensiones musculares desde el primer día."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "RH0UsIsUuFE"
          }
        ]
      },
      {
        id: "afinacion",
        titulo: "Afinación",
        bloques: [
          {
            tipo: "texto",
            texto: "Afinar tu guitarra es el paso más crítico antes de empezar a tocar, incluso más que saber poner los dedos. Imagina que las cuerdas son como cantantes en un coro; si una sola persona está desafinada, arruinará toda la canción por más que el resto lo haga perfecto."
          },
          {
            tipo: "texto",
            texto: "La guitarra tiene seis cuerdas. Desde la más gruesa (la que queda arriba cuando te la cuelgas) hasta la más fina (la de abajo), cada una debe producir una nota exacta al tocarla \"al aire\" (sin pisar ningún traste).<br><br>En esta etapa de formación, aprenderás dos métodos que se complementan perfectamente: cómo afinar de oído usando la relación entre las cuerdas y cómo usar un afinador digital."
          },
          {
            tipo: "texto",
            texto: "<strong>El afinador digital (o App):</strong> Es la mejor herramienta para un principiante. El afinador escucha el sonido de tu cuerda y, a través de una aguja o luces en la pantalla, te dice si el sonido está muy grave (flojo) o muy agudo (tenso). Tu trabajo es simplemente girar la clavija correspondiente poco a poco hasta que el indicador se ponga en el centro o en color verde.<br><br><strong>Afinación de oído:</strong> Este método es vital para desarrollar tu oído musical a largo plazo. Consiste en pisar una cuerda en un traste específico (generalmente el traste 5) para que suene exactamente igual que la cuerda que está justo debajo. Al comparar ambos sonidos, puedes ajustar la tensión de la cuerda libre hasta que las dos notas sean idénticas."
          },
          {
            tipo: "destacado",
            variante: "ejemplo",
            titulo: "Recomendación",
            texto: "Afiná siempre con tu aplicación o afinador digital primero, y luego hacé el ejercicio de oído para ir entrenando tu mente."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong> — video recomendado del canal Guitarraviva: \"Cómo afinar una guitarra perfectamente (Afinar de oído y con app)\". Ofrece un método dual que enseña a desarrollar el oído musical sin descartar la precisión necesaria del afinador digital, mostrando la pantalla paso a paso."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "zESwtSXND6k"
          }
        ]
      },
            {
        id: "lectura-basica",
        titulo: "Lectura básica",
        bloques: [
          {
            tipo: "texto",
            texto: "Cuando empezamos a tocar un instrumento, la idea de \"leer música\" puede asustar un poco. Solemos imaginar pentagramas complejos llenos de notas musicales que parecen un idioma alienígena. ¡Pero no te preocupes! En la guitarra moderna no necesitas leer partituras clásicas para aprender a tocar tus canciones favoritas."
          },
          {
            tipo: "texto",
            texto: "Existen dos herramientas visuales extremadamente fáciles que fueron creadas específicamente para la guitarra: los diagramas de acordes (chord boxes) y las tablaturas (TAB). Al aprender a interpretarlas, tendrás la capacidad de aprender canciones por tu cuenta propia."
          },
          {
            tipo: "texto",
            texto: "<strong>1. Los Diagramas de Acordes (Chord Boxes):</strong><br><br>Imagina que tomas tu guitarra y la pones frente a ti, mirando el mástil de frente. Un diagrama de acordes es exactamente eso: un dibujo o fotografía en papel de esa sección del mástil.<br><br>Las líneas verticales representan las 6 cuerdas de la guitarra. Las líneas horizontales representan los trastes (los espacios de metal). En este \"mapa\", verás puntos negros que te indican exactamente dónde debes poner tus dedos para hacer sonar un acorde. A menudo, estos puntos tienen números adentro para decirte qué dedo de la mano usar (1 para el índice, 2 para el medio, etc.)."
          },
          {
            tipo: "texto",
            texto: "<strong>2. Las Tablaturas (TAB):</strong><br><br>Si el diagrama de acordes es para posiciones fijas, la tablatura es para saber qué notas tocar de forma individual a lo largo del tiempo (como leer un libro de izquierda a derecha).<br><br>Verás 6 líneas horizontales que representan tus cuerdas. La línea de arriba es la cuerda más fina de tu guitarra, y la línea de abajo es la cuerda más gruesa. En lugar de notas musicales, sobre estas líneas verás números. Si ves un \"3\" en la línea superior, simplemente significa: \"pisa el traste número 3 en la cuerda más fina y tócala\". Así de simple."
          },
          {
            tipo: "texto",
            texto: "<strong>Material Audiovisual de Apoyo</strong>"
          },
          {
            tipo: "texto",
            texto: "Cómo leer tablaturas TAB — canal Tus Clases De Guitarra."
          },
          {
            tipo: "video",
            etiqueta: "Video complementario",
            youtubeId: "-tzSYdg7Ns8"
          },
          {
            tipo: "texto",
            texto: "Leer acordes y TABs fácilmente — canal Chachi Guitar. Su enfoque gráfico es ideal para principiantes absolutos, ayudando a visualizar rápidamente la relación espacial entre el papel y el mástil."
          },
          {
            tipo: "video",
            etiqueta: "Video guía",
            youtubeId: "4jZtdYVU6T8"
          },
          {
            tipo: "texto",
            texto: "Cómo leer diagramas de acordes — canal Guitarraviva."
          },
          {
            tipo: "video",
            etiqueta: "Video complementario",
            youtubeId: "Da_Ym1VvSH4"
          }
        ]
      }

    ]
  }
];
    
/* ==========================================================================
   Utilidades
   ========================================================================== */

function slugify(str) {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const DESTACADO_META = {
  importante: { label: "Importante", icono: "!" },
  definicion: { label: "Definición", icono: "D" },
  ejemplo: { label: "Ejemplo", icono: "E" },
  atencion: { label: "Atención", icono: "!" },
};

/* ==========================================================================
   Render: bloques individuales
   ========================================================================== */

function renderTexto(bloque) {
  // Permite fórmulas inline dentro del texto usando $...$ (las procesa KaTeX auto-render después)
  return `<div class="bloque bloque-texto"><p>${bloque.texto}</p></div>`;
}

function renderCodigo(bloque) {
  const lenguaje = bloque.lenguaje || "text";
  const codigoEscapado = escapeHtml(bloque.codigo || "");
  return `
    <div class="bloque bloque-codigo">
      <div class="codigo-header">${escapeHtml(lenguaje)}</div>
      <pre><code class="language-${escapeHtml(lenguaje)}">${codigoEscapado}</code></pre>
    </div>`;
}

function renderFormula(bloque) {
  // El contenido real lo pinta KaTeX después de insertar el HTML (ver renderMath)
  return `<div class="bloque bloque-formula" data-formula="${escapeHtml(bloque.formula || "")}"></div>`;
}

function renderImagen(bloque) {
  const pie = bloque.pie
    ? `<figcaption>${escapeHtml(bloque.pie)}</figcaption>`
    : "";
  return `
    <div class="bloque bloque-imagen">
      <figure>
        <img src="${escapeHtml(bloque.src)}" alt="${escapeHtml(bloque.alt || "")}" loading="lazy" />
        ${pie}
      </figure>
    </div>`;
}

function renderVideo(bloque) {
  const id = escapeHtml(bloque.youtubeId || "");
  const etiqueta = bloque.etiqueta
    ? `<div class="video-tag">${escapeHtml(bloque.etiqueta)}</div>`
    : "";
  return `
    <div class="bloque bloque-video">
      ${etiqueta}
      <div class="video-wrap">
        <iframe
          src="https://www.youtube.com/embed/${id}"
          title="Video de YouTube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </div>`;
}

function renderDestacado(bloque) {
  const variante = bloque.variante && DESTACADO_META[bloque.variante] ? bloque.variante : "importante";
  const meta = DESTACADO_META[variante];
  const label = bloque.titulo ? escapeHtml(bloque.titulo) : meta.label;
  return `
    <div class="bloque bloque-destacado variante-${variante}">
      <div class="destacado-icono">${meta.icono}</div>
      <div class="destacado-cuerpo">
        <span class="destacado-label">${label}</span>
        <div class="destacado-texto">${bloque.texto}</div>
      </div>
    </div>`;
}

function renderTabla(bloque) {
  const encabezados = (bloque.encabezados || [])
    .map((h) => `<th>${escapeHtml(h)}</th>`)
    .join("");
  const filas = (bloque.filas || [])
    .map((fila) => `<tr>${fila.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
    .join("");
  return `
    <div class="bloque bloque-tabla">
      <table class="tabla-datos">
        <thead><tr>${encabezados}</tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>`;
}

const RENDERERS = {
  texto: renderTexto,
  codigo: renderCodigo,
  formula: renderFormula,
  imagen: renderImagen,
  video: renderVideo,
  destacado: renderDestacado,
  tabla: renderTabla,
};

function renderBloque(bloque) {
  const fn = RENDERERS[bloque.tipo];
  if (!fn) {
    console.warn(`Tipo de bloque no soportado todavía: "${bloque.tipo}"`);
    return "";
  }
  return fn(bloque);
}

/* ==========================================================================
   Render: subtema / tema / página completa
   ========================================================================== */

function renderSubtema(subtema) {
  let bloquesHtml = "";

  if (Array.isArray(subtema.bloques) && subtema.bloques.length) {
    bloquesHtml = subtema.bloques.map(renderBloque).join("");
  } else if (Array.isArray(subtema.parrafos) && subtema.parrafos.length) {
    bloquesHtml = subtema.parrafos
      .map((p) => renderTexto({ texto: p }))
      .join("");
  }

  return `
    <section class="subtema" id="${subtema.id}">
      <h3 class="subtema-title">${escapeHtml(subtema.titulo)}</h3>
      ${bloquesHtml}
    </section>`;
}

function renderTema(tema) {
  const desc = tema.descripcion
    ? `<p class="tema-desc">${escapeHtml(tema.descripcion)}</p>`
    : "";
  const subtemasHtml = (tema.subtemas || []).map(renderSubtema).join("");

  return `
    <article class="tema-block" id="${tema.id}">
      <h2 class="tema-title">${escapeHtml(tema.titulo)}</h2>
      ${desc}
      ${subtemasHtml}
    </article>`;
}

function renderContent() {
  const content = document.getElementById("content");

  if (!SITE_DATA.length) {
    content.innerHTML = `<p class="empty-state">Todavía no hay contenido cargado.</p>`;
    return;
  }

  content.innerHTML = SITE_DATA.map(renderTema).join("");
}

/* ==========================================================================
   Render: sidebar (100% generado desde SITE_DATA)
   ========================================================================== */

function renderSidebar() {
  const brand = document.getElementById("sidebar-brand");
  brand.textContent = "Curso de Guitarra";

  const nav = document.getElementById("sidebar-nav");

  if (!SITE_DATA.length) {
    nav.innerHTML = `<p class="empty-state" style="font-size:0.95rem;">Sin temas todavía.</p>`;
    return;
  }

  nav.innerHTML = SITE_DATA.map((tema, i) => {
    const subtemasHtml = (tema.subtemas || [])
      .map(
        (sub) => `
        <li>
          <a class="nav-subtema-link" href="#${sub.id}" data-target="${sub.id}">
            ${escapeHtml(sub.titulo)}
          </a>
        </li>`
      )
      .join("");

    return `
      <div class="nav-tema ${i === 0 ? "is-open" : ""}" data-tema-id="${tema.id}">
        <button class="nav-tema-btn" type="button">
          <span>${escapeHtml(tema.titulo)}</span>
          <span class="chevron"></span>
        </button>
        <ul class="nav-subtemas">${subtemasHtml}</ul>
      </div>`;
  }).join("");

  // Toggle de cada tema (acordeón)
  nav.querySelectorAll(".nav-tema-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".nav-tema").classList.toggle("is-open");
    });
  });

  // Navegación + resaltado de link activo + cierre en mobile
  nav.querySelectorAll(".nav-subtema-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.querySelectorAll(".nav-subtema-link").forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      closeMobileSidebar();
    });
  });
}

/* ==========================================================================
   Menú mobile (hamburguesa)
   ========================================================================== */

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  function openSidebar() {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-visible");
    toggle.setAttribute("aria-expanded", "true");
  }

  window.closeMobileSidebar = function closeMobileSidebar() {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.contains("is-open");
    isOpen ? closeMobileSidebar() : openSidebar();
  });

  overlay.addEventListener("click", closeMobileSidebar);
}

// Se define fuera por si initMobileMenu corre después de renderSidebar
function closeMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const toggle = document.getElementById("menu-toggle");
  sidebar.classList.remove("is-open");
  overlay.classList.remove("is-visible");
  toggle.setAttribute("aria-expanded", "false");
}

/* ==========================================================================
   Integraciones: highlight.js + KaTeX
   ========================================================================== */

function highlightCode() {
  if (window.hljs) {
    document.querySelectorAll(".bloque-codigo code").forEach((block) => {
      hljs.highlightElement(block);
    });
  }
}

function renderMath() {
  if (!window.katex) return;

  // Bloques de fórmula dedicados
  document.querySelectorAll(".bloque-formula").forEach((el) => {
    const formula = el.getAttribute("data-formula");
    try {
      katex.render(formula, el, { throwOnError: false, displayMode: true });
    } catch (e) {
      el.textContent = formula;
    }
  });

  // Fórmulas inline dentro de texto (delimitadas con $...$ o $$...$$)
  if (window.renderMathInElement) {
    document.querySelectorAll(".bloque-texto").forEach((el) => {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    });
  }
}

/* ==========================================================================
   Init
   ========================================================================== */

function init() {
  renderSidebar();
  renderContent();
  initMobileMenu();
  highlightCode();
  renderMath();
}

document.addEventListener("DOMContentLoaded", init);