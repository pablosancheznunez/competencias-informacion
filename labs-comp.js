/* Laboratorios del libro de competencias informacionales (sin dependencias):
   1. #constructor-busqueda: de los conceptos a la ecuación de búsqueda en varias bases.
   2. #comparador-citas: la misma obra en APA 7, Vancouver e ISO 690, con cada elemento coloreado. */
(function () {
  "use strict";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function copiar(boton, texto) {
    (navigator.clipboard ? navigator.clipboard.writeText(texto) : Promise.reject()).then(function () {
      var t = boton.textContent; boton.textContent = "Copiado"; setTimeout(function () { boton.textContent = t; }, 1500);
    }, function () {});
  }

  // ------------------------------------------------------------------ 1. Búsqueda
  var cb = document.getElementById("constructor-busqueda");
  if (cb) {
    cb.innerHTML =
      '<p class="lc-ayuda">Escribe cada concepto en su caja, con <strong>un sinónimo por línea</strong>. Dentro de un concepto los términos se unen con OR; entre conceptos, con AND. Usa <code>*</code> para truncar (<code>bibliotec*</code>).</p>' +
      '<div class="lc-conceptos">' +
      [["A", "desinformación\nfake news\nbulos"], ["B", "estudiantes universitarios\nuniversity students\nalumnado"], ["C", ""]].map(function (c) {
        return '<label class="lc-concepto">Concepto ' + c[0] + (c[0] === "C" ? " (opcional)" : "") + '<textarea rows="4" data-c="' + c[0] + '" spellcheck="false">' + c[1] + "</textarea></label>";
      }).join("") + "</div>" +
      '<div class="lc-fila">' +
      '<label>Excluir (NOT) <input type="text" id="lc-no" value="covid" spellcheck="false"></label>' +
      '<label>Buscar en <select id="lc-campo"><option value="tak">título, resumen y palabras clave</option><option value="ti">solo el título</option></select></label>' +
      '<label>Desde <input type="number" id="lc-desde" value="2019" min="1900" max="2100" style="width:5.5rem"></label>' +
      '<label>Hasta <input type="number" id="lc-hasta" value="2025" min="1900" max="2100" style="width:5.5rem"></label>' +
      "</div>" +
      '<div role="tablist" class="lc-pestanas" aria-label="Base de datos"></div>' +
      '<pre class="lc-salida" tabindex="0" aria-label="Ecuación de búsqueda"><code></code></pre>' +
      '<button type="button" class="btn btn-sm btn-outline-primary lc-copiar">Copiar la ecuación</button>' +
      '<div class="lc-notas" aria-live="polite"></div>';

    var BASES = {
      generica: "Genérica",
      wos: "Web of Science",
      scopus: "Scopus",
      pubmed: "PubMed",
      scholar: "Google Académico"
    };
    var base = "wos";
    var pest = cb.querySelector(".lc-pestanas");
    Object.keys(BASES).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.dataset.b = k; b.textContent = BASES[k];
      b.setAttribute("aria-selected", k === base ? "true" : "false");
      b.addEventListener("click", function () { base = k; pest.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); }); genera(); });
      pest.appendChild(b);
    });

    function termino(t, conCampo) {
      t = t.trim();
      var frase = /\s/.test(t) && !/^".*"$/.test(t);
      var q = frase ? '"' + t + '"' : t;
      return conCampo ? conCampo(q) : q;
    }
    function genera() {
      var conceptos = Array.prototype.map.call(cb.querySelectorAll("textarea"), function (a) {
        return a.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
      }).filter(function (c) { return c.length; });
      var no = cb.querySelector("#lc-no").value.split(/[,;]/).map(function (s) { return s.trim(); }).filter(Boolean);
      var campo = cb.querySelector("#lc-campo").value;
      var d = +cb.querySelector("#lc-desde").value, h = +cb.querySelector("#lc-hasta").value;
      var notas = [], q = "";
      function grupo(c, f) { var ts = c.map(function (t) { return termino(t, f); }); return ts.length > 1 ? "(" + ts.join(" OR ") + ")" : ts[0]; }
      if (!conceptos.length) { q = "Escribe al menos un concepto."; }
      else if (base === "generica") {
        q = conceptos.map(function (c) { return grupo(c); }).join(" AND ");
        if (no.length) q += " NOT " + grupo(no);
        notas.push("Adapta los campos y los años a cada plataforma: cada una tiene su sintaxis.");
      } else if (base === "wos") {
        var etq = campo === "ti" ? "TI" : "TS";
        q = conceptos.map(function (c) { return etq + "=" + grupo(c); }).join(" AND ");
        if (no.length) q += " NOT " + etq + "=" + grupo(no);
        if (d && h) q += " AND PY=(" + d + "-" + h + ")";
        notas.push("Pega la ecuación en <em>Advanced Search</em> → <em>Query Builder</em>. <code>TS</code> busca en título, resumen y palabras clave; <code>TI</code>, solo en el título.");
      } else if (base === "scopus") {
        var f = campo === "ti" ? "TITLE" : "TITLE-ABS-KEY";
        q = conceptos.map(function (c) { return f + "(" + c.map(function (t) { return termino(t); }).join(" OR ") + ")"; }).join(" AND ");
        if (no.length) q += " AND NOT " + f + "(" + no.map(function (t) { return termino(t); }).join(" OR ") + ")";
        if (d) q += " AND PUBYEAR > " + (d - 1);
        if (h) q += " AND PUBYEAR < " + (h + 1);
        notas.push("En Scopus la exclusión se escribe <code>AND NOT</code>. Pega la ecuación en <em>Advanced document search</em>.");
      } else if (base === "pubmed") {
        var et = campo === "ti" ? "[ti]" : "[tiab]";
        q = conceptos.map(function (c) { return grupo(c, function (x) { return x + et; }); }).join(" AND ");
        if (no.length) q += " NOT " + grupo(no, function (x) { return x + et; });
        if (d && h) q += " AND " + d + ":" + h + "[dp]";
        notas.push("<code>[tiab]</code> busca en título y resumen. PubMed indiza en inglés: si tus términos están en español, añade su traducción.");
        if (conceptos.some(function (c) { return c.some(function (t) { return /[áéíóúñ]/i.test(t); }); })) notas.push("Hay términos con tildes o eñes: en PubMed casi no darán resultados.");
      } else if (base === "scholar") {
        var pref = campo === "ti" ? "allintitle: " : "";
        q = pref + conceptos.map(function (c) { return c.map(function (t) { return termino(t).replace(/\*$/, ""); }).join(" OR "); }).join(" ");
        if (no.length) q += " " + no.map(function (t) { return "-" + termino(t); }).join(" ");
        notas.push("Google Académico no admite paréntesis anidados ni truncamiento con <code>*</code> (se han quitado) y limita la longitud de la búsqueda. Los años se eligen en el menú de la izquierda de los resultados.");
      }
      if (conceptos.some(function (c) { return c.length === 1; })) notas.push("Algún concepto tiene un solo término: añade sinónimos, variantes y la traducción al inglés para no perder resultados (exhaustividad).");
      if (conceptos.length >= 3) notas.push("Con tres conceptos unidos por AND la búsqueda es muy precisa, pero puede dejar fuera documentos relevantes. Si obtienes pocos resultados, quita el concepto menos importante.");
      if (no.length) notas.push("Cuidado con NOT: también descarta documentos relevantes que mencionan de pasada el término excluido.");
      cb.querySelector(".lc-salida code").textContent = q;
      cb.querySelector(".lc-notas").innerHTML = "<ul>" + notas.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>";
    }
    cb.addEventListener("input", genera);
    cb.querySelector(".lc-copiar").addEventListener("click", function () { copiar(this, cb.querySelector(".lc-salida code").textContent); });
    genera();
  }

  // ------------------------------------------------------------------ 2. Citas
  var cc = document.getElementById("comparador-citas");
  if (cc) {
    var EJEMPLOS = {
      articulo: { autores: "Wineburg, Sam\nMcGrew, Sarah", anio: "2019", titulo: "Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information", contenedor: "Teachers College Record", volumen: "121", numero: "11", paginas: "1-40", editorial: "", lugar: "", doi: "10.1177/016146811912101102", url: "", consulta: "" },
      libro: { autores: "Kahneman, Daniel", anio: "2012", titulo: "Pensar rápido, pensar despacio", contenedor: "", volumen: "", numero: "", paginas: "", editorial: "Debate", lugar: "Barcelona", doi: "", url: "", consulta: "", edicion: "" },
      web: { autores: "IFLA", anio: "2017", titulo: "¿Esta noticia es falsa?", contenedor: "", volumen: "", numero: "", paginas: "", editorial: "International Federation of Library Associations and Institutions", lugar: "La Haya", doi: "", url: "https://repository.ifla.org/handle/20.500.14598/195", consulta: "2025-09-15" }
    };
    var CAMPOS = [
      ["autores", "Autores (uno por línea: Apellidos, Nombre; una institución, tal cual)", "textarea"],
      ["anio", "Año"], ["titulo", "Título"], ["contenedor", "Revista", null, "articulo"], ["volumen", "Volumen", null, "articulo"],
      ["numero", "Número", null, "articulo"], ["paginas", "Páginas (inicio-fin)", null, "articulo"],
      ["edicion", "Edición (solo si no es la 1.ª)", null, "libro"],
      ["editorial", "Editorial o editor del sitio", null, "libro web"], ["lugar", "Lugar de publicación", null, "libro web"],
      ["doi", "DOI (sin https://doi.org/)", null, "articulo"], ["url", "URL", null, "web"], ["consulta", "Fecha de consulta (AAAA-MM-DD)", null, "web"]
    ];
    cc.innerHTML =
      '<div class="lc-fila"><label>Tipo de documento <select id="cc-tipo"><option value="articulo">Artículo de revista</option><option value="libro">Libro</option><option value="web">Página web</option></select></label>' +
      '<button type="button" class="btn btn-sm btn-outline-secondary" id="cc-ejemplo">Cargar un ejemplo</button></div>' +
      '<div class="cc-form"></div>' +
      '<div class="cc-leyenda" aria-hidden="true"><span class="cc-a">autores</span><span class="cc-y">año</span><span class="cc-t">título</span><span class="cc-c">revista o editorial</span><span class="cc-n">volumen, número y páginas</span><span class="cc-d">DOI o URL</span></div>' +
      '<div class="cc-estilos"></div>';
    var form = cc.querySelector(".cc-form");
    CAMPOS.forEach(function (c) {
      var l = document.createElement("label"); l.className = "cc-campo"; l.dataset.para = c[3] || "todos";
      l.innerHTML = esc(c[1]) + (c[2] === "textarea" ? '<textarea rows="3" data-k="' + c[0] + '" spellcheck="false"></textarea>' : '<input type="text" data-k="' + c[0] + '" spellcheck="false">');
      form.appendChild(l);
    });
    function carga(tipo) {
      var e = EJEMPLOS[tipo];
      form.querySelectorAll("[data-k]").forEach(function (i) { i.value = e[i.dataset.k] || ""; });
    }
    function val(k) { var i = form.querySelector('[data-k="' + k + '"]'); return i ? i.value.trim() : ""; }
    function personas() {
      return val("autores").split("\n").map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) {
        if (s.indexOf(",") < 0) return { org: s };
        var p = s.split(","); return { ap: p[0].trim(), nom: p.slice(1).join(",").trim() };
      });
    }
    function iniciales(nom, conPunto) {
      return nom.split(/[\s-]+/).filter(Boolean).map(function (n) { return n[0].toUpperCase() + (conPunto ? "." : ""); }).join(conPunto ? " " : "");
    }
    function span(cl, t) { return t ? '<span class="cc-' + cl + '">' + t + "</span>" : ""; }
    function punto(html) { return /[?!.]\s*(<\/em>)?\s*(<\/span>)?$/.test(html) ? html : html + "."; }
    function lista(arr, sep, ult) { return arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(sep) + ult + arr[arr.length - 1]; }
    function fecha(iso, estilo) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso); if (!m) return iso;
      var meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
      return estilo === "vancouver" ? m[1] + " " + meses[+m[2] - 1].slice(0, 3) + " " + (+m[3]) : (+m[3]) + " de " + meses[+m[2] - 1] + " de " + m[1];
    }
    function apa(t) {
      var ps = personas();
      var aut = ps.length ? lista(ps.map(function (p) { return p.org || p.ap + ", " + iniciales(p.nom, true); }), ", ", ps.length > 2 ? ", y " : " y ") : "";
      var r = span("a", esc(aut)) + " " + span("y", "(" + esc(val("anio") || "s. f.") + ")") + ". ";
      if (t === "articulo") {
        r += punto(span("t", esc(val("titulo")))) + " " + span("c", "<em>" + esc(val("contenedor")) + "</em>") + ", " +
          span("n", "<em>" + esc(val("volumen")) + "</em>" + (val("numero") ? "(" + esc(val("numero")) + ")" : "") + (val("paginas") ? ", " + esc(val("paginas").replace("-", "–")) : "")) + ".";
        if (val("doi")) r += " " + span("d", "https://doi.org/" + esc(val("doi")));
      } else if (t === "libro") {
        r += punto(span("t", "<em>" + esc(val("titulo")) + "</em>" + (val("edicion") ? " (" + esc(val("edicion")) + ".ª ed.)" : ""))) + " " + span("c", esc(val("editorial"))) + ".";
      } else {
        r += punto(span("t", "<em>" + esc(val("titulo")) + "</em>")) + " " + (val("editorial") && val("editorial") !== aut ? span("c", esc(val("editorial"))) + ". " : "") + span("d", esc(val("url")));
      }
      return r;
    }
    function vancouver(t) {
      var ps = personas(), mas = ps.length > 6;
      var aut = (mas ? ps.slice(0, 6) : ps).map(function (p) { return p.org || p.ap + " " + iniciales(p.nom, false); }).join(", ") + (mas ? ", et al" : "");
      var r = span("a", esc(aut)) + ". ";
      if (t === "articulo") {
        r += punto(span("t", esc(val("titulo")))) + " " + span("c", esc(val("contenedor"))) + ". " + span("y", esc(val("anio"))) + ";" +
          span("n", esc(val("volumen")) + (val("numero") ? "(" + esc(val("numero")) + ")" : "") + (val("paginas") ? ":" + esc(val("paginas")) : "")) + ".";
        if (val("doi")) r += " " + span("d", "doi:" + esc(val("doi")));
      } else if (t === "libro") {
        r += punto(span("t", esc(val("titulo")))) + " " + (val("edicion") ? esc(val("edicion")) + ".ª ed. " : "") + span("c", esc(val("lugar")) + ": " + esc(val("editorial"))) + "; " + span("y", esc(val("anio"))) + ".";
      } else {
        r += span("t", esc(val("titulo")) + " [Internet]") + ". " + span("c", esc(val("lugar")) + ": " + esc(val("editorial"))) + "; " + span("y", esc(val("anio"))) +
          (val("consulta") ? " [citado " + esc(fecha(val("consulta"), "vancouver")) + "]" : "") + ". " + span("d", "Disponible en: " + esc(val("url")));
      }
      return r;
    }
    function iso(t) {
      var ps = personas();
      var aut = lista(ps.map(function (p) { return p.org ? p.org.toUpperCase() : p.ap.toUpperCase() + ", " + p.nom; }), ", ", " y ");
      var r = span("a", esc(aut)) + ". ";
      if (t === "articulo") {
        r += punto(span("t", esc(val("titulo")))) + " " + span("c", "<em>" + esc(val("contenedor")) + "</em>") + ". " + span("y", esc(val("anio"))) + ", " +
          span("n", "vol. " + esc(val("volumen")) + (val("numero") ? ", n.º " + esc(val("numero")) : "") + (val("paginas") ? ", pp. " + esc(val("paginas")) : "")) + ".";
        if (val("doi")) r += " " + span("d", "DOI " + esc(val("doi")));
      } else if (t === "libro") {
        r += punto(span("t", "<em>" + esc(val("titulo")) + "</em>")) + " " + (val("edicion") ? esc(val("edicion")) + ".ª ed. " : "") + span("c", esc(val("lugar")) + ": " + esc(val("editorial"))) + ", " + span("y", esc(val("anio"))) + ".";
      } else {
        r += span("t", "<em>" + esc(val("titulo")) + "</em> [en línea]") + ". " + span("c", esc(val("lugar")) + ": " + esc(val("editorial"))) + ", " + span("y", esc(val("anio"))) +
          (val("consulta") ? " [consulta: " + esc(fecha(val("consulta"), "iso")) + "]" : "") + ". " + span("d", "Disponible en: " + esc(val("url")));
      }
      return r;
    }
    var ESTILOS = [
      ["APA 7", apa, "Ciencias sociales, psicología, educación y documentación. Autor-año en el texto: (Wineburg y McGrew, 2019)."],
      ["Vancouver", vancouver, "Ciencias de la salud. Números en el texto [1], en orden de aparición; abreviaturas de revista de PubMed."],
      ["UNE-ISO 690", iso, "Norma española e internacional; habitual en humanidades y en trabajos de grado. Admite autor-año o numérico."]
    ];
    function pinta() {
      var t = cc.querySelector("#cc-tipo").value;
      form.querySelectorAll(".cc-campo").forEach(function (l) { l.hidden = !(l.dataset.para === "todos" || l.dataset.para.split(" ").indexOf(t) >= 0); });
      cc.querySelector(".cc-estilos").innerHTML = ESTILOS.map(function (e) {
        var html = e[1](t);
        return '<div class="cc-estilo"><div class="cc-nombre">' + e[0] + '</div><p class="cc-ref">' + html + '</p><p class="cc-uso">' + esc(e[2]) +
          '</p><button type="button" class="btn btn-sm btn-outline-primary cc-copiar">Copiar</button></div>';
      }).join("");
      cc.querySelectorAll(".cc-copiar").forEach(function (b) { b.addEventListener("click", function () { copiar(b, b.parentNode.querySelector(".cc-ref").textContent); }); });
    }
    cc.querySelector("#cc-tipo").addEventListener("change", function () { carga(this.value); pinta(); });
    cc.querySelector("#cc-ejemplo").addEventListener("click", function () { carga(cc.querySelector("#cc-tipo").value); pinta(); });
    form.addEventListener("input", pinta);
    carga("articulo"); pinta();
  }
})();
