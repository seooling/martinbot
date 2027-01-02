
// SIN CARTELITOS AL DEJAR EL MOUSE: se borra el "title" de todo (pasa a aria-label para lectores de pantalla)
(function () {
  const sacar = el => { const t = el.getAttribute("title"); if (t && !el.hasAttribute("aria-label") && el.namespaceURI !== "http://www.w3.org/2000/svg") el.setAttribute("aria-label", t); el.removeAttribute("title"); };
  const todo = raiz => { if (raiz.nodeType !== 1) return; if (raiz.hasAttribute("title")) sacar(raiz); raiz.querySelectorAll("[title]").forEach(sacar); raiz.querySelectorAll("svg title").forEach(t => t.remove()); };
  todo(document.documentElement);
  new MutationObserver(ms => { for (const m of ms) { if (m.type === "attributes") { if (m.target.hasAttribute("title")) sacar(m.target); } else m.addedNodes.forEach(todo); } })
    .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["title"] });
})();
// IMAGEN DE PRUEBA (carta de Martin). Cuando tengas las reales, pon la ruta o link de cada una en el dato "imagen" de cada carta y borra esta línea.
const imgMartin = "img/eee8c9b19901.webp";
// ===== IDIOMA (español / inglés). Cada texto es [español, inglés]. Para cambiar una frase edita su par. =====
const TEXTOS = {
  pie_desc:["Colecciona, intercambia y disfruta tus cartas favoritas.","Collect, trade and enjoy your favorite cards."],
  aria_busq:["Búsqueda","Search"], txt_busq:[" Búsqueda"," Search"], aria_perfil:["Perfil","Profile"], aria_notis:["Notificaciones","Notifications"], aria_menu:["Menú","Menu"],
  m_col:["Colección","Collection"], m_com:["Comercio","Trade"], m_games:["Juegos","Games"], m_res:["Recursos","Resources"],
  g_col:["COLECCIÓN","COLLECTION"], g_exp:["EXPLORAR","EXPLORE"], o_desc:["Descubrir","Discover"], g_com:["COMERCIO","TRADE"], g_about:["ACERCA DE","ABOUT"], g_discord:["DISCORD","DISCORD"],
  o_inv:["Inventario","Inventory"], o_ccs:["CCs","CCs"], o_idx:["Index","Index"], o_top:["Rankings","Leaderboards"], g_top:["TOP","TOP"], o_nft:["NFT","NFT"], u_nft:["NFT list","NFT list"], o_trade:["Intercambios","Trades"], o_market:["Mercado","Market"], o_guide:["Guía","Guide"], o_support:["Apoyar","Support"], o_server:["Servidor de soporte","Support server"], o_invite:["Invitar a Martin","Invite Martin"],
  h_welcome:["Bienvenido a","Welcome to"], h_desc:["Martin es un bot de Discord para coleccionar cartas de tus idols, intercambiarlas con tus amigos y armar la colección más linda del server.","Martin is a Discord bot for collecting cards of your idols, trading them with your friends and building the best collection in the server."],
  n_cards:["Cartas","Cards"], n_servers:["Servidores","Servers"], n_players:["Jugadores","Players"], h_invite:["Añadir a Discord","Add to Discord"], h_cmds:["Ver comandos →","See commands →"], ph_cmds:["Ver comandos","See commands"], ph_ceja:["Bot de cartas k-pop","K-pop card bot"], n_groups:["Grupos","Groups"], ph_topgg:["En top.gg ↗","On top.gg ↗"], ph_nuevas:["Nuevas cartas","New cards"],
  c_title:["Comandos","Commands"], c_drop:["Recibe una carta al azar.","Get a random card."], c_inv:["Mira todas tus cartas.","See all your cards."], c_trade:["Cambia cartas con otra persona.","Swap cards with someone else."], c_perfil:["Muestra tu perfil.","Show your profile."],
  p_since:["Empezó a jugar el 1 de enero de 2026","Started playing on January 1, 2026"], p_seguir:["Seguir","Follow"], p_siguiendo:["Siguiendo ✓","Following ✓"],
  p_seguidores:["Seguidores","Followers"], p_sigs:["Siguiendo","Following"], p_amigos:["Amigos","Friends"],
  p_fav:["Carta favorita","Favorite card"], p_fav_txt:["Todavía no eligió ninguna.","No card chosen yet."], p_sobre:["Sobre mí","About me"], p_sobre_txt:["Escribe algo aquí ✿","Write something here ✿"], p_ultimas:["Últimas cartas","Latest cards"],
  i_title:["Inventario de usuario","usuario's inventory"], f_tipo:["Tipo","Type"], t_cartas:["Cartas","Cards"], t_items:["Items","Items"], t_customs:["Customs","Customs"], t_pack:["Pack","Pack"], fp_buscar:["Buscar pack","Search pack"], fp_cat:["Categoría","Category"], fp_todo:["Todo","All"], fp_packs:["Packs","Packs"], fp_alb:["Álbumes","Albums"], fp_otros:["Otros items","Other items"], fp_nombre:["Nombre","Name"], fp_mas:["Más cantidad","Most owned"], fp_menos:["Menos cantidad","Least owned"], t_sin_items:["No tienes items todavía.","You don't have any items yet."], f_filtros:["Filtros","Filters"], f_idol:["Idol","Idol"], f_grupo:["Grupo","Group"], f_era:["Era","Era"], f_evento:["Evento","Event"], f_rareza:["Rareza","Rarity"],
  f_copia:["Número de copia","Copy number"], f_orden:["Ordenar","Sort by"], f_todas:["Todas","All"], f_cualquiera:["Cualquiera","Any"],
  o_new:["Más recientes","Newest"], o_old:["Más antiguas","Oldest"], o_rareza:["Rareza","Rarity"], o_copia:["Número de copia","Copy number"], o_subida:["Predeterminado","Default"], o_elegir:["Elige un orden","Choose an order"], o_idol:["Idol","Idol"],
  f_limpiar:["Limpiar filtros","Clear filters"], f_ocultar:["Ocultar completadas","Hide completed"], f_ocultar_t:["Mostrar solo las cartas que te faltan","Show only the cards you are missing"],
  x_de_y:["{a} de {b} cartas","{a} of {b} cards"], sin_res:["No hay cartas con esos filtros.","No cards match those filters."],
  idx_title:["Index","Index"], idx_de:["Index de {q}","{q}'s index"], inv_otro_t:["Ver el inventario de otra persona","See someone else's inventory"], nft_otro_t:["Ver los NFT de otra persona","See someone else's NFTs"], nft_viendo:["Estás viendo los NFT de {q}.","You're viewing {q}'s NFTs."], nft_de:["NFT list de {q}","{q}'s NFT list"], inv_viendo:["Estás viendo el inventario de {q}.","You're viewing {q}'s inventory."], idx_otro_t:["Ver la Index de otra persona","See someone else's Index"], idx_ph:["Usuario o ID de Discord","Discord username or ID"], idx_ver:["Ver","View"], idx_mia:["Volver a la mía","Back to mine"], idx_no:["No encontré a ese usuario.","Couldn't find that user."], idx_buscando:["Buscando…","Searching…"], idx_login:["Inicia sesión para ver la Index de otra persona.","Log in to see someone else's Index."], idx_viendo:["Estás viendo lo que tiene {q}: lo gris es lo que le falta.","You're viewing what {q} owns: grey cards are the ones they're missing."], prog:["Progreso","Progress"], prog_en:["Progreso en {q}","Progress in {q}"], pag_aria:["Paginación del Index","Index pagination"], pag_first:["Primera página","First page"], pag_prev:["Página anterior","Previous page"], pag_next:["Página siguiente","Next page"], pag_last:["Última página","Last page"],
  tengo:["✓ Tengo","✓ Owned"], falta:["Falta","Missing"], todas:["¡Las tienes todas! ✿","You have them all! ✿"], falta1:["¡Te falta 1 carta para completar la colección!","You're 1 card away from completing the collection!"], faltan:["¡Te faltan {n} cartas para completar la colección!","You're {n} cards away from completing the collection!"], ninguna:["¡No te falta ninguna!","You are not missing any!"],
  a_title:["Apoyar","Support"], a_tabs_aria:["Qué quieres ver","What do you want to see"], a_mem:["Membresías","Memberships"], a_gen:["Generates","Generates"], a_kofi:["Ver todo en Ko-fi","See everything on Ko-fi"],
  a_mes:["al mes","per month"], a_sumarme:["Sumarme","Join"], a_pop:["La más elegida","Most popular"], a_regalar_aria:["Regalar esta membresía","Gift this membership"], a_miembro:["miembro","member"], a_miembros:["miembros","members"],
  a_av_sumar:["Sumarte a {n}: todavía no está activo ✿","Join {n}: not active yet ✿"], a_av_regalo:["Regalar {n}: todavía no está activo ✿","Gift {n}: not active yet ✿"],
  s_title:["Búsqueda","Search"], s_ph:["Busca una carta, idol, grupo, era o evento…","Search a card, idol, group, era or event…"], s_aria:["Buscar cartas","Search cards"], s_copia:["Copia #","Copy #"], s_orden:["Ordenar por","Sort by"], o_era:["Era","Era"], o_grupo:["Grupo","Group"], s_copia_ph:["Cualquier copia","Any copy"], s_dueno:["Dueño: {u}","Owner: {u}"],
  nt_title:["Notificaciones","Notifications"], nt_f_todo:["Todas","All"], nt_f_venta:["Ventas","Sales"], nt_f_regalo:["Regalos","Gifts"], nt_f_sigue:["Seguidores","Followers"], n1:["te compró una carta","bought a card from you"], n1t:["hace 5 minutos","5 minutes ago"], n2:["te propuso un intercambio","proposed a trade"], n2t:["hace 1 hora","1 hour ago"], n3:["empezó a seguirte","started following you"], n3t:["hace 3 horas","3 hours ago"], nt_nota:["Son de ejemplo ✿","These are examples ✿"],
  ac_title:["ACCIONES","ACTIONS"], ac_aria:["Acciones","Actions"], ac_hint:["Toca uno para copiar el comando.","Tap one to copy the command."], ac_hint_web:["Toca uno y Martin lo hace aquí mismo.","Tap one and Martin does it right here."], ac_d_drop:["Una carta nueva","A new card"], ac_d_work:["Cowons con tu favorita","Cowons with your fave"], ac_d_spin:["Gira la ruleta","Spin the wheel"], ac_d_choicedrop:["Elige 1 de 2 cartas","Pick 1 of 2 cards"], ac_d_daily:["Vota y gana premios","Vote and win rewards"], ac_d_weekly:["Premios de la semana","Weekly rewards"], ac_listo:["Disponible","Ready"], ac_modal:["Tus recompensas","Your rewards"], ac_en:["En {t}","In {t}"], ac_ok:["Copiado: {c}. Pégalo en Discord.","Copied: {c}. Paste it in Discord."], ac_no:["Escribe {c} en Discord.","Type {c} in Discord."],
  d_title:["Detalles de la carta","Card details"], d_prev:["Carta anterior","Previous card"], d_next:["Carta siguiente","Next card"], d_cerrar:["Cerrar","Close"],
  d_transferir:["Transferir","Transfer"], d_vender:["Vender","Sell"], d_reembolsar:["Reembolsar","Refund"], d_ver:["Ver detalles de {n}","View details of {n}"], d_rareza_aria:["Rareza {r}","Rarity {r}"],
  d_evento:["Evento: {x}","Event: {x}"], d_era:["Era: {x}","Era: {x}"], d_copia:["✨ Copia #{n}","✨ Copy #{n}"], d_te_falta:["Te falta","Missing"], d_la_tenes:["La tienes","You have it"], d_primera:["La conseguiste el","First obtained"], d_rareza_t:["Rareza","Rarity"],
  cb_b:["Buscar a alguien","Find someone"], cb_b_inv:["Buscar usuario","Search user"], cb_b_idx:["Buscar usuario","Search user"], cb_b_nft:["Buscar usuario","Search user"], cb_t:["Cambiar usuario","Change user"], cb_l:["Usuario:","User:"], cb_cerrar:["Cerrar","Close"], cb_ir:["Ir","Go"],
  cb_inv_p:["Escribe el usuario o el ID de Discord de la persona para ver su inventario.","Type someone's Discord username or ID to see their inventory."], cb_inv_mio:["Mi inventario","My inventory"],
  cb_idx_p:["Escribe el usuario o el ID de Discord de la persona para ver su Index.","Type someone's Discord username or ID to see their Index."], cb_idx_mio:["Mi Index","My Index"],
  cb_nft_p:["Escribe el usuario o el ID de Discord de la persona para ver su NFT list.","Type someone's Discord username or ID to see their NFT list."], cb_nft_mio:["Mi NFT list","My NFT list"], d_rareza:["Rareza {r}","Rarity {r}"],
  d_id:["ID de la carta","Card ID"], d_obt:["Obtenida","Obtained"], d_dueno:["Dueño","Owner"], d_nivel:["Nivel","Level"], d_venta:["En venta","For sale"], d_hecha:["Hecha por","Made by"], d_en_venta:["En venta","For sale"], d_no_venta:["No está en venta","Not for sale"], d_bloq:["Bloqueada","Locked"], d_no:["No","No"], d_si:["Sí","Yes"], d_oferta:["Enviar oferta","Send offer"], d_oferta_ok:["Oferta enviada a {u}. Por ahora es solo una maqueta ✿","Offer sent to {u}. For now this is just a mockup ✿"],
  d_nft:["NFT: no se intercambia","NFT: not for trade"], d_nft_t:["NFT (no se intercambia)","NFT (not for trade)"],
  d_maqueta:["{x}: por ahora es solo una maqueta ✿","{x}: for now this is just a mockup ✿"],
  aj_tema:["Tema","Theme"], aj_oscuro:["Modo oscuro","Dark mode"], aj_color:["Color de la página","Page color"], aj_propio:["Elige tu color","Pick your color"],
  u_nomem:["Sin membresía","No membership"], u_perfil:["Mi perfil","My profile"], u_monedas:["Cowons","Cowons"], u_tickets:["Tickets","Tickets"], u_ajustes:["Ajustes","Settings"], u_editar:["Editar perfil","Edit profile"],
  u_idioma:["Idioma","Language"], u_salir:["Cerrar sesión","Log out"], u_entrar:["Iniciar sesión con Discord","Log in with Discord"], u_entrar_nav:["Iniciar sesión","Log in"], u_falta_corto:["Falta el Client ID","Client ID missing"], u_falta_id:["Falta poner el Client ID de Discord en el código (DISCORD_CLIENT_ID).","The Discord Client ID is missing in the code (DISCORD_CLIENT_ID)."], u_login_error:["No se pudo conectar con Discord. Prueba de nuevo.","Couldn't connect to Discord. Try again."], u_aviso:["Todavía no hay cuentas: es solo una maqueta ✿","There are no accounts yet: this is just a mockup ✿"]
};
let idioma = "";
try { idioma = localStorage.getItem("idioma") || ""; } catch {}
if (idioma !== "es" && idioma !== "en") idioma = (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
// tr("clave", {n: 3}) devuelve el texto en el idioma actual; L(x) sirve para datos que son texto o {es, en}
function tr(k, v) {
  const e = TEXTOS[k];
  let t = e ? e[idioma === "en" ? 1 : 0] : k;
  if (v) for (const x in v) t = t.replaceAll("{" + x + "}", v[x]);
  return t;
}
const L = x => typeof x === "string" ? x : x[idioma] ?? x.es;
function aplicarEstatico() {
  document.documentElement.lang = idioma;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = tr(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-ph]")) el.placeholder = tr(el.dataset.i18nPh);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", tr(el.dataset.i18nAria));
  for (const el of document.querySelectorAll("[data-i18n-title]")) el.title = tr(el.dataset.i18nTitle);
}
// CAMBIÁ ESTO: cada carta es [nombre, color1, color2, imagen opcional]
// en la página de verdad (GitHub) no se muestran cartas de ejemplo: solo las del bot
var SIN_DEMO = /github\.io$/.test(location.hostname);
const cartas = [
  ["Carta 1","#e4ff5c","#4d7a00",imgMartin],["Carta 2","#8fd3ff","#1d4a78"],["Carta 3","#ffffff","#5a6bb0"],
  ["Carta 4","#5c7cff","#0a1a80"],["Carta 5","#b6f23a","#1746ff"],["Carta 6","#ff7ad1","#4a1a8a"],
  ["Carta 7","#b8c4ff","#25306e"],["Carta 8","#7ef0ff","#0b5c8f"],["Carta 9","#d8f37a","#4b6010"]
];
// cartas del bot que ya vienen adentro de la página: el muro de inicio aparece al toque, sin esperar al bot
const MURO_FIJO = [
"img/7d4663738244.webp",
"img/79ecb20fb1fe.webp",
"img/e08d1c00cfc1.webp",
"img/e932b32ffa38.webp",
"img/b612e3af7829.webp",
"img/07128a075147.webp",
"img/c102ab23b86f.webp",
"img/29b0732fd159.webp",
"img/13ebd7b361f6.webp",
"img/b7a7a8ca05be.webp",
"img/66b8fc13c088.webp",
"img/ccd59952451f.webp",
"img/8024b206333d.webp",
"img/5444d47d9e1e.webp",
"img/5be675ebc3c6.webp",
"img/53bbfecc5b97.webp",
"img/6b4407a2d7c5.webp",
"img/e08c7fbe59c8.webp",
"img/5347d4db3de7.webp",
"img/dda066136b11.webp",
"img/14e6416532f1.webp",
"img/985b12018480.webp",
"img/5c0661c1dee3.webp",
"img/152a4042fa21.webp"
];
// los datos de esas mismas cartas: [idol, grupo, era, rareza, evento, id]
const MURO_INFO = [["J", "STAYC", "Metamorphic", 1, "", "STJJME1"], ["Eunseok", "RIIZE", "Love 119", 1, "", "RIEUL11"], ["Jaemin", "NCT Dream", "", 2, "SEASON GREETINGS 2027", "NDJA27"], ["Dami", "Dreamcatcher", "Apocalypse: Save Us", 3, "", "DRDAASU3"], ["Siyoon", "Billlie", "", 2, "Easter", "BISIEA"], ["Youngjae", "TWS", "", 2, "Pride", "TWYOPR"], ["Giseok", "DKZ", "TASTY", 1, "", "DKGITA1"], ["Seohyun", "TTS", "Dear Santa", 2, "", "TSSEDS2"], ["Yeosang", "ATEEZ", "The World EP.Fin: WILL", 3, "", "AZYETW3"], ["Eunbi", "IZ*ONE", "BLOOM*IZ", 1, "", "IZEUBL1"], ["Jooyeon", "Xdinary Heroes", "LXVE to DEATH", 2, "", "XHJOLD2"], ["Sehun", "EXO", "Don't Fight The Feeling", 1, "", "EXSEDO1"], ["Kumi", "Baby DONT Cry", "AFTER CRY", 1, "", "BDKUAC1"], ["Yu", "NEXZ", "O-RLY?", 1, "", "NEYUOR1"], ["N", "VIXX", "Kratos", 1, "", "VXNKR1"], ["Hyunjin", "LOONA", "", 2, "Birthday", "LOHYBI"], ["Yeri", "Red Velvet", "Chill Kill", 1, "", "RVYECK1"], ["Carmen", "Hearts2Hearts", "Lemon Tang", 1, "", "HHCALT1"], ["Soobin", "WJSN", "", 2, "Booster", "WJSOBO"], ["Heeseung", "ENHYPEN", "", 2, "Easter", "ENHEEA"], ["Jaehyun", "BOYNEXTDOOR", "", 2, "Easter", "BOJAEA"], ["Yeonjun", "TXT", "minisode 2: Thursday's Child", 2, "", "TXYEMT2"], ["Juhoon", "CORTIS", "", 2, "Summer", "COJUSU"], ["Joonie", "ICHILLIN'", "Feelin' Hot", 2, "", "ICJNFH2"]];
// en la página de verdad el muro sale al azar de TODAS las cartas del bot (el catálogo queda guardado en el navegador,
// así desde la segunda visita aparece al toque y distinto cada vez); las fijas son solo para la vista de prueba
const muroFijo = SIN_DEMO ? [] : MURO_FIJO.slice().sort(() => Math.random() - .5).slice(0, 9);
const muro = document.getElementById("muro");
for (let c = 0; c < 3; c++) {
  const col = document.createElement("div");
  col.className = "col";
  for (const [nombre, a, b, img] of cartas.slice(c * 3, c * 3 + 3)) {
    const d = document.createElement("div");
    const fija = muroFijo[c * 3 + col.children.length];
    if (fija) { d.className = "carta con-img llega"; d.style.backgroundImage = `url("${fija}")`; col.appendChild(d); continue; }
    if (SIN_DEMO) { d.className = "carta vacia"; col.appendChild(d); continue; }
    d.className = "carta" + (img ? " con-img" : "");
    if (!img) d.textContent = nombre;
    d.style.setProperty("--a", a);
    d.style.setProperty("--b", b);
    if (img) d.style.backgroundImage = `url("${img}")`;
    col.appendChild(d);
  }
  muro.appendChild(col);
}
// LINK DE CADA PERFIL: ?perfil=usuario#perfil (lo que se ve en la barra cuando miras el perfil de alguien; sirve para compartir y para recargar)
function urlPerfil(q) {
  const p = new URLSearchParams(location.search);
  if (q) p.set("perfil", String(q).replace(/^@/, "")); else p.delete("perfil");
  const qs = p.toString();
  return location.pathname + (qs ? "?" + qs : "") + "#perfil";
}
function mostrar() {
  const id = location.hash.slice(1);
  // fuera del perfil, la dirección ya no lleva el ?perfil=… de nadie
  if (id !== "perfil" && /[?&]perfil=/.test(location.search)) { const p = new URLSearchParams(location.search); p.delete("perfil"); const qs = p.toString(); try { history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash); } catch {} }
  const ids = ["inicio", "comandos", "perfil", "inventario", "ccs", "index", "nft", "buscar", "membresias", "gente", "mercado", "top"];
  const actual = ids.includes(id) ? id : "inicio";
  // al cambiar de sección, los filtros de la que dejaste vuelven a cero (así no quedan guardados)
  if (mostrar.antes && mostrar.antes !== actual) limpiarSeccion(mostrar.antes);
  mostrar.antes = actual;
  for (const i of ids) document.getElementById(i).classList.toggle("activa", i === actual);
  scrollTo(0, 0);
  // vuelve a lanzar la entrada de las cartas cada vez que entras a la sección
  for (const l of document.querySelectorAll(".vista.activa:not(#perfil) .lista-cartas")) { // en el perfil, sin animación: ya está todo puesto
    l.classList.remove("entra");
    void l.offsetWidth;
    l.classList.add("entra");
  }
}
function limpiarSeccion(id) {
  const sec = document.getElementById(id);
  if (!sec) return;
  let cambio = false;
  for (const f of sec.querySelectorAll(".filtros")) {
    for (const el of f.querySelectorAll("input")) if (el.value !== "") { el.value = ""; cambio = true; }
    for (const el of f.querySelectorAll("select")) {
      const def = [...el.options].findIndex(o => o.defaultSelected);
      const i = def < 0 ? 0 : def;
      if (el.selectedIndex !== i) { el.selectedIndex = i; cambio = true; el.dispatchEvent(new Event("change", { bubbles: true })); }
    }
    for (const t of f.querySelectorAll(".toggle[aria-pressed]")) {
      if (t.dataset.def === undefined) continue;
      if (t.getAttribute("aria-pressed") !== t.dataset.def) t.click();
    }
  }
  // también vuelve a la página 1 y, si estabas mirando lo de otra persona, a lo tuyo
  if (id === "inventario") {
    campo("inv-quien").value = ""; campo("inv-msg").textContent = "";
    if (typeof otroInv !== "undefined" && otroInv) return campo("inv-mia").click();
    if (cambio || pintar.pag !== 1) pintar(1);
  } else if (id === "index") {
    campo("idx-quien").value = ""; campo("idx-msg").textContent = "";
    if (typeof otraIdx !== "undefined" && otraIdx) return campo("idx-mia").click();
    if (cambio || pagina !== 1) pintarIdx(1);
  } else if (id === "buscar") { if (cambio || pintarBusqueda.pag !== 1) pintarBusqueda(1); }
  else if (id === "perfil") {
    if (typeof otroPerfil !== "undefined" && otroPerfil) { otroPerfil = null; perfilTab = "cartas"; pintarRecientes(); }
    else if (perfilTab !== "cartas") { perfilTab = "cartas"; pintarRecientes(); } // al volver al perfil, siempre en la pestaña principal (tus cartas)
    if (location.hash !== "#gente") { campo("perfil-desc").hidden = true; campo("perfil-buscar-b").setAttribute("aria-expanded", "false"); }
    campo("perfil-msg").textContent = "";
    if (!campo("perfil-edit").hidden) { campo("perfil-edit").hidden = true; pintarRecientes(); }
  }
  else if (id === "nft") {
    campo("nft-quien").value = ""; campo("nft-msg").textContent = "";
    if (typeof otroNft !== "undefined" && otroNft) campo("nft-mia").click();
  }
  else if (id === "ccs") { if (cambio || (pintarCcs.pag || 1) !== 1) pintarCcs(1); }
  else if (cambio) for (const el of sec.querySelectorAll(".filtros input")) { el.dispatchEvent(new Event("input", { bubbles: true })); break; }
}
// cómo empieza cada interruptor de los filtros (para volver a eso)
for (const t of document.querySelectorAll(".filtros .toggle[aria-pressed]")) t.dataset.def = t.getAttribute("aria-pressed");
// al cambiar de sección (con las flechas del navegador o un link de adentro) no queda una ventanita abierta encima
var seccionAntes = (location.hash || "#inicio").split("?")[0];
addEventListener("hashchange", () => {
  const ahora = (location.hash || "#inicio").split("?")[0];
  if (ahora !== seccionAntes) for (const d of document.querySelectorAll("dialog[open]")) { try { d.close(); } catch {} }
  seccionAntes = ahora;
});
addEventListener("hashchange", mostrar);
mostrar();
// historial del perfil: cada perfil que abres es un paso, así las flechas del navegador te llevan y te traen
var perfilHashT = 0;
addEventListener("hashchange", () => { perfilHashT = Date.now(); hashVisto = location.hash; });
// volver con la flecha a una dirección que además cambia el ?perfil=… : el navegador no avisa el cambio de #, así que se avisa acá
var hashVisto = location.hash;
addEventListener("popstate", () => { if (location.hash !== hashVisto) { hashVisto = location.hash; dispatchEvent(new HashChangeEvent("hashchange")); } });
function volverAMiPerfil() { if (/[?&]perfil=/.test(location.search)) try { history.replaceState(null, "", urlPerfil(null)); } catch {} otroPerfil = null; perfilTab = "cartas"; campo("perfil-msg").textContent = ""; pintarRecientes(); scrollTo({ top: 0 }); }
addEventListener("popstate", () => setTimeout(() => {
  if (location.hash !== "#perfil") return;
  const q = history.state && history.state.perfil;
  if (q && !(otroPerfil && otroPerfil.q === q)) verOtroPerfil(q, true);
  // (si recién abriste un perfil desde Descubrir u otro lado, el cambio de dirección no te tiene que devolver al tuyo)
  else if (!q && otroPerfil && Date.now() - (verOtroPerfil.t || 0) > 800) volverAMiPerfil();
}, 0));
// si recargas la página mirando el perfil de otra persona, sigues en ese perfil (no te manda al tuyo)
if (location.hash === "#perfil" && history.state && history.state.perfil) setTimeout(() => { const q = history.state && history.state.perfil; if (q && !(otroPerfil && otroPerfil.q === q)) verOtroPerfil(q, true); }, 0);
// "Mi perfil" (arriba, en el menú…) mientras miras el de otra persona: te lleva al tuyo
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href="#perfil"]');
  if (!a || a.dataset.perfil || a.dataset.quien || a.classList.contains("creador") || location.hash !== "#perfil" || !otroPerfil) return;
  e.preventDefault();
  history.pushState(null, "", urlPerfil(null));
  dispatchEvent(new HashChangeEvent("hashchange"));
  volverAMiPerfil();
});
// duplica cada columna para que el movimiento no se corte
for (const col of muro.children) col.innerHTML += col.innerHTML + col.innerHTML + col.innerHTML;
// ÍCONOS PROPIOS de Martin (dibujados para la página): trazo del color del texto + un detalle de tu color
const ICO = {"desc": "<svg class=\"ic i-desc\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm4.1 5.4-5.6 2.1a.9.9 0 0 0-.5.5l-2.1 5.6c-.2.5.3 1 .8.8l5.6-2.1a.9.9 0 0 0 .5-.5l2.1-5.6c.2-.5-.3-1-.8-.8ZM12 10.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z\"/></svg>", "drop": "<svg class=\"ic i-drop\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3.2\" y=\"4.6\" width=\"10.6\" height=\"14.6\" rx=\"2.6\" transform=\"rotate(-12 8.5 11.9)\" opacity=\".45\"/><path fill-rule=\"evenodd\" d=\"M11.1 3.6h7.2a2.7 2.7 0 0 1 2.7 2.7v11.4a2.7 2.7 0 0 1-2.7 2.7h-7.2a2.7 2.7 0 0 1-2.7-2.7V6.3a2.7 2.7 0 0 1 2.7-2.7Zm3.6 4.6c-.25 0-.43.13-.53.34l-.86 1.86-2.02.24c-.48.06-.67.65-.32.98l1.5 1.4-.4 2c-.1.47.41.83.83.6l1.8-1 1.8 1c.42.23.93-.13.83-.6l-.4-2 1.5-1.4c.35-.33.16-.92-.32-.98l-2.02-.24-.86-1.86a.58.58 0 0 0-.53-.34Z\"/></svg>", "work": "<svg class=\"ic i-work\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M9.6 3.2h4.8a2.2 2.2 0 0 1 2.2 2.2v1.3h-1.9V5.4a.3.3 0 0 0-.3-.3H9.6a.3.3 0 0 0-.3.3v1.3H7.4V5.4a2.2 2.2 0 0 1 2.2-2.2Z\"/><path d=\"M5 7.6h14a2.6 2.6 0 0 1 2.6 2.6v2.3c-2.9 1.3-6 2-9.6 2s-6.7-.7-9.6-2v-2.3A2.6 2.6 0 0 1 5 7.6Z\"/><path d=\"M2.4 14.6c2.9 1.15 6 1.7 8.6 1.8V17a1 1 0 0 0 2 0v-.6c2.6-.1 5.7-.65 8.6-1.8v3.2a2.6 2.6 0 0 1-2.6 2.6H5a2.6 2.6 0 0 1-2.6-2.6Z\"/></svg>", "spin": "<svg class=\"ic i-spin\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 3.2a8.8 8.8 0 1 1 0 17.6 8.8 8.8 0 0 1 0-17.6Zm0 2.1a6.7 6.7 0 1 0 0 13.4 6.7 6.7 0 0 0 0-13.4Z\"/><path d=\"M12 12V6.6a5.4 5.4 0 0 1 5.4 5.4ZM12 12v5.4A5.4 5.4 0 0 1 6.6 12Z\"/><path d=\"M12 12h5.4a5.4 5.4 0 0 1-5.4 5.4ZM12 12H6.6A5.4 5.4 0 0 1 12 6.6Z\" opacity=\".45\"/><path d=\"M9.7 1h4.6L12 4.6Z\"/></svg>", "daily": "<svg class=\"ic i-daily\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"6.6\" y=\"2\" width=\"2.1\" height=\"4.6\" rx=\"1.05\"/><rect x=\"15.3\" y=\"2\" width=\"2.1\" height=\"4.6\" rx=\"1.05\"/><path fill-rule=\"evenodd\" d=\"M5.6 4.4h.4v1.2a1.65 1.65 0 0 0 3.3 0V4.4h5.4v1.2a1.65 1.65 0 0 0 3.3 0V4.4h.4a2.8 2.8 0 0 1 2.8 2.8v11.6a2.8 2.8 0 0 1-2.8 2.8H5.6a2.8 2.8 0 0 1-2.8-2.8V7.2a2.8 2.8 0 0 1 2.8-2.8ZM4.9 9.6v9.2c0 .4.3.7.7.7h12.8c.4 0 .7-.3.7-.7V9.6Zm10.66 1.9a.95.95 0 0 1 .13 1.34l-3.9 4.6a.95.95 0 0 1-1.42.04l-2.1-2.2a.95.95 0 1 1 1.37-1.31l1.37 1.43 3.21-3.78a.95.95 0 0 1 1.34-.12Z\"/></svg>", "weekly": "<svg class=\"ic i-weekly\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M8.3 2.6c1.5 0 2.7 1.3 3.7 3.1 1-1.8 2.2-3.1 3.7-3.1a2.6 2.6 0 0 1 1.9 4.4h1.6a1.8 1.8 0 0 1 1.8 1.8v1.6a1.2 1.2 0 0 1-1.2 1.2H13V7h-2v4.6H4.2A1.2 1.2 0 0 1 3 10.4V8.8A1.8 1.8 0 0 1 4.8 7h1.6a2.6 2.6 0 0 1 1.9-4.4Zm0 1.9a.7.7 0 0 0 0 1.4c.6.1 1.4.1 2 .1-.5-.9-1.2-1.5-2-1.5Zm7.4 0c-.8 0-1.5.6-2 1.5.6 0 1.4 0 2-.1a.7.7 0 0 0 0-1.4Z\"/><path d=\"M4.2 13.3H11v8.1H6.6a2.4 2.4 0 0 1-2.4-2.4ZM13 13.3h6.8v5.7a2.4 2.4 0 0 1-2.4 2.4H13Z\"/></svg>", "inv": "<svg class=\"ic i-inv\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3\" y=\"6.2\" width=\"11\" height=\"15\" rx=\"2.6\" opacity=\".4\"/><rect x=\"5.8\" y=\"4.4\" width=\"11\" height=\"15\" rx=\"2.6\" opacity=\".7\"/><path fill-rule=\"evenodd\" d=\"M11.4 2.5h6.8A2.8 2.8 0 0 1 21 5.3v11a2.8 2.8 0 0 1-2.8 2.8h-6.8a2.8 2.8 0 0 1-2.8-2.8v-11a2.8 2.8 0 0 1 2.8-2.8Zm3.4 4.6-.75 1.9-1.95.2 1.5 1.3-.45 1.95 1.65-1 1.65 1-.45-1.95 1.5-1.3-1.95-.2Z\"/></svg>", "ccs": "<svg class=\"ic i-ccs\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M7.2 2.5h9.6A2.7 2.7 0 0 1 19.5 5.2v13.6a2.7 2.7 0 0 1-2.7 2.7H7.2a2.7 2.7 0 0 1-2.7-2.7V5.2a2.7 2.7 0 0 1 2.7-2.7ZM12 6.6c-.3 0-.5.15-.6.4l-.95 2.1-2.3.27c-.55.06-.77.73-.37 1.1l1.7 1.6-.45 2.27c-.11.53.46.94.94.67l2.03-1.13 2.03 1.13c.48.27 1.05-.14.94-.67l-.45-2.27 1.7-1.6c.4-.37.18-1.04-.37-1.1l-2.3-.27-.95-2.1a.66.66 0 0 0-.6-.4ZM8 17.2a.9.9 0 0 0 0 1.8h8a.9.9 0 0 0 0-1.8Z\"/></svg>", "idx": "<svg class=\"ic i-idx\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2.4\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"8\" rx=\"2.4\" opacity=\".55\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"2.4\" opacity=\".55\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\" rx=\"2.4\"/></svg>", "trade": "<svg class=\"ic i-trade\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M15.3 2.9a1.1 1.1 0 0 1 1.55 0l3.8 3.8a1.1 1.1 0 0 1 0 1.55l-3.8 3.8a1.1 1.1 0 1 1-1.55-1.55l1.92-1.93H4.6a1.1 1.1 0 0 1 0-2.2h12.62L15.3 4.45a1.1 1.1 0 0 1 0-1.55Z\"/><path d=\"M8.7 12.1a1.1 1.1 0 0 1 0 1.55l-1.92 1.93H19.4a1.1 1.1 0 0 1 0 2.2H6.78l1.92 1.92a1.1 1.1 0 1 1-1.55 1.56l-3.8-3.8a1.1 1.1 0 0 1 0-1.56l3.8-3.8a1.1 1.1 0 0 1 1.55 0Z\" opacity=\".6\"/></svg>", "market": "<svg class=\"ic i-market\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M3 5a2 2 0 0 1 2-2h5.6a2 2 0 0 1 1.42.59l8.4 8.4a2 2 0 0 1 0 2.83l-5.6 5.6a2 2 0 0 1-2.83 0l-8.4-8.4A2 2 0 0 1 3 10.6Zm5.2 1.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z\"/></svg>", "guide": "<svg class=\"ic i-guide\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M2.5 5.6c0-.75.6-1.37 1.35-1.37 2.7 0 5 .7 7.05 2.1v14a12 12 0 0 0-7.05-2.1A1.35 1.35 0 0 1 2.5 16.9Z\"/><path d=\"M21.5 5.6c0-.75-.6-1.37-1.35-1.37-2.7 0-5 .7-7.05 2.1v14a12 12 0 0 1 7.05-2.1c.75 0 1.35-.6 1.35-1.33Z\" opacity=\".6\"/></svg>", "support": "<svg class=\"ic i-support\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 20.6c-.3 0-.6-.1-.84-.3C6.5 16.6 2.6 13.4 2.6 9.1A5.1 5.1 0 0 1 7.7 4c1.7 0 3.2.8 4.3 2.1A5.6 5.6 0 0 1 16.3 4a5.1 5.1 0 0 1 5.1 5.1c0 4.3-3.9 7.5-8.56 11.2-.24.2-.54.3-.84.3ZM12 9.3a.95.95 0 0 0-.95.95v1.3h-1.3a.95.95 0 0 0 0 1.9h1.3v1.3a.95.95 0 0 0 1.9 0v-1.3h1.3a.95.95 0 0 0 0-1.9h-1.3v-1.3A.95.95 0 0 0 12 9.3Z\"/></svg>", "server": "<svg class=\"ic i-server\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M6 3.5h12A3.5 3.5 0 0 1 21.5 7v7.5A3.5 3.5 0 0 1 18 18h-6.2l-4.3 3.1c-.6.43-1.5 0-1.5-.76V18A3.5 3.5 0 0 1 2.5 14.5V7A3.5 3.5 0 0 1 6 3.5Zm2.8 5.4a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Zm6.4 0a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Z\"/></svg>", "invite": "<svg class=\"ic i-invite\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"9.5\" cy=\"7.6\" r=\"4.4\"/><path d=\"M1.8 19.4c0-3.6 3.4-6 7.7-6s7.7 2.4 7.7 6c0 .8-.6 1.4-1.4 1.4H3.2c-.8 0-1.4-.6-1.4-1.4Z\"/><path d=\"M19 8.3c.55 0 1 .45 1 1v1.7h1.7a1 1 0 0 1 0 2H20v1.7a1 1 0 0 1-2 0V13h-1.7a1 1 0 0 1 0-2H18V9.3c0-.55.45-1 1-1Z\" opacity=\".6\"/></svg>", "memb": "<svg class=\"ic i-memb\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 3.6a1.3 1.3 0 0 1 1.13.66l2.9 5.1 3.85-2.7a1.15 1.15 0 0 1 1.8 1.12l-1.55 9.5a1.5 1.5 0 0 1-1.48 1.26H5.35a1.5 1.5 0 0 1-1.48-1.26L2.32 7.78a1.15 1.15 0 0 1 1.8-1.12l3.85 2.7 2.9-5.1A1.3 1.3 0 0 1 12 3.6Zm0 7.9a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z\"/><rect x=\"5\" y=\"19.6\" width=\"14\" height=\"1.9\" rx=\".95\" opacity=\".6\"/></svg>", "perfil": "<svg class=\"ic i-perfil\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm0 4.3a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm0 8.2c-2.3 0-4.3 1-5.4 2.6a7.4 7.4 0 0 0 10.8 0c-1.1-1.6-3.1-2.6-5.4-2.6Z\"/></svg>", "ajustes": "<svg class=\"ic i-ajustes\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3\" y=\"5.6\" width=\"18\" height=\"2.4\" rx=\"1.2\" opacity=\".45\"/><rect x=\"3\" y=\"11\" width=\"18\" height=\"2.4\" rx=\"1.2\" opacity=\".45\"/><rect x=\"3\" y=\"16.4\" width=\"18\" height=\"2.4\" rx=\"1.2\" opacity=\".45\"/><circle cx=\"15.5\" cy=\"6.8\" r=\"3\"/><circle cx=\"8.5\" cy=\"12.2\" r=\"3\"/><circle cx=\"14\" cy=\"17.6\" r=\"3\"/></svg>", "tema": "<svg class=\"ic i-tema\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M12 2.5c5.3 0 9.5 3.9 9.5 8.6 0 3-2.4 5.1-5.3 5.1h-1.8c-.8 0-1.3.6-1.3 1.3 0 .3.1.6.3.9.3.4.5.9.5 1.4 0 1-.8 1.8-1.9 1.8A9.5 9.5 0 0 1 12 2.5ZM7.3 9.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm3.3-3.6a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm4.6.6a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z\"/></svg>", "regalo": "<svg class=\"ic i-regalo\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M8.3 2.6c1.5 0 2.7 1.3 3.7 3.1 1-1.8 2.2-3.1 3.7-3.1a2.6 2.6 0 0 1 1.9 4.4h1.6a1.8 1.8 0 0 1 1.8 1.8v1.6a1.2 1.2 0 0 1-1.2 1.2H13V7h-2v4.6H4.2A1.2 1.2 0 0 1 3 10.4V8.8A1.8 1.8 0 0 1 4.8 7h1.6a2.6 2.6 0 0 1 1.9-4.4Zm0 1.9a.7.7 0 0 0 0 1.4c.6.1 1.4.1 2 .1-.5-.9-1.2-1.5-2-1.5Zm7.4 0c-.8 0-1.5.6-2 1.5.6 0 1.4 0 2-.1a.7.7 0 0 0 0-1.4Z\"/><path d=\"M4.2 13.3H11v8.1H6.6a2.4 2.4 0 0 1-2.4-2.4ZM13 13.3h6.8v5.7a2.4 2.4 0 0 1-2.4 2.4H13Z\"/></svg>", "chispa": "<svg class=\"ic i-chispa\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M10.2 3.4c.25-.85 1.45-.85 1.7 0l1.1 3.7a5 5 0 0 0 3.4 3.4l3.7 1.1c.85.25.85 1.45 0 1.7l-3.7 1.1a5 5 0 0 0-3.4 3.4l-1.1 3.7c-.25.85-1.45.85-1.7 0l-1.1-3.7a5 5 0 0 0-3.4-3.4l-3.7-1.1c-.85-.25-.85-1.45 0-1.7l3.7-1.1a5 5 0 0 0 3.4-3.4Z\"/><path d=\"M18.7 1.8c.1-.35.6-.35.7 0l.4 1.3c.15.5.55.9 1.05 1.05l1.3.4c.35.1.35.6 0 .7l-1.3.4c-.5.15-.9.55-1.05 1.05l-.4 1.3c-.1.35-.6.35-.7 0l-.4-1.3a1.6 1.6 0 0 0-1.05-1.05l-1.3-.4c-.35-.1-.35-.6 0-.7l1.3-.4c.5-.15.9-.55 1.05-1.05Z\" opacity=\".6\"/></svg>", "nft": "<svg class=\"ic i-nft\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M7.4 2.5h9.2A2.9 2.9 0 0 1 19.5 5.4v13.2a2.9 2.9 0 0 1-2.9 2.9H7.4a2.9 2.9 0 0 1-2.9-2.9V5.4a2.9 2.9 0 0 1 2.9-2.9Zm1.95 6.2a1 1 0 0 0-.7 1.7L10.24 12l-1.6 1.6a1 1 0 1 0 1.42 1.42L11.66 13.4l1.6 1.62a1 1 0 0 0 1.42-1.42L13.07 12l1.6-1.6a1 1 0 0 0-1.41-1.42l-1.6 1.6-1.6-1.6a1 1 0 0 0-.71-.28Z\"/></svg>"};
// CAMBIÁ ESTO: menú de arriba → [título, [[grupo, [[icono, opción, link]]]]] (los nombres están en TEXTOS)
const MENUS = [
  ["m_col", [["g_col", [["inv", "o_inv", "#inventario"], ["ccs", "o_ccs", "#ccs"], ["idx", "o_idx", "#index"]]], ["g_top", [["top", "o_top", "#top"]]]]],
  ["m_com", [["g_com", [["trade", "o_trade", "#comandos"], ["market", "o_market", "#mercado"]]]]],
  ["m_games", []],
  ["m_res", [["g_about", [["guide", "o_guide", "#comandos"], ["support", "o_support", "#membresias"]]],
             ["g_discord", [["server", "o_server", "#comandos"], ["invite", "o_invite", "#comandos"]]]]]
];
ICO.top = '<svg class="ic i-top" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3.2h10a1 1 0 0 1 1 1v1.1h2.2a1 1 0 0 1 1 1.1c-.2 2.6-1.8 4.4-4.1 4.8a6.1 6.1 0 0 1-4.1 3.1v2.4h2.3c1 0 1.8.8 1.8 1.8v1.8a.9.9 0 0 1-.9.9H6.8a.9.9 0 0 1-.9-.9v-1.8c0-1 .8-1.8 1.8-1.8H10v-2.4a6.1 6.1 0 0 1-4.1-3.1c-2.3-.4-3.9-2.2-4.1-4.8a1 1 0 0 1 1-1.1H5V4.2a1 1 0 0 1 1-1Zm-2 4.1H4c.3 1.1 1 1.9 1.9 2.3A6 6 0 0 1 5 7.3Zm14 0h-1a6 6 0 0 1-.4 2.3c.9-.4 1.6-1.2 1.9-2.3Z"/></svg>';
const cont = document.getElementById("menus");
function construirMenus() {
  cont.replaceChildren();
  for (const [titulo, grupos] of MENUS) {
    const m = document.createElement("span");
    m.className = "menu";
    m.innerHTML = `<button aria-expanded="false">${tr(titulo)} <i class="flecha"></i></button><div class="panel">` +
      grupos.map(([g, ops]) => `<div class="grupo"><small>${tr(g)}</small>${ops.map(([ico, o, href]) => `<a href="${href}">${ICO[ico] || ico} ${tr(o)}</a>`).join("")}</div>`).join("") + `</div>`;
    m.addEventListener("mouseenter", () => {
      for (const otro of cont.children) if (otro !== m) otro.classList.remove("abierto");
    });
    cont.appendChild(m);
  }
}
construirMenus();
addEventListener("click", e => {
  const boton = e.target.closest(".menu button");
  for (const m of cont.children) {
    const abrir = boton && m.contains(boton) && !m.classList.contains("abierto");
    m.classList.toggle("abierto", !!abrir);
    m.firstChild.setAttribute("aria-expanded", !!abrir);
  }
});
// cuadradito de acciones
const acciones = document.getElementById("acciones");
const abrir = document.getElementById("abrir");
abrir.addEventListener("click", () => {
  // en la compu (con mouse) se abre solo al pasar el mouse: el clic no lo deja abierto
  if (matchMedia("(hover:hover) and (min-width:801px)").matches) { acciones.classList.remove("abierto"); abrir.setAttribute("aria-expanded", "false"); return; }
  // en el celu (sin mouse) se abre directo la ventana "Tus recompensas"
  acciones.classList.remove("abierto"); abrir.setAttribute("aria-expanded", "false"); abrir.blur(); accModal(); return;
  const ab = acciones.classList.toggle("abierto");
  abrir.setAttribute("aria-expanded", ab);
  if (!ab) abrir.blur();
});
document.addEventListener("pointerdown", e => {
  if (acciones.classList.contains("abierto") && !acciones.contains(e.target)) {
    acciones.classList.remove("abierto");
    abrir.setAttribute("aria-expanded", "false");
    abrir.blur();
  }
});
// COMANDOS DESDE LA PÁGINA: Drop, Work, Spin, Daily y Weekly los hace el bot de verdad (lo mismo que en Discord)
// si el bot todavía no tiene el webapi.js nuevo, se copian como antes
const CMD_WEB = true;
const CW = { faltan: {}, desde: 0, ocupado: false, sinWeb: false, reloj: null };
function cwPuede() { const s = sesionDiscord(); return !CW.sinWeb && (enPrueba() || (CMD_WEB && modoReal && !!(s && s.tok))); }
const cwEn = () => idioma === "en";
const cwTiempo = ms => { const s = Math.ceil(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : m ? `${m}m ${s % 60}s` : `${s % 60}s`; };
// el texto del bot (con negritas, emojis de Discord, links...) a algo lindo y seguro
function cwTexto(t) {
  let h = apEsc(String(t || "").split("\n").filter(l => !/Join Support Server|\]\(https:\/\/ko-fi\.com/i.test(l)).join("\n"));
  h = h.replace(/&lt;(a?):(\w+):(\d+)&gt;/g, (_, a, n, id) => `<img class="cw-emo" alt="${n}" src="https://cdn.discordapp.com/emojis/${id}.${a ? "gif" : "webp"}?size=48">`)
    .replace(/&lt;t:(\d+)(?::\w)?&gt;/g, (_, s) => new Date(s * 1000).toLocaleString(cwEn() ? "en" : "es"))
    .replace(/&lt;[@#][!&amp;]*\d+&gt;/g, "")
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_, x, u) => `<a href="${u}" target="_blank" rel="noopener">${x}</a>`)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__(.+?)__/g, "<u>$1</u>").replace(/(^|[\s(])[*_](\S.*?\S|\S)[*_](?=[\s).,!?]|$)/gm, "$1<i>$2</i>")
    .replace(/`([^`]+)`/g, "<code>$1</code>").replace(/^-# (.*)$/gm, "<small>$1</small>").replace(/^#{1,3} (.*)$/gm, "<b>$1</b>")
    .replace(/\n{3,}/g, "\n\n").trim().replace(/\n/g, "<br>");
  return h;
}
function cwIco(cmd) { const b = acciones.querySelector(`[data-cmd="/${cmd}"] svg`); return b ? b.outerHTML : ""; }
// la foto que manda el bot: si es de la API de Martin pasa por imgApi; si es de otro lado (Discord, imgchest…) va tal cual
function cwImg(u) { u = String(u || ""); if (!u || /^data:/.test(u)) return u; try { return new URL(u).origin === new URL(API).origin ? (imgApi(u) || u) : u; } catch { return u; } }
function cwCuerpo() { return campo("cmd-web").querySelector(".ap-cuerpo"); }
function cwCab(cmd, titulo, sub) {
  return `<header class="ap-cab"><div class="ap-mini cw-mini">${cwIco(cmd)}</div><div class="ap-cab-t"><h3>${apEsc(titulo)}</h3>${sub ? `<p>${sub}</p>` : ""}</div></header>`;
}
const CW_NOMBRE = { drop: "Drop", work: "Work", spin: "Spin", choicedrop: "Choice Drop", daily: "Daily", weekly: "Weekly" };
// en el modo prueba no se toca el bot: inventa un resultado con cartas del Índice
function cwSimular(cmd) {
  const pool = catalogo.filter(c => c[7]), carta = () => { const c = pool[Math.floor(Math.random() * pool.length)] || catalogo[0]; return { id: c[8], idol: c[0], grupo: c[1], era: c[2], evento: c[4], rareza: c[3], copia: 1 + Math.floor(Math.random() * 40), img: c[7] }; };
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  if (cmd === "choicedrop") { const a = carta(), b = carta(); CW.prueba = [a, b];
    return { comando: cmd, elegir: true, img: null, prueba: [a, b], opciones: [a, b].map((c, i) => ({ n: i + 1, txt: `<:MaCards:1551313778497298522> | <:copy:1551310664138625054> ${c.copia} | ${c.rareza}<:Star:1539115583789080648>\n${c.idol} | ${c.grupo} | ${c.era || c.evento || "—"}` })), quedan: 30000, faltan: {} }; }
  const x = { drop: { cartas: [carta()], coins: 0, tinkets: 0 }, work: { cartas: [], coins: r(40, 70), tinkets: 0 }, spin: { cartas: [], coins: r(500, 1000), tinkets: 0 },
    daily: { cartas: [carta()], coins: r(1000, 1500), tinkets: r(15, 40) }, weekly: { cartas: [carta(), carta()], coins: r(1000, 1500), tinkets: r(20, 50) } }[cmd];
  return { comando: cmd, mensajes: [{ titulo: "", desc: cwEn() ? "(Test mode: nothing was saved in the bot.)" : "(Modo prueba: no se guardó nada en el bot.)" }], packs: [], faltan: {}, ...x };
}
// lo que ganaste con un comando aparece en tu inventario al toque, y después se trae todo del bot
// (otra vez a los 2 segundos, por si el bot todavía estaba terminando de guardar)
const cwRecientes = []; // cartas que acabas de ganar: se muestran aunque el bot tarde un poco en devolverlas
function cwSumarAlInv(r) {
  try {
    const d = ultimoYo && ultimoYo.datos;
    if (d) {
      const ya = new Set((d.cartas || []).map(c => c.codigo));
      const nuevas = (r.cartas || []).filter(c => c && c.codigo && !ya.has(c.codigo));
      for (const c of nuevas) cwRecientes.push({ c, t: Date.now() });
      if (nuevas.length) d.cartas = [...nuevas, ...(d.cartas || [])];
      if (r.total) { if (r.total.coins != null) d.coins = r.total.coins; if (r.total.tinkets != null) d.tinkets = r.total.tinkets; }
      if (r.packs?.length) {
        d.items = d.items || { packs: [], otros: [] }; d.items.packs = d.items.packs || [];
        for (const p of r.packs) if (p && p.codigo && !d.items.packs.some(x => x.codigo === p.codigo)) d.items.packs.push(p);
      }
      ultimoYo.texto = JSON.stringify(d); ultimoYo.t = Date.now();
      aplicarYo(d);
    }
  } catch (e) { console.warn("inventario:", e); }
  cargarYo(true).catch(() => {});
  setTimeout(() => { cargarYo(true).catch(() => {}); }, 2000);
}
// la foto de la carta en un tamaño que alcanza para la ventanita (la original es enorme y tarda)
function cwFotoCarta(c) { const u = imgApi(c.img) || c.img || ""; try { return grandeApi(u); } catch { return u; } }
// baja las fotos del resultado (sigue la ruedita mientras tanto, como mucho 3 segundos)
function cwPrecargar(r) {
  const urls = [...(r.cartas || []).slice(0, 4).map(c => (r.cartas.length === 1 ? cwFotoCarta(c) : imgApi(c.img) || c.img)), ...(r.packs || []).slice(0, 4).map(p => p.img)].filter(Boolean);
  if (!urls.length) return Promise.resolve();
  const una = u => new Promise(ok => { const im = new Image(); im.onload = im.onerror = () => ok(); im.src = u; (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(ok); });
  return Promise.race([Promise.all(urls.map(una)), new Promise(ok => setTimeout(ok, 3000))]);
}
async function cwHacer(cmd) {
  if (CW.ocupado) return;
  const en = cwEn(), d = campo("cmd-web");
  CW.ocupado = true; CW.cmd = cmd;
  cwCuerpo().innerHTML = `<div class="ap-cargando" aria-label="${en ? "Loading" : "Cargando"}"></div>`;
  if (!d.open) d.showModal();
  try {
    const r = enPrueba() ? await new Promise(ok => setTimeout(() => ok(cwSimular(cmd)), cmd === "spin" ? 1500 : 600)) : await apPost("/api/comandos/" + cmd, {});
    CW.ocupado = false;
    if (r.faltan && Object.keys(r.faltan).length) { CW.faltan = r.faltan; CW.desde = Date.now(); }
    else if (enPrueba()) { const resto = {}; for (const [k, v] of Object.entries(CW.faltan)) resto[k] = Math.max(0, v - (Date.now() - CW.desde)); CW.faltan = { ...resto, [cmd]: { drop: 6e5, work: 6e5, spin: 216e5, choicedrop: 216e5, daily: 432e5, weekly: 6048e5 }[cmd] }; CW.desde = Date.now(); }
    cwPintarRelojes();
    await cwPrecargar(r); // la carta ya cargada antes de mostrar el resultado: sale todo de una
    cwResultado(r);
    if (!enPrueba() && (r.cartas?.length || r.coins || r.tinkets || r.packs?.length)) cwSumarAlInv(r);
  } catch (e) {
    CW.ocupado = false;
    if (e.status === 404 && e.message === "viejo") { CW.sinWeb = true; d.close(); return cwCopiar(cmd); }
    cwCuerpo().innerHTML = cwCab(cmd, en ? "Something went wrong" : "Algo salió mal", "") + `<p class="ap-p">${apEsc(e.message)}</p><button type="button" class="ap-boton cw-listo">${en ? "Close" : "Cerrar"}</button>`;
  }
}
function cwResultado(r) {
  if (r.elegir) return cwElegir(r);
  const en = cwEn(), cmd = r.comando;
  const m = (r.mensajes || []).filter(x => x.titulo || x.desc || (x.campos || []).length);
  const titulo = (m.find(x => x.titulo) || {}).titulo || CW_NOMBRE[cmd];
  const chips = [];
  if (r.coins > 0) chips.push(`<span class="cw-chip">+${r.coins.toLocaleString()} Cowons</span>`);
  if (r.tinkets > 0) chips.push(`<span class="cw-chip">+${r.tinkets.toLocaleString()} Tinkets</span>`);
  for (const p of r.packs || []) chips.push(`<span class="cw-chip">${p.img ? `<img src="${apEsc(p.img)}" alt="">` : ""}${apEsc(p.nombre || p.tipo)}</span>`);
  const texto = m.map(x => `<div class="cw-msj">${x.desc ? cwTexto(x.desc) : ""}${(x.campos || []).map(f => `<p><b>${cwTexto(f.n)}</b><br>${cwTexto(f.v)}</p>`).join("")}</div>`).join("");
  const cartas = r.cartas || [];
  const foto = !cartas.length && r.img ? `<img class="cw-foto" alt="" src="${apEsc(cwImg(r.img))}">` : "";
  const voto = r.votar ? `<a class="ap-boton cw-votar" href="${apEsc(r.votar)}" target="_blank" rel="noopener">${en ? "Vote on top.gg" : "Votar en top.gg"}</a><button type="button" class="ap-boton cw-otra" data-cmd="${cmd}">${en ? "I voted, claim it" : "Ya voté, reclamar"}</button>` : "";
  // daily y weekly: siempre la ventanita de premios (con todas las cartas que te tocaron, aunque sea 1)
  if ((cmd === "daily" || cmd === "weekly") && !r.votar && (cartas.length || r.coins > 0 || r.tinkets > 0 || (r.packs || []).length)) { campo("cmd-web").classList.remove("cw-una-d", "cw-work-d"); return cwPremios(r, m); }
  if (cartas.length === 1 && !r.votar) return cwUna(r, m, chips);
  campo("cmd-web").classList.remove("cw-una-d", "cw-work-d");
  if (cmd === "work" && r.coins > 0 && m.length) return cwWork(r, m);
  campo("cmd-web").classList.remove("cw-premios-d");
  campo("cmd-web").classList.toggle("cw-con-cartas", !!cartas.length);
  cwCuerpo().innerHTML = cwCab(cmd, titulo.replace(/<a?:\w+:\d+>\s*/g, ""), chips.length ? `<span class="cw-chips">${chips.join("")}</span>` : "") +
    texto + foto + (cartas.length ? `<div class="ap-grilla ap-res"></div>` : "") +
    (voto ? `<footer class="cw-pie">${voto}</footer>` : `<footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Done" : "¡Genial!"}</button></footer>`);
  if (cartas.length) cwCuerpo().querySelector(".ap-grilla").append(...cartas.map(c => apCarta(c)));
}
// el work ordenadito: lo que hicieron, lo que ganaron grande, el extra y cuánto tienes ahora (con los textos del bot)
function cwWork(r, m) {
  const en = cwEn(), d = campo("cmd-web");
  d.classList.remove("cw-premios-d", "cw-con-cartas", "cw-una-d"); d.classList.add("cw-work-d");
  const lineas = String(m[0].desc || "").split("\n").map(l => l.trim()).filter(Boolean);
  const emo = (/<a?:\w+:\d+>/.exec(m[0].desc || "") || ["<:Cowon:1551328807787438141>"])[0];
  const esTotal = l => /^(total|\*\*total)/i.test(l.replace(/<[^>]+>/g, "").trim());
  const principal = lineas[0] || "";
  // "rome y Martin han trabajado tocando un par de beats, han ganado 🪙 +55" → arriba va lo que hicieron, el número va grande abajo
  const corte = principal.search(/,\s*(han ganado|and earned|e ganharam|ganaron|earned)/i);
  const titulo = corte > 0 ? principal.slice(0, corte) : principal.replace(/<a?:\w+:\d+>\s*\*\*\+?\d[\d.,]*\*\*/g, "").trim();
  const base = (/\+(\d[\d.,]*)/.exec(corte > 0 ? principal.slice(corte) : "") || [])[1];
  const extras = lineas.slice(1).filter(l => !esTotal(l));
  const t = (m[0].titulo || "").replace(/<a?:\w+:\d+>\s*/g, "").trim();
  const loc = en ? "en" : "es", num = x => Number(String(x).replace(/[.,]/g, "")).toLocaleString(loc);
  // cada renglón del extra: el texto a la izquierda y el +número a la derecha
  const filas = [];
  if (base) filas.push([en ? "For working" : "Por trabajar", "+" + num(base)]);
  for (const l of extras) {
    const n = (/\+\s*(\d[\d.,]*)/.exec(l.replace(/<a?:\w+:\d+>/g, "")) || [])[1];
    const txt = l.replace(/<a?:\w+:\d+>/g, "").replace(/\*{0,2}\+\s*\d[\d.,]*\*{0,2}/g, "").replace(/\s*(earned|ganó|ganaron|han ganado|ganaste|ganhou|ganharam)?\s*(an |un |uns )?(extra)?\s*(de)?\s*$/i, "").replace(/^(and being|y siendo|siendo|e sendo)\s+/i, "").trim();
    filas.push([txt || (en ? "Extra" : "Extra"), n ? "+" + num(n) : ""]);
  }
  const foto = r.img ? apEsc(cwImg(r.img)) : "";
  d.querySelector(".ap-cuerpo").innerHTML = `<div class="cw-wk">
    <div class="cw-wk-hero">
      <div class="cw-wk-img cw-wk-ico">${cwIco("work")}</div>
      <div class="cw-wk-gana"><small>${en ? "You earned" : "Ganaste"}</small><b>+${num(r.coins)}</b><span>${cwTexto(emo)} Cowons</span></div>
    </div>
    <p class="cw-wk-t"><span class="cw-wk-tag">${cwIco("work")}${en ? "Work done" : "Trabajo hecho"}</span>${cwTexto(titulo)}</p>
    ${t && !/^work$/i.test(t) ? `<p class="cw-wk-sub">${apEsc(t)}</p>` : ""}
    ${filas.length > 1 ? `<dl class="cw-wk-filas">${filas.map(([k, v]) => `<div><dt>${cwTexto(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
    ${r.total && r.total.coins != null ? `<div class="cw-wk-ahora"><span>${en ? "You now have" : "Ahora tienes"}</span><b>${cwTexto(emo)} ${num(r.total.coins)}</b></div>` : ""}
  </div><footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Done" : "¡Genial!"}</button></footer>`;
}
// choicedrop: las 2 cartas lado a lado, tocas la que quieres antes de que se acabe el tiempo
function cwElegir(r) {
  const en = cwEn(), d = campo("cmd-web"), ms = Math.max(0, r.quedan || 30000);
  d.classList.remove("cw-premios-d", "cw-con-cartas", "cw-una-d", "cw-work-d"); d.classList.add("cw-elegir-d");
  if (!d.dataset.elegir) { d.dataset.elegir = 1; d.addEventListener("click", e => { const b = e.target.closest(".cw-el-op"); if (b && !b.disabled) cwElegido(Number(b.dataset.o)); }); }
  const foto = r.img ? apEsc(cwImg(r.img)) : "";
  const op = (o, i) => {
    const [l1 = "", l2 = ""] = String(o.txt || "").split("\n");
    const [idol = "", grupo = "", era = ""] = l2.split("|").map(x => x.trim());
    const pr = r.prueba && r.prueba[i];
    const img = foto ? `<span class="cw-el-img" style="background-image:url('${foto}');background-position:${i ? "100%" : "0%"} 50%"></span>` : pr && pr.img ? `<span class="cw-el-img"><img alt="" src="${apEsc(imgApi(pr.img) || pr.img)}"></span>` : `<span class="cw-el-img"></span>`;
    return `<button type="button" class="cw-el-op" data-o="${o.n}">${img}<span class="cw-el-n">${o.n}</span><span class="cw-el-i"><b>${apEsc(idol)}</b><small>${apEsc([grupo, era].filter(Boolean).join(" · "))}</small>${(() => { const x = /(\d+)\s*\|\s*(\d+)/.exec(l1.replace(/<a?:\w+:\d+>/g, "")); if (!x) return ""; const e = l1.match(/<a?:\w+:\d+>/g) || []; const copia = e.find(z => /copy/i.test(z)) || "", estrella = e.find(z => /star/i.test(z)) || ""; return `<em>${copia ? cwTexto(copia) : "#"}${x[1]}<i class="cw-el-sep"></i>${x[2]}${estrella ? cwTexto(estrella) : "⭐"}</em>`; })()}</span></button>`;
  };
  cwCuerpo().innerHTML = cwCab("choicedrop", "Choice Drop", en ? "Pick the card you want" : "Elige la carta que quieres") +
    `<div class="cw-el-tiempo" style="--t:${ms}ms"><i></i></div><div class="cw-el">${(r.opciones || []).map(op).join("")}</div>`;
  if (foto) { const im = new Image(); im.onload = () => { const a = (im.naturalWidth / 2) / im.naturalHeight; if (a > .3 && a < 2) for (const x of cwCuerpo().querySelectorAll(".cw-el-img")) x.style.aspectRatio = a; }; im.src = foto; }
  clearTimeout(CW.elT);
  CW.elT = setTimeout(() => { if (d.classList.contains("cw-elegir-d") && cwCuerpo().querySelector(".cw-el")) cwCuerpo().innerHTML = cwCab("choicedrop", en ? "Time's up" : "Se acabó el tiempo", "") + `<p class="ap-p">${en ? "You didn't pick a card in time, so both went away." : "No elegiste a tiempo, así que las 2 cartas se fueron."}</p><footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Close" : "Cerrar"}</button></footer>`; }, ms + 300);
}
async function cwElegido(o) {
  if (CW.ocupado) return;
  const en = cwEn(), caja = cwCuerpo().querySelector(".cw-el");
  if (!caja) return;
  CW.ocupado = true; clearTimeout(CW.elT);
  for (const b of caja.querySelectorAll("button")) { b.disabled = true; b.classList.toggle("cw-el-si", b.dataset.o === String(o)); }
  try {
    const r = enPrueba() ? await new Promise(ok => setTimeout(() => ok({ comando: "choicedrop", mensajes: [], cartas: [CW.prueba[o - 1]], packs: [], coins: 0, tinkets: 0, faltan: {} }), 500)) : await apPost("/api/comandos/choicedrop/elegir", { opcion: o });
    CW.ocupado = false;
    if (r.faltan && Object.keys(r.faltan).length) { CW.faltan = r.faltan; CW.desde = Date.now(); cwPintarRelojes(); }
    campo("cmd-web").classList.remove("cw-elegir-d");
    cwResultado(r);
    if (!enPrueba() && r.cartas?.length) cwSumarAlInv(r);
  } catch (e) {
    CW.ocupado = false;
    campo("cmd-web").classList.remove("cw-elegir-d");
    cwCuerpo().innerHTML = cwCab("choicedrop", en ? "Something went wrong" : "Algo salió mal", "") + `<p class="ap-p">${apEsc(e.message)}</p><footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Close" : "Cerrar"}</button></footer>`;
  }
}
// daily y weekly: las cartas en fila y abajo los premios, cada cosa una sola vez
function cwPremios(r, m) {
  const en = cwEn(), d = campo("cmd-web"), cartas = r.cartas || [], loc = en ? "en" : "es";
  const num = x => Number(x).toLocaleString(loc, { useGrouping: "always" });
  d.classList.remove("cw-con-cartas", "cw-una-d", "cw-work-d"); d.classList.add("cw-premios-d");
  const desc = m.map(x => x.desc || "").join("\n");
  const emoDe = re => (re.exec(desc) || [])[0] || "";
  const eCowon = emoDe(/<a?:cowons?\w*:\d+>/i) || "<:Cowon:1551328807787438141>", eTinket = emoDe(/<a?:tinkets?\w*:\d+>/i) || "<:Tinket:1551332057509007360>";
  // los packs iguales van juntos con su cantidad (Birthday Pack x2)
  const packs = new Map();
  for (const p of r.packs || []) { const k = p.tipo || p.nombre; const x = packs.get(k) || { ...p, n: 0 }; x.n++; packs.set(k, x); }
  const item = (ico, n, t) => `<span class="cw-p2-it"><span class="cw-p2-ico">${ico}</span><b>${n}</b> ${t}</span>`;
  const items = [];
  if (r.coins > 0) items.push(item(cwTexto(eCowon), "+" + num(r.coins), "Cowons"));
  if (r.tinkets > 0) items.push(item(cwTexto(eTinket), "+" + num(r.tinkets), "Tinkets"));
  for (const p of packs.values()) items.push(item(p.img ? `<img src="${apEsc(p.img)}" alt="">` : "📦", "x" + p.n, apEsc(p.nombre || p.tipo)));
  const titulo = ((m.find(x => x.titulo) || {}).titulo || CW_NOMBRE[r.comando]).replace(/<a?:\w+:\d+>\s*/g, "");
  const n = cartas.length;
  const volver = `<button type="button" class="cw-volver" aria-label="${en ? "Back" : "Volver"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>`;
  d.querySelector(".ap-cuerpo").innerHTML = `<h3 class="cw-dp-tit">${volver}/${apEsc(r.comando)}</h3><div class="cw-p2">
    <span class="cw-dp-tag">${cwIco(r.comando)}${apEsc(titulo)}</span>
    <h3 class="cw-p2-tit">${n ? (en ? `${n} new ${n === 1 ? "card" : "cards"}` : `${n} ${n === 1 ? "carta nueva" : "cartas nuevas"}`) : (en ? "Rewards claimed" : "Recompensas cobradas")}</h3>
    ${items.length ? `<div class="cw-p2-items">${items.join("")}</div>` : ""}
    ${n ? `<div class="cw-p-cartas cw-p2-cartas${n === 1 ? " cw-p2-una" : ""}"></div>` : ""}
  </div><footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Done" : "¡Genial!"}</button></footer>`;
  if (n) d.querySelector(".cw-p-cartas").append(...cartas.map(c => apCarta(c)));
}
// una sola carta (el drop): la carta grande y sus datos al lado
function cwUna(r, m, chips) {
  const en = cwEn(), c = r.cartas[0], d = campo("cmd-web");
  d.classList.remove("cw-premios-d", "cw-con-cartas", "cw-work-d"); d.classList.add("cw-una-d");
  // del mensaje del bot queda solo lo extra (por ejemplo una insignia nueva); lo demás ya está en la ficha
  const extra = m.map(x => String(x.desc || "").split(/\n\s*\n/).slice(1).join("\n\n")).map(t => cwTexto(t)).filter(Boolean);
  const fila = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "";
  const fecha = new Date(c.obtenida || Date.now()).toLocaleString(en ? "en" : "es", { dateStyle: "short", timeStyle: "short" });
  const foto = apEsc(cwFotoCarta(c));
  const estrella = cwTexto("<:Star:1539115583789080648>");
  const caja = (k, v, x = "") => `<div class="cw-dp-c${x}"><small>${k}</small><b>${v}</b></div>`;
  const lista = [[en ? "Card ID" : "ID de la carta", apEsc(c.codigo || "")],
    [en ? "Group" : "Grupo", apEsc(c.grupo || "")], ["Era", apEsc(c.era || "")], [en ? "Event" : "Evento", apEsc(c.evento || (en ? "No event" : "Sin evento"))],
    [tr("d_obt"), apEsc(fecha)]].filter(x => x[1]).map(([k, v]) => `<div><dt>${apEsc(k)}</dt><dd>${v}</dd></div>`).join("");
  cwCuerpo().innerHTML = `<h3 class="cw-dp-tit"><button type="button" class="cw-volver" aria-label="${en ? "Back" : "Volver"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>/${apEsc(r.comando)}</h3><div class="cw-dp">
    <div class="cw-dp-hero"${foto ? ` style="--foto:url('${foto}')"` : ""}>
      ${foto ? `<img class="cw-dp-img" alt="${apEsc(c.idol)}" src="${foto}">` : ""}
    </div>
    <div class="cw-dp-info">
      <span class="cw-dp-tag">${cwIco(r.comando)}${en ? "New card" : "Carta nueva"}</span>
      <h3 class="cw-dp-idol">${apEsc(c.idol)}</h3>
      <p class="cw-dp-sub">${apEsc([c.grupo, c.era].filter(Boolean).join(" · "))}</p>
      <div class="cw-dp-pills">
        ${c.copia != null ? `<span>${en ? "Copy" : "Copia"} <b>#${apEsc(c.copia)}</b></span>` : ""}
        <span>${en ? "Rarity" : "Rareza"} <b class="cw-dp-est">${estrella.repeat(Math.max(1, Math.min(3, Number(c.rareza) || 1)))}</b></span>
      </div>
      <dl class="cw-dp-lista">${lista}</dl>
      ${chips.length ? `<div class="cw-chips cw-dp-chips">${chips.join("")}</div>` : ""}
      ${extra.length ? `<div class="cw-msj cw-dp-msj">${extra.join("<br>")}</div>` : ""}
    </div>
  </div><footer class="ap-pie"><button type="button" class="ap-boton cw-listo">${en ? "Done" : "¡Genial!"}</button></footer>`;
  const idb = cwCuerpo().querySelector(".cw-dp-id");
  if (idb) idb.addEventListener("click", async () => { try { await navigator.clipboard.writeText(idb.dataset.copiar); idb.classList.add("ok"); setTimeout(() => idb.classList.remove("ok"), 1200); } catch {} });
  if (!foto) { const t = apCarta(c); t.querySelector(".copia-n")?.remove(); cwCuerpo().querySelector(".cw-dp-hero").append(t); }
}
// el reloj de cada botón: cuánto falta para poder usarlo otra vez
function cwPintarRelojes() {
  let alguno = false;
  const sabe = cwPuede() && (enPrueba() || CW.desde > 0);
  for (const b of document.querySelectorAll("#acciones [data-cmd], #acc-modal [data-cmd]")) {
    const c = b.dataset.cmd.slice(1), ms = (CW.faltan[c] || 0) - (Date.now() - CW.desde);
    const s = b.querySelector(".cw-est");
    const espera = sabe && ms > 0;
    if (espera) alguno = true;
    // los que todavía no se pueden usar quedan bloqueados (así no se aprieta dos veces ni se bugea)
    if (b.closest("#acc-modal")) b.disabled = espera; // en la lista se puede tocar igual: abre la ventana
    b.classList.toggle("cw-espera", espera);
    b.classList.toggle("cw-lista", sabe && !espera);
    if (s) { s.hidden = !sabe; s.textContent = espera ? tr("ac_en", { t: cwTiempo(ms) }) : tr("ac_listo"); }
  }
  // la burbujita en el botón ✦: cuántos comandos ya puedes volver a hacer
  let n = 0;
  if (sabe) for (const b of acciones.querySelectorAll("[data-cmd]")) if (b.classList.contains("cw-lista")) n++;
  let bur = abrir.querySelector(".acc-n");
  if (n > 0) {
    if (!bur) { bur = document.createElement("b"); bur.className = "acc-n"; abrir.append(bur); }
    if (bur.textContent !== String(n)) { bur.textContent = n; bur.classList.remove("acc-n-pop"); void bur.offsetWidth; bur.classList.add("acc-n-pop"); }
    abrir.setAttribute("aria-label", tr("ac_aria") + " (" + n + ")");
  } else if (bur) { bur.remove(); abrir.setAttribute("aria-label", tr("ac_aria")); }
  clearTimeout(CW.reloj);
  if (alguno) CW.reloj = setTimeout(cwPintarRelojes, 1000);
}
async function cwEstado() {
  if (!cwPuede() || enPrueba()) return;
  try { const j = await api("/api/comandos", true); if (j && j.faltan) { CW.faltan = j.faltan; CW.desde = Date.now(); cwPintarRelojes(); } if (!avisoAcc) pintarAvisoAcc(); }
  catch (e) { if (/ 404$/.test(e.message)) CW.sinWeb = true; }
}
async function cwCopiar(c) {
  try { await navigator.clipboard.writeText("/" + c); avisoAcc = { ok: true, c: "/" + c }; } catch { avisoAcc = { ok: false, c: "/" + c }; }
  pintarAvisoAcc();
}
// la ventana "Tus recompensas": los mismos comandos en horizontal, con lo que hace cada uno y si ya se puede
function accModal() {
  const d = document.getElementById("acc-modal"), g = d.querySelector(".acc-m-grilla");
  g.innerHTML = "";
  for (const b of acciones.querySelectorAll("[data-cmd]")) {
    const c = b.dataset.cmd.slice(1), t = document.createElement("button");
    t.type = "button"; t.dataset.cmd = b.dataset.cmd;
    t.innerHTML = `${b.querySelector("svg").outerHTML}<b>/${c}</b><span class="cw-est" hidden></span>`;
    g.append(t);
  }
  d.querySelector("h3").textContent = tr("ac_modal");
  cwPintarRelojes();
  acciones.classList.remove("abierto");
  if (!d.open) d.showModal();
  if (Date.now() - CW.desde > 30e3) cwEstado();
}
// en la lista: si tiene el candado (está en cooldown) se abre la ventana; si no, el comando se hace directo
for (const b of acciones.querySelectorAll("[data-cmd]")) b.addEventListener("click", () => {
  b.blur();
  if (b.classList.contains("cw-espera")) return accModal();
  if (CW.ocupado) return;
  const c = b.dataset.cmd.slice(1);
  if (cwPuede()) cwHacer(c); else cwCopiar(c);
});
document.getElementById("acc-modal").addEventListener("click", async e => {
  const d = e.currentTarget;
  if (e.target.closest(".ap-cerrar") || e.target === d) return d.close();
  const t = e.target.closest("[data-cmd]");
  if (!t || t.disabled || CW.ocupado) return;
  const c = t.dataset.cmd.slice(1);
  if (cwPuede()) { d.close(); cwHacer(c); }
  else {
    const s = t.querySelector(".cw-est");
    try { await navigator.clipboard.writeText("/" + c); s.textContent = cwEn() ? "Copied! Paste it in Discord" : "¡Copiado! Pégalo en Discord"; }
    catch { s.textContent = (cwEn() ? "Type /" : "Escribe /") + c + (cwEn() ? " in Discord" : " en Discord"); }
    s.hidden = false;
  }
});
document.getElementById("cmd-web").addEventListener("click", e => {
  const d = e.currentTarget;
  if (CW.ocupado) return;
  if (e.target.closest(".ap-cerrar,.cw-listo") || e.target === d) return d.close();
  if (e.target.closest(".cw-volver")) { d.close(); campo("abrir")?.click(); return; }
  const o = e.target.closest(".cw-otra");
  if (o) cwHacer(o.dataset.cmd);
});
document.getElementById("cmd-web").addEventListener("cancel", e => { if (CW.ocupado) e.preventDefault(); });
acciones.addEventListener("pointerenter", () => { if (Date.now() - CW.desde > 30e3) cwEstado(); });
// se pregunta solo cada tanto, así la burbujita del botón ✦ está al día sin tener que abrirlo
setTimeout(cwEstado, 3000); setTimeout(cwEstado, 9000);
setInterval(() => { if (!document.hidden && Date.now() - CW.desde > 120e3) cwEstado(); }, 30e3);
abrir.addEventListener("click", () => { if (!avisoAcc) pintarAvisoAcc(); if (Date.now() - CW.desde > 30e3) cwEstado(); });
acciones.addEventListener("pointerenter", () => { if (!avisoAcc) pintarAvisoAcc(); });
let avisoAcc = null;
function pintarAvisoAcc() {
  document.getElementById("aviso").textContent = !avisoAcc ? (cwPuede() ? tr("ac_hint_web") : tr("ac_hint")) : tr(avisoAcc.ok ? "ac_ok" : "ac_no", { c: avisoAcc.c });
}
// INVENTARIO. CAMBIÁ ESTO por las cartas reales:
// [idol, grupo, era, rareza, copia, color1, color2, imagen opcional], de la más nueva a la más vieja
// Si es una carta de evento: era "", y al final el evento (con "" en la imagen si no tiene): [..., "#color2", "", "Pride"]
const inventario = [
  ["Martin","CORTIS","Color Outside The Lines",3,7,"#d8f23c","#4d7a00",imgMartin],
  ["James","CORTIS","What You Want",2,41,"#8fd3ff","#1d4a78","","",true], // el último dato true = NFT (not for trade): sale con una cruz
  ["Juhoon","CORTIS","What You Want",1,112,"#c9d2ff","#3b4a94"],
  ["Seonghyeon","CORTIS","GO!",2,23,"#5c7cff","#0a1a80"],
  ["Keonho","CORTIS","GO!",1,88,"#7ef0ff","#0b5c8f"],
  ["Martin","CORTIS","FaSHioN",1,205,"#ff7ad1","#4a1a8a"]
];
inventario.length = 0; // nunca se ven cartas inventadas: en el modo prueba se llena con cartas reales del bot
const campo = id => document.getElementById(id);
// filtros de texto: varias cosas separadas por coma ("CORTIS, BTS") y con ! adelante para sacar ("!BTS" = todo menos BTS)
const APODOS = (() => { const m = new Map(); for (const [g, a] of Object.entries({ ...{"twicetagram": "ttg", "supernatural": "sn", "map of the soul: 7": "mots7,mots", "minisode 2: thursday's child": "tc,m2tc,thursdays child", "the name chapter: temptation": "tnc", "the star chapter: together": "tsc", "the chase": "tch", "born pink": "bp", "dark blood": "db", "fe3o4: stick out": "stick out,fe3o4", "hot:dr": "hotdr", "re:": "re", "1x1=1 (to be one)": "tbo,to be one", "1-1=0 nothing without you": "nwy", "19.99": "1999", "the world ep.fin: will": "will,ep fin", "5-star": "5star", "oddinary": "odd", "i'm nayeon": "imnayeon", "season of glass": "sog", "from our 20's": "fo20", "illusion": "ilsn", "the album": "ta", "bloom*iz": "bloomiz", "lalisa": "lisa", "rosie": "rose", "the war": "war", "the firstfruit": "tff", "love 119": "119", "growing pain pt.1: free": "gp1,growing pain", "dimension : dilemma": "dd", "border : day one": "bdo", "border : carnival": "bc", "heart byte: legacy": "hb", "xo, my cyberlove": "xomc", "eve: romance": "eve", "romance: untold": "ru", "sequence 01: curiosity": "curiosity", "profiles of the future (λ) : 70%": "potf"}, ...{"&team": "andteam", "2ne1": "21", "aespa": "aes", "akmu": "akdong", "all(h)ours": "allhours", "allday project": "adp,allday", "apink": "pink", "artms": "artemis", "astro": "aroha", "ateez": "atz", "baby dont cry": "bdc", "babymonster": "bm,bmon,baemon", "badvillain": "bv", "bigbang": "bb", "billlie": "bil", "blackpink": "bp,bpink", "blackswan": "bs", "boynextdoor": "bnd", "btob": "btob", "bts": "bangtan", "bugaboo": "bgb", "cherry bullet": "cb", "close your eyes": "cye", "cortis": "crts", "cravity": "crv", "day6": "d6", "dkz": "dongkiz", "dreamcatcher": "dc,dcat", "enhypen": "en-,enha", "everglow": "egl", "exo-sc": "sc", "fifty fifty": "ff,5050", "fromis_9": "f9,fromis", "gfriend": "gf,gfr", "golden child": "gnc", "got the beat": "gtb", "got7": "g7", "gwsn": "gwsn", "h1-key": "h1key", "hearts2hearts": "h2h", "i-dle": "gidle,(g)i-dle,idle", "i.o.i": "ioi", "illit": "ilt", "irene&seulgi": "seulrene", "itzy": "itz", "iz*one": "izone,iz1", "jinjin&rocky": "jinrocky", "jj project": "jjp", "katseye": "ktsy,katse", "kep1er": "kep", "kickflip": "kf", "kiiikiii": "kiki,k3", "kiss of life": "kiof,kol", "le sserafim": "lsf,sserafim", "lightsum": "ls", "loona": "loona,lo", "loossemble": "lsb", "lovelyz": "lvz", "mamamoo": "mmm", "mark&haechan": "markhyuck", "meovv": "meow", "misamo": "msm", "momoland": "mml", "monsta x": "mx,msx", "moonbin&sanha": "binsan", "nct dojaejung": "djj", "nct dream": "dream,ncd", "nct jnjm": "jnjm", "nct u": "nctu", "nct wish": "wish", "nct127": "127", "newjeans": "nj,nwjns", "nexz": "nxz", "nmixx": "nmx", "oh my girl": "omg", "omega x": "omx", "oneus": "onus", "onlyoneof": "ooo", "p1harmony": "p1h", "pentagon": "ptg", "purple kiss": "pk", "red velvet": "rv", "red velvet x aespa": "rvxaespa", "rescene": "rsc", "riize": "rz", "rocket punch": "rp,rcpc", "say my name": "smn", "seventeen": "svt", "shinee": "shawols", "sistar": "sst", "snsd": "gg,girls generation,girls' generation", "stayc": "styc", "stray kids": "skz", "superm": "sm", "t-ara": "tara", "tempest": "tpst", "the boyz": "tbz", "treasure": "tsr,trsr", "trendz": "tdz", "tri.be": "tribe", "triples": "sss,tps", "tvxq!": "tvxq,dbsk", "twice": "twc", "tws": "tws", "txt": "tomorrow x together,tbt", "verivery": "vrvr", "viviz": "vvz", "wanna one": "w1", "wayv": "wv", "weeekly": "wkly", "weki meki": "wkmk", "winner": "wnr", "wjsn": "cosmic girls,uj", "wonder girls": "wg", "woo!ah!": "wooah", "xdinary heroes": "xh,xdh", "xikers": "xkrs", "zb1": "zerobaseone,zb"} })) m.set(g, a.split(",")); return m; })();
function filtroTexto(valor, texto, igual) {
  if (!texto) return true;
  const v = String(valor || "").toLowerCase(), si = [], no = [];
  for (let t of texto.split(",")) { t = t.trim().toLowerCase(); if (!t || t === "!") continue; t[0] === "!" ? no.push(t.slice(1).trim()) : si.push(t); }
  // los apodos de siempre de cada grupo (lo que escribe la gente: "h2h", "kiof", "skz"…)
// también por iniciales: "cotl" = Color Outside The Lines, "rv" = Red Velvet
  const pal = v.split(/[\s\-_:.,/&()+!?#*]+/).map(w => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);
  const ini = pal.length > 1 ? pal.map(w => w[0]).join("") : "";
  const apodos = igual ? null : APODOS.get(v.trim());
  const pega = t => (igual ? v === t : v.includes(t)) || (!igual && ini.length > 1 && t.length > 1 && !/\s/.test(t) && ini.startsWith(t)) || !!(apodos && apodos.includes(t));
  return !no.some(pega) && (!si.length || si.some(pega));
}
const coincide = (valor, texto) => filtroTexto(valor, texto, false);
// para el idol: el nombre tiene que ser igual, así "Yuna" no trae también a "Yunah"
// orden de siempre en toda la página: primero las eras de la A a la Z, después los eventos de la A a la Z, y dentro por idol
// (c = [idol, grupo, era, …] y el evento en la posición ev)
// un solo comparador para ordenar (crear uno en cada comparación era lo que trababa con miles de cartas)
const ABC = new Intl.Collator("es", { sensitivity: "base" }).compare;
const ordenAbc = (x, y, ev) => (x[ev] ? 1 : 0) - (y[ev] ? 1 : 0) || ABC(x[ev] || x[2] || "", y[ev] || y[2] || "") ||
  ABC(x[0] || "", y[0] || "");
const mismoIdol = (valor, texto) => filtroTexto(valor, texto, true);
const ICO_EVENTO = {"birthday": "data:image/webp;base64,UklGRugEAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSNkBAAABoEPb1rG92ud5nj+27cpOZTvpU9m2bZulbduoM1Knsnn1PdhX34tfdURMAHK7zm9UbhNA5SqFtucqQHKRFL83EAq5R2PgGmjkHlVUz+9ZxOQapQFMLo/YySmg+d7dh7dPKQXJFQaNTv3if68YnRsM2r0irfXWsg1y0jPo8ok2kKQP92pD0jIY+Bsd/z/w2yApko7BkAw9s2f4DFAqOdEYxeAZ1bvrHQGdlGjMoPeMGw41hiQjCkvoA+M68rf5UEmIwnq6wAQt2QEqngj20AUmav0YmFhK1AFmmLDjyHgKOcdpmdzoWArFzjPDFIbGUShxmZZpDIGOJChzi5Ypeg6OJlL2Hi3TGRRNYyszTKlnnDPepUO2hYpisJ82pdA0msYJulQCf28YzWAnbTrhV6yVqQSX4acykGjzEwveepK/JkMh2pRkgnMk+fH8uIYQxJgcLzgbSPLFjgGVAShE0xhEFyU460ny7fnJLQwApRVidaf/v+CsJ8lv91d0Lw8AWgsiZlFoaRmCdzaQ5LcnGwbWAABllCB6hHq/Wcf/fri9akAtABCjBfGziBR/Sf7+/PCUDhUBQLQWJJsFgvaz+tYzACBGKySfLas2WpBuFGW0EqQfJbcWQnJ9DgBWUDgg6AIAADAOAJ0BKjAAMAA+SR6MRCKhoZjrNvwoBIS2AGFXmhO8JTgAbYznqvQBvAHoAeWn7Gf7g/tL7OH//zQCyhrkd9MrFgtU/1Qnoct97kE3CdVsQEL4S5zpY73V+eyKGyAHHiklMN2Fq5n0++18PzXaL59xZ1+0fYQRvJcAAP7/DWW21L4cYkPrq86+gXmPnxr8KlQ8j9VOLvdR///VoHd3IbmxRXr2huKl7vubXcR5B2Xe8joUfrYXd33hMvwsKjtZX7iOvvdZLlOosMPA6EIhDSU64AsPbAXUzwJv/xMf7mbphU4uggR9/KKDHenX4Zxnv9zl3+Yj4+Rvr0Vv/6UuBVczse30cTin/91kQN92i1P+LDgAynv9h1vuH31SQtXcjtYteDSNlz0JQI8Dlbp9gWDzCfIWvzTTpXr9F2d4baSIV4UteQLayA/PnAf/33WmN/qOyl3Z1wwbf7ljVY+jMaO0qF12/f0mycoU3MsIJs9VYbD4/h8I0U00AvgXK/aqKuXxdHBM9GSeWDOadoj/LbNTxh3HwVWl/xdXFWKQ0nFlTIw4gLBn3DKjt8c1UFsDOb/Jh/ERXDIdJA9mVH14iyQ8w2UoAx9Nf7WUSKQVPPeRReYD9HEbsozqT5ZVKq0MwB7cdTN9E+tPVNoVK7g+1vmVq2pLoeZMLGtp5G6lrLljUFzQ00qWYYEz93fxAvNGIyL5pUbuBd0VKn6Mcf4k1GL4O48W2ZhHRwyyAGQ0b94EnqdQ6Jd/hrd7POHBpKGs3TrEW9rygL1R3XF3C2YJGOUY6HM+JQLAQ/AqIn4t0kNSFQWc9X2ljmiaLfgmOwHkNZO1QyfTQfQGrk3lt4qWRZNdTi4ypEswTFofIrTDEgUZwOVrg1Bg9psz1JuarV3zvpuMIImGv5zL4gj0dcD+CundX+peX3r5Fcy6m9QuBZZ4ZKm10rIAyi/tpCfoY89RAkoaqGkQh7J4f37fzYlGl2qRUuKJMAAAAA==", "easter": "data:image/webp;base64,UklGRs4FAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSH0CAAABoHRtkyHblv9F5DGubdu2bZsj27Y5sm3bNoYc2Th2RcR3UZWVuSNiAlBaEyBL73/s6gmKASgJWPqsj8aSEz/eDyLVFFjilvEk6SSvhNZKGHzqGLLxIMOdOyPVSVj8FdKC7U08BZViomkQNvmRTbDb+ekQFEqK/+89icZc4+sqKJkAyAJrrX+c0ZntPE2HSD9RYNPrPh8z3chgdvDbWQCkPgrs8DZbI9h34nuXbyTQPMXo28gwjwiWfW87aI5ggQ/pHiztFowzoV0qs33KhnXNeSi0C/exYW2PH2eFtiTsRGP94E5I/xMZ/EEMBPcj2xLW9+BA4A5d59FKmUe0xQx+OVqk7dFy/3drGgvyl3Wh+L/g3XJPfDA+2Dr2nqUgaFW8VSg4ZgRm3+Sg48895+idFwAU7Ql3R6mpTx67FDpVkXEsy7ROfmpLYOigJMhULDXJo5AZGQ8uhoR8xR1sCpFh5B97IvWQhX+hlSKjYRyJlAXFdtPZFCPdeRBSFhQ7/M6IYvSYtBo0C4rlnmZN41uDeyABm31ILxbG3ZDyoIqnacVo8RykDxYdyygXHDM/JC9h4wjWiG0GDemzO60CnTujZ8KedYIvHLKNQLI2Z9RovXeoSpdisbGMKm7OzZC6IPpOWBXSYtushMNYKRjrQzNERn5Br9NwF6QMKFb5K6IGOWMlaN7Gv1aZ9uvXB0GQqVhjIoPFLZ6bdRTyEx5lw+IxjdcAmiVIX5p1RWREuDXkT0trQr7Ks3QzD3cL0s3dzZytU59cFoI+WOLtGez8dQq7p4354tGTVwUUvQWDtjrvrhe/+eTJ6/edZ91T7njqhSdvvujoPTdafCgAVXQCAFZQOCAqAwAA0A8AnQEqMAAwAD5NHItEIqGhHGpMACgExLEAW/XqO4bho0e2Q54D0O7wB6AHSb/ut6Q9zkkQOxsxfxJaSbGd/kPUh/0PuA9t30h7A/6p/8Tr5eg9+u549WPq+3PucDmDQliHyhSsbKazh59NJvTfLl99leq92B4hQ5c09pFp3vPoafjbZmmAAP7/nXH9vGpHneTvfhHV75nxbh4p2v+DX//6yV9fCz0EmXyAeJvCzrYozZoH8xC5/6J1XdGfzK/e5V/YS7cUzYxtQlFLud1x9W6HuAtO2p9mWMTpNKxCK6KYnuxBMUkPBfIBKmgQP3TWUDZ9v+7DOZxkoQEf5UtMmeblkIWyZxdVKcEU7x/vsj1+Zo318Vw1EF2dKamfmsLiN0Oruqn/HcPZOxfSnDbCBDf6rH/ENZX+yqTwAyPgZYz//KSP/Jc8+SDxuw2OACW4vNbSzbhb/hIYyBusRlyC/JDL6r3QXkvvRIU5ohjKMBAXY7tCa/Pfb2h+//Tgxv2623wfTxIdNpL9pq3p+Q5ThW2AKkDPuWWFU8MjE4q2JFBoSgudlJZOL9ciYiPXF3s7CjldMA5kpgyTT/6fUyZwd7tk0doRpb09+HI3sJ5R/XZ0PgVtwQXSTx484hlpA9zb29bNxMWPYDVzNCsaFj5yKJDC3RTwnofKjQXVbTa3xl/3hhC6Vr1H1mPNWGErgz9l/qFkOyDXl0Fjri3QLer8HmKV4PqtUiR/WlXyuSqf15MGDvcPJNFEpK4nX//42ZCpOaYejnUUjB9+2JpqZwoR/gpcjJeelk7cMjBWLVOKf5GGHWApFVNCUgeIBKc7CubJ84M2jqNqF+fKmA5IeS7sHXnsuEIv7K8tKKOtG0lklytuUx7UZ3r0zSGiwrRj/mPqvrnUIiLgz/h1JqFyWQkFZufyWvS9v5aRbl2mQd/sUi62dRsFUtgppuqUEikRnC2vkBuHfWnPDQkeM/KcF2vrsiu210Tkj6s+LUFVDJjombEVuxula7NWiO+WneFs2oC7wL+qKwQ8Vj8lLZGPA0DyNr2Nv6NPhto+2XobyE4ovTEwfj5FoO6naAAA", "booster": "data:image/webp;base64,UklGRhoGAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSDoCAAABoGvbtmnb6mOMFV3bTG3btiOntm9oPNu2bb+X2bYVHa0xZ3/aS18QEROAggUQVFkxZQa0QqItv/i2jUp1DJeT18EqY1hOd66FVUTR86cYQvy1L7QSYvIonXQ+pSZVMOygk6RzL6wCimF1If4nhoZR0NJEm73JwP8NfKeFSlmGC+is6bwEVpDUSLCQHmtF5xIkJYgl6PJdDMwY4g/dkZgUAKgpgNYP0pnZ+XBbAGqaQ00AdFp2zZeMzBn49XUrOgMQ0/8TNQDove7un0gG5g4kf75nfR8AMBUoAPTb8vifJIMHFhg8kPzr8a39AEChIw69XE/SPbLw6E6y/pWDIwy733KS7pElR3eS/tb2OR7TEFnJGJpiOhObmbKyzo1IcCu9Ks5bkKi0+ZChGoEftRGBYnR9iFWIoWEMFIBhK9MqpNwBAwAx3EUvz3kvTP4DlQ6fMpQV+GUnUfy/YWKjx3Kip9NgqJ1gD70c5xEkyCiGBxjKCHzSTLJApfPHDMWF+FVPKLIbzjEtLuXVMOSRi8tw3ij5cGk5N0HzXUEv45YirirntiKuLufOyt0Iy3ddGSlvzqe4KVt0j3mSfLdkiMFJ0j1muKiEGJxk4/PP1JN0j/93pqgYnGTjK3sHAP12vdhA0kNkyiuLuDs2OcmmVw8MBgABMGDPS40kvTEWcj9Jf+PwEAAwBTQBgIH7X2kieayIl/jG0eECwBQ11QBgyMFXeDwfZM1YAWAqyK4GAGPHQXL9N1FBgaIJMgNWUDggugMAANASAJ0BKjAAMAA+TRyKRCKhoRqtVAAoBMS2AE6Zf/8b1XzBKq/gN2jJH1hTm/xX6H3SA8wH7M/rd2G/QA/xHUG+gB5b/sU/t5+5XtKf/PCAbTpwK5KVMTO/G/qDfyj+pdW/9pfYw/XZoinyx75boWL4TfbWScyK4jn+GudwfbPXeFy//LjOQBXwgdXR7PRtmktn6HtIQ5JqgN18bkdqQAD+//6DcbP7KOoS5MRnDYzLv7DHeLx7h6crhRiv6uLLhOB9zHQ0xR/xPyef81VGXeAp76jdh1+NXx/7UpNj+vfBfgqvyd24+gsR6SPeEvm9h/epya2P+3D+u+IxdICQUEXfQz+P6MhLK6NVv+QDPFIABa5HRz3hnsd86lOr+k4FBN7HudRxmFpGRQtMB/aujpMbUPY9zyqDwixsXVPYNd3GmbWsvfvz69IUCjXza3a7xY+pewz0lWfnFCCWG44Vs2cIRZ//36uj7tuvPPjxMPR9drMKBEX9fvBdRZCSwfA3iHIBBexhw22Qj+f+qHbqOHRcaio17ZBapckaVecjeqo/MkinnjbhSMJD27xHtOeKMm34+mY9Y5bFxuKjWW3bYy/+53yWpI/nXoqnOzqOXF9vfgT8km9uWGyRjs2mk08XvW3FEARZMEjD54ulaycEwqag6n3eEgWtWV0suY2W/scy/Ae/mUxYvWlwBjH6E0Ie+4rplty6nyveH8CYvnfYAbtJxWxlUUN/U6Wg/FNB03r1ztSl/k3Gq2ZMlMbS1T3o27Qncp4x1VUWYk6Awodxpskhc5gE5cumXX742DTcRKCFruG53YT7QQ0kJflDib5Kgfev8ejop4R2E+JD1DIXbJFCOoq5iJJWae8CjLWe4tAmKpi1UytxfPeux/ao6XOduleXMb4qtXvea/3VUWLdMht+bpbHc0ynRSxKnolZzGRzpuZfx7bwESCB/M6gtCyDGbXdqWMZcONOUm+wF6exo1jN9AC6I3/Og7npveinaA1DLi4GoeHBLpDqBI6ID3D0unA4249TKrL7P/vdFy+SVrnT1cFCzf/pv1FjA7Xbee0+VBl+P+14/p7sNd861fwlweiN5tHN8qgamsucxMOrA0iaqpYAxykguw0G6CJx9usHY/RdG96LPxSmKBec37emb+jhBx87yBg4u1VV16hjwfq+OrsrpULyozurssF9RrSaczMqhvm2CSE2r/Jp7OY53wv6Ir4NO/S23Zbe3B6vjB/8r6LPvI6AXj+RbzhCzOwr3f3mK8MpPLgAAA==", "halloween": "data:image/webp;base64,UklGRp4GAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSBICAAABoHRru2k71v+u9Z3Ytp20bCdN23Yzadm2bdu2VbbdtbXWt97C4RoVEROArLaevv3DG0vHAAYRGlNj+e9MerWDMREkMIlBNag6PoONIdHeK//r/SHJkzsLDKNPxhuA5MgmUG7mhwxJAn/c0AJGTPasBbp9yfT9HABismMEaLTiDzpNIzjy1sBigGTDAo1P/Ekq0w+e/HRGcViTkaDg4t9JF5ix9+RnowHJQND0FdIHZlUdeaYCJK0EBvxMF5h19fykMSQNwZRAz5w6ftsGkkIwnKrMsed3zWGTCDr8pcqce35V3lgAxpb6lMoIHc9CAAg20jFKx/4QCBr9oSEODR8UMEawnY6Reo5HAiW/pkYTXk8Y9KdntIHtgT3BxeO4Cfnfp8ajfL9A4z8ZtWs5lhqTctoG+pg8D16M7fojakzK+0/+7649isvzyGn6uFbMpMakHNZRGXHgL/UKfkSNx4cnBivoI+JUoM4fGmLR8F15CPbQx+K4GAlrqn6nIQ4NX5WwBoLRdFEEx+6wAARb+FfIXXCcDwEAY+1BqubKB66BmP/AGKwgXciFev4xFdYguTHo/THpNEvBe/JxSwjSFRRb9A0ZnIZM1HuSb44RCNIXoMqc90lSvVcNIah6VZL8/frgfIBFpkaAfF1Wv/wL0/efHp9UG4AYZNEmAKDB8OWn7r/x3rvvvXn/xKoJLYsAMGKQJlZQOCBmBAAA8BUAnQEqMAAwAD5RII1Eo6IhFVSsOAUEtgBOmUI9r8g/Fz2BKc/P/v56gOpXgDyXvCv3PnAfij2APKR/qvUB5gPNq9BnoAf1XqHfQY8uD2Lf3V9HH//3mX9z8J6y7wDFBO7NLGo0q7zG/8B6Iudd6n9gX9Uf+V2E/Qw/TtX6+l/naKwfDrwn/TtCMe5pBT/VgCZ+rCo4SlGvurgatvgi//6a8nAk2mqa+RkvBP95kBWae+BUvDAgAAD+//5OXv5L6qf4flLarp+pUfDtq3D9md7FsPw9XsFScuvg+LDboIFmAO6Se39e0jf++EMgfEwsoTWb+V98UUnsQct+MjXvxMg0Lg5nWV0xeJb0T6mO/qVYfYd56oIkXUm/2FPUKiXJtH/GtPTbjnvke1ytfXt3AOwK+W2DYjKDqJW7Sj/lOQFT6r3T90Dyc5z7R9lt8v/Be9E7ZSM774bB7yN82QF2YIMeSgMpsnoXR/j9QdYc/K9zw8KuCnSpqvrQPQxgBASPGOqJ4WcX+SOPR8QxD1Bx1ZgYWjHP9c55HUZJylo+6WU35vmX/reoNuXSSCNpj3WTMgfHyorR9h7AvdVyUPcVyIVZ8w4oBvPzgftPUvQUmMggOVPNHsqB6R2iHivruqKfZfTqy987SYUa/+UU2U/7TFXZ/Ahax9W4aTH497c03U7geFjY7KjQif8Wb0qy+NP7N0t5EJl6W23IRFULMW/p5i98cmvfXoDt8QyQzbfxHQao6/Kg6JgIFX7g1BXiGNp5HbuBzZ9R1xOmUe6dvQUakywFADkLtpCaEVnn1bl/mcz4U9Q5fbea4Rt9EKCEJxZwp42wuyD/PDcfDJkLpBzSf7oHWwTfb6FXnUiYrSqkLezHYh19TCtbLFUryc3A3GGDwQSarQyd+0+yYoZpFSg+uZsvP6/rhUKrmvmgD5aZ/d00MS019X3gzITY4v733/91gW7VO5STVlXu99e+M/JkuD2RefUkI8BvZPSRZKSfarYfQu1aqlAOfi2PD0FQIa1TeQPqZlxznARSslCfLPWW2lfEr+dr1fUIuZtFyqAedLGmxEKegW1vXLtZfNC24uwcbhmfFERDx2kwD5zhhsOQK4Ceno1bvyR8hjcDwDD+q5U+IKq0UtNNFqRaJEQc7+tHh4dc1BItTICNZYnusyHXDDUYnV24WHMaEeYPzVhb12mniw/P7Eo5oY85vO3HVirudHi4tHfs3uNETGVYiXyv9N6LkKBiMglOiKo/+4FtIGB0wP9/VAGLrwQDzynukHL8yJ6huKin2/gqBMRzHyjbGtdX38sIgCI7kv1TCIv6NNsoRLjW+fgVl9NvrYRNEdGlvou+YafaLpwcQ1zlmcYlj2p5qARTgGJK0wnPr7uSC89VMgWv0xGmA6hQcH7bJRbk5NJTeURvnPM8NqWHJo4jbJXKKf+a3a99NUZUXuY1tZZg0Bi00Lxebb9Y6DdUINCj34WLSL2kGhX+54Oa6jkOd4tAhWAAAA==", "summer": "data:image/webp;base64,UklGRnwHAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSHICAAABoKxt2yFJer//+9u2bdu2+whsY+xZzdJY2rZt27ZtxY93EVGR8ccRRMQEIKUYqwDQevpx9y2BIrUYAGg+fueV7/5PPiOSygBdhm+59G3HfHZTMkHXi779m4WfXrdnrKJ6EQAG499j/vv7TprTFglFBTBG0OUz/kd//pruAGCskaoAdGkOtLBn8j++swCAsSqoWkR016PffnTTcOCmyA/7oUVzq4KqVWD1Subf33DofX7UA8VqKhEAbbGCzsfgmX91ZL8Rs1cumt4NUGlMgA2Pf3DvczGQZPQuRma/ZST57aVjANOISLur2HAkGUMk+c95rWAaUJzFzAcfSjHGSJLRk/f0EiklMO+GwOrj/3zImgY6/cCYgMy4AraU1ecZkoT4QjMjJYAup/8dkzDwFJgmROxpX0XPtDGEiWKKFEexho5nQgtEWr3nXbrAT9uL5AwG/cuYjp4HYIv6/FWP+JxIDtLsefoaMLqZ0JziQD0cz4DNWZxFVwfPO2Fyilvp6xD4hoUU3FaXl5s1cVU9HC+FAoDFmXT1uBg2pzhIX49roUXLGOoQ+ElrCABBt58YaxD5bYcCGFxFXwPPR0WQVyxhqIGLp8EWQPQFhnSRK6BFFifTJQvxqw6QIsUCH5I5ng6LJgVPR58o8LtuIk0pNjNL5P1yGJQ0za6jS+J4IxRlRTrdT5/A863expSCoPljzCrz/HUIDBpUDPiFWUWOfj0sGjaY+Sajr8AHfroKigoN2p8dGV0oFX0gz+8MRaUKLHyAJIP3IQTvA0k+tRJQVCwKzDz7rYwlv7xhJaCC6lWAFlP3XHjXE08+dvv5++d3B6AoD1ZQOCDkBAAAcBYAnQEqMAAwAD5NHIpEIqGhGq1UACgExLYATplhGBvZPxd9gSqP3PaTCBdkuLP1gbYzzF/s51J/QA/nv+w6yb0APLU9if9rf3Q+AD9g6w1yD+oI2FKHgP3nygi7DwrNRpVFjs/3XqeZ2fpb/t+4L/Jf6R/wewp+0fsWfqq0SG1QDS/fIO6/4Xh5QZGxiQ6vjZyLVB/cOz0yJRVpdC5b31a7aOJdMrK8XikRSScMe+G0MyZ0LWNpEsCruAAA/v/+g7T/JVbsMMbsSvoAmNTOh/t++oOXByecP/fb/0TP+LAe0X8V7p2J5siS/uICjFGTm0tbYTPvjpr47VsqGBB7hX2ffk7c+RN2ArCvxCXXfqvCfBh/huCr/J/xRAqak/zPg5yKp6yV6ZWayl3jw0v854bznCkkxHT95qKdWBPuZUC0zpr9DOMYmh0J1vqPOpdO/et+RmbKHmb2ditX8cZMM+W+1NdviGZ31GLtmAfXVIk5HeKpaJS/7/EcTku63LHhbH3o/YgOZeJe5wnzhmWANoOJFPYiSMIMyvOE3TkigXlmGnsl4d5d+YPM4KQXKQdSXY5nIGk9bh/X1/oxxYNuPDDCzwzPiVaZF5SB4bo8rYmBUOLEHpTUaf1VyTu+WJDL/ffol37/t2+0XJWfmPJ4TcR1rAa+XYzoZ3Oef1kCCD/bAprgsVEF1H6PnG/p/97P2wPx0b+NbRNTEfj7uvcinYK84+3n68raMgF4v5Dc9Bk18uaraRKmsyo8erK2LkIhDG9W6MCrtJGFr2Yi/3H0j/vobDo70MV3G1uhd+u8qx25T9nyuWV2PNQy9unKj5+PKL98NiUBP/3tQjofYpcpyNcbBbWjnNGwguxXrwobeB6UW5YM4fWxte7xG0rY6XMlCiBusm1sb8IRoIk5bCb8jDJAPuumIgYEy2orlFsG0hKRahqkS+fHiSfVCtLMvSRSeaCInoYmE6vUNH8QmKb3CfCSk5HVTJZBKAVXPiyarlpfSpcxsMZFS/V5Pvk2BRLcqnNkNFB76LfLfPlfcv2kf6F8zLlkXcX/Znq04ZMsW3rM1gRpnEoVknbv3Bje5t2vkRwMdsPhVlJf6ijzTYMbuJxTYEvdPMQDl1eweVMsqZy70s18oFUZ1wFwe+PT1UXD3WTLlbuHSfBMhPLTuPKb82f0NRQvC3r/mmi5FMvLYJLNLfORTPRNQ/zEdt1QFChKG+7ow79VXzFX+MY3sLyNRjuztWuNjUZidY7rVMRJRHvvW3Jk6i4LVTFXSD7QQkaB+i+xXpNpyvA2dCXnWS+ShXzUGHSq1exO93PzLeZPSfvSVlJmLlyTeH4euczTuKbRRCVhf7vrMFg53++2aSb27e8444EIkWBAYfsP283C+cUVnED3W2yLoZ1czi7tJqQyjHjS8IGDnOKxRwXfDB01I3Hr2X711A1QKGreKcU0OFGa8EfYYUJRgqZ9l6fr8sfxPZJ2o7y9nRnYmqnDwFrFdFq3nt9wiEqd9MhNjtEqq7668SNox+2DZV4f9V4JbkNL6SYmpk7XwzmAGw/p0voOhrzP6u9lnT3/u0oVE+aik2rX30QkMYGIbnTaGtG6bzp1hSS+IT14pLis/rsEsg/INQwygRGd6Xe3v/aQUk98/ZZPZ6eQny0x+heVL33qiq0VdaAAAA==", "season greetings": "data:image/webp;base64,UklGRmYGAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSHMCAAABoHTbtmnrFT8WPtu27di2bdu2bdtOSjZrdkq2bdzce1bhIOfsiJgA6lWWGYOQsLHLIjStvZZN7dCVUjtp7dTO2BBL66otUrtzp7SUJ/fHUxLeODEJkRL44GKsRKQ+kAKh6w+3lym1C6O7ojllZOdxtMAY2hepR1l4SV+sYHG84wjgLHVRf6kJZaPnR+Bg7BQ/jkIRZ/1nRiPUbRzwxTxcnMsj1hRTYZ/vZ6DU71zU2hysy9sRZ9EdPz9Ww2lQjMfjgj4sn7XjXWPmM7EPTqMqQz6Ldza6L9pZ7HfQr3ErTsPOxlGcRcRng1SaEfWu3Nhp5SJrtdanm6n8D1E1M3c3U/Ljb4x2UfbP3r0AxMzdzcxUheoD5u5+z89R+b2LN53Ug+qzVl5jky132Puw0y+/6/E3vmxFRKdKJyL++PiFB286//gDdttqy/VWW37UilvvtveRJ5x3w/3Pvf3VnxERnUrtyP/y8StP33v1GcceuvsuW0ylqg6ZveXFb0b1f54+fs1JfamsZuZuZirkbbUnsk5R1rp4BoVq5UJVETUzzsz+zXLt/1pL4W4qNGks+jsKs4h4o7sJzYp1eyF+Pfb5aGdx0Y0Rp+MNOZfGozNZN9rxZU82+yjWwRtx9oqTBOv+QcTVdGXEY39PxBow1vljS1SN6yM2EzO48sP+aG3KgpeXxsHZM36fhKLC0Q91R2oSmXbDJBwwlo93uyEgznbn9VKpiZnDMABlXPYMSt5YMISa8kpe6PnLnVgBSoMilH90WRkq9VUU3j4FL0lSefagtIz7dsHSum7L1M7fMLWT1kbTOmrF1PZZLrVd5iMpKWtMqg0AVlA4IMwDAADwFACdASowADAAPlEgjUSjoiEY6zQAOAUEtgBOmV6IU0f+44vHqr9AHqA/Cm8A8wHQA83L0WvUA/WP2APK39hT9s/STzQD+QdmfyV9qt4V3AypWim9N6gSoJMT/nv+5+2b4tf9XyI/Ov/W9wL+Wf0n/gfrr70fqY/Zn2Cv0zX3ViMG3PauPxeWX7EqPLTEG0y7c1IDhZHoKDszugP5XXZqAdDb7TGvf+Zft6557LyLAAD+/5OFz/9nHh8kCD74CVHePfQj8FGJeSW+zpOoJdRfMCEcfQeaEMrNPe/HBT45IHHkk8uO0ug51j1zgoqHD5ga/0FlT6FdjlfcPLYlPw6UC0F0gOk8+cWzuI2RcmMG/auu/AlL6cSptJ1zCIykONzmD7mKpdQTNV2su7R1VvPSyR35IIniOvcdr6+gvHkMrYcX0jgPjfLG/o95pYhwHkUBLipnXsTM8FxAXaOYe9APmwp7b7Vivs070RsjYcs28MK1kijHEAFYm4bv2cea/XuvwaxZXX8BKMP5/Ussjm0FjO3IeQ+rvxFu5KkJuXNGb0zsFmmg9f+fm74W3SwqDsAkIH0cfOAUmJLcpIeddQ6cwOQ3wpyEs1mRnULZhujj7v/DAfbM0E6JORX9fZbxlqbYGa0hNbOU7hr+I/DTx3/p4FxPKTQfRmnSzAJvd3p3X+4DiJ4BZHduJtFeqVbgupuRNZnuDeeUQm7rR4W7WFws/QyR9rsV6L7RA6LrcYYh6SGncGpkMUx7EbDOrgVcXnF2VKpwLvGnMvSOzsOOvATuPqJXgzwDc91wLHI82H35NRSqcvirMwaQ+fMkmiymiC3YmITFHs8llcVOKYzLO9kaR/M3vc+lzXYhydaIbsol60018QRjYbRSJ5cUTBkb3VrGjC3MbUNq/ekQCWUK1WMaPfKb4pTddRRDNiyvEB9KtMrOsHTiEJTbvOuUhrXnXdIf9/ERgmmD56odx386Uf/58lg4ymAVnONarPYStqavl3ku93V5gnE0jUTu/DlkY+RhrzFTXqoTGCwSlO7jQ/UyZsxX1IVyRr91mKOJlDyDXi6dF/+CVBJcLN5n4bte+StyxsKhi3/EC85bcAGjHug8lx1jtHwbxo2HDWiU7YLfiAQ9czpBbNVxEx9iRe5DIxnUKygNtLDGb0amOScYVKDtDW2KbyfvH/fCLXN/z1/JcxqLP/8S+1g+X6UHxChMw23z3yzE+A7xaIqkmdc/kV+Gv4Yb+LlkLoYEvtR5VheebWbjHN7iM7tUB8NrZs5xfuFmGCH+LuM02NMAAAA=", "xmas": "data:image/webp;base64,UklGRoQHAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSPUCAAABoAVJtmnb6jHm3Lh+tm3btm3btm3btm3btm1zzTFHf6x91lr74T8iJgD/10FU/ln/cJFw4AvHdkVEpX8aNHSwF8mDQgQQpE+KcnjX/rQHICMmGYI+K2Y68bYLd5jkUybes+0LH//x/pEji/RBscofJPnFr3T+yZ7Hho42pmGq31mYGXvmnL2wywBoQxqwERNJeo9y9nP2PnQuaCOC7rI3ey5VN7JYBaEBxVzPkbkB8m9+PaZILZWxv2YqWDvznEtZcEWEWhE78G/n8zfQqyU/eUI33xOxluijnnjJoJVo1Yzbtn8i3wqQKhpiVLxGftzGAu6VjDfE8X8lH4BgQImC8vy/Zl6H7sPMlTKfjQsw8XwJgIig5wSrbbDPTX+yyCfLgnSvxMzFl+RfvADtIAACpLXzPT+znAquhks9sXryy1fzwt8cCqA1BADOJGmZTvKZIcM/Y67h/GI9ZucLJ5374FsfvLwHZrNkTvvxz49u33FkzMb6mVs9wCJxwF0PpWU+O9G4Ew8DIBvRaiWeNd77LOecU377KBrz77sA0NiS05hqOb8ZMuo6+xyy2/lGZn9g+t88k1wXEVDcRKtF56IoT5bMnatjGzIZfx4qIhjxGb1e4mnSid24LZn90U7AWj/wt503agMBC9BZ3/hsEAQcZY/+yvkAxeT7rIVylI1pDdBtVigwbGocfTUUCABCAKC4jqmJxG0Q0VNEAGgMAKAy1R/uTWS+NEQFooKaERfT2KhxDUSUpVLELCl7Q/6URilVlYjJ3vPMho07oFUHmPk1Gpv2/NsK0EoiI5+amNm8My0MrRKwJHNmP41fjAqpAO2czKIv2b4ZrZoAd9Nyc5a4PQIqq4xxNWnekJGXiko1CLD0S6SZ13Pj4+tCBHVF0d3iU5Jm2X0gz4m8YhgETQZg1E3uKFj2bJaSZZK/rwdENCsBwHTrXfmaceC/nz59WqigcYkCoDXNHAuuvP5ae+672TJTAlD0V4OielD0X1RDiOWggv9bAFZQOCBoBAAAUBcAnQEqMAAwAD5RHIxEI6GhFx3+ZDgFBLYATpl7PxvZvMEpH8Y+8eSl8/363pAeKB0gPMB+vXq8+hf0AP7h/OetA9ADywv2U+B39pf2D+AD9k//vnDv8A/ADv258YB+diimBo7E2MmvLuIGmP/2j0Hs4b0p/2PcD/lH9T/4fXs/bv2F/1ubt18nrG8oUAyrmvzrVh+UvXp7TdhZ4b79cryRcWVmvwfIguJ1qNjJU2vDf484IT7ZtmeUJnCZ2kf1OrwAAP79B2AtAMVE1LRH2wwDz/24ehqGda/1/DGxqyYEgZpzsHull/dmR4+Zt5WSyovWP6guuccYmyeyFR+9jIVlYoXAkkmM8poLlxfz1lhtFJkoAb0L1p31HED7vlsXgwuQ4Wbmlx27OxlBIk1nRXrigdNaF1BMr+FsaCe5XiY2j//xGqC87Qw+WULsDmv/ALliVm1Dgz2elDfPJaMdnyR1/vZM5/8YS+IgcXl8uLAUGYY1nupVg8vn9aYVUHmjeRA4KiQo8BS/xS0dXVwCJ4BrdejKiJIS3uWe7GXo7mZXTayAkVfK//0oxbiX3vyq3NeHQnLfu0qwY+2cPK60fFx6xt00wUyB/m2qpo+M2EEd+f14GjqsJ+O+h5Ylxjd5eFUutpTw9IpBrV206GhkXLu9fTxhEFdCMNi6CsuVCXk6rnPVXdpTpSWjl8g5/uqXCn/69jPZLVhcTro1iL79gOH1rb8bek7wNv0vmJjAgATWik9pYHTQH1RLNq0Q0Pdni4p+YqMGbf7dhdk40hLG2+zdomBch+D5eIWIaVeayhYD7ffwiX2V2p0JfH6VoYvV71C7MnH9ytq0NKzoeQRMJBbA7TIsRMm8vpv3GP9LkJjTKj1H8xL0Q/V21dYWtR5xvJv3NHcBXLEOgr4Sex0Mkszaz/2QVZhkD4qr/Tv41K50g5AT0XE3gZSVhcH7YVT664X1ClACtBf6ZN3Z3N0t0T37ZIsoXFjqrv/52/FU2f7vzBvwT++0cy9MvDcpi5CcPxf87cy3fMDWbqfiAsMU9mCayHsBvsn+UMlL9LIjveyaGr5nijWEqVc9HsXp3Rkanx0krO+LI20x5vIMV/K+2F/0qCsVd9DdCq9atsTo5pQMXOcIXuwDH9rdxL/51BUnUu34wq1rPnQiUVQkr9eKRnOMJbn0LWZ2uRHVRbSz8Yva4c3So5ItqD4JUHOKkjqQRN5vxHJ5Qb1xpvKSsgEsOoZ/4+CUGgnC+qyN5hewEc2t6z9Nizv5E5M8apmx+ZUyNYNe1iO30HJit5wlULPQQ2LsU+Y88IWHaTE0Gdn5tEwu23rgIW/i/LvUE89qap8LLApuC6o2Qqjv+Q6T/Qj/E+JNwSRqWHhcMvHRxDzepmmng02djRl8eP7KZph69kcn7K9/rfWp+TviHpLNobR+Rn/+KzoaN4BSQthudWt5XWYowzwnaf/E0KedpwEeb7FtxymqvF00JNJZNAuyg0Wdd/4Was4mdgAA", "world cup": "data:image/webp;base64,UklGRrIFAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSPcBAAABoGvbtmnb6hPXtm3btm0b6Y1sm5ltm9F9tm3bfhP9YWnuL4iICUB6CVRfcPPlV+4saw0ohJcotfVbRv51pRlUMIUO75AukvxtMlQgiTY/0nhGG3IsVBApSr1Pw4TO/1IPMoTCPhomNrwtQig0t84no2N3qOw0VtMwpfGHQwj5LF0axw8LQ2QlUP47+jSerjlkVhJVf05Hx/5Q2dX+IwPLSSHqZOE4IDuBst+k8zSNILOCkE96m8bx/QIQmWkso0lj/REoZC5R63fvUziOgM4OCitok3l+XRIigJB5n6JLZHgOEiE1VtMkspwLHUYs94k8bSvIIAr96JP9UjUQpLpLm8D657UQYRSa/+V9nOMUKASWuEYbY/mCFiKUEr3oEsyHRnChn6WN8Py5MmQ4jQU0EZYPIRBeYQBdhOFhqJwYTRuzDTonRtHFrMsJiWaO/n+Ws3NCoOz3Ud61gcwBiWq/x/jOQuWAwlA6/t9wO3JBYxdNhOMnRSHCCf0cXQQtp0MHk2j0F33cQyGDaWymZay3HaACCRT9iC7O8DRkII3JtIz3/LUaZBiJmz4JLRdCBxEo8x19Iv+4FEEk2jrPpM5+UQQiTGM646O8M5YPpAwCKY6QpHPWOZK8WAUSQQXEqJMfM/LvN/Z2QW6W6j1/7e5l01rlB4RIBQBWUDgglAMAADATAJ0BKjAAMAA+USKNRSOiIROVtDgFBLYATplxabfHpg71SaM88BuD/JN60n0AP2A9NH9o/gl/c/9pPZwzADs2/onQqLBOMM4IyJxAaRrGl/qvTN/0/J99E/9X3A/5F/Vv+H2Bv2j9kP9PF82AqwghwYhMszOYXdVMGWaVokrZfsrSzKzdoGQ4OPSfv5etV8nDrEVWLyUzZQ8osZGkOQ+wwAD+/+GK7sqgBFENZOiKTrtPxS76DFGQIURUdTklnEKB/bn4Pa++xGwvui/0IHmiSBtASTnupGT7Xg3whNer3/ge+SxuV82zlH6DLG/4VrlKqzEppSWODoJaa4Vw4N1m/uEo8mQqr+t6jKQv76YImoF0GNpNUIqK8MZFW2Cn/zeLrR6/6x6ChVKS3Kkfz9Z6bfjHCycI+6ghwK/pPaq//48ru9FvRGgJBUWB2nBvBu9jSc9aAPj9RnU6D/rERZkQfs/nODVtaTpdCnCUaYPg6bv+o9AOpAffnargiBDA96HW8r5/pNAlZU9fxmyJ5kHVuqP2GDmYlbcenGUPqx3XOfOT/6XA+9z/Mtokj8fsY/GOcz21Xt5Gsf88CtZZbzdF+c0Anyn5Vk2KfJvpTzlNT/1zKeUGUGC52RaXsGZd5GDNqIY2AztEaUMOJBMC5e1CfyQhq6ywlAVNqtC75kiYpREMfZ7dizO23sHFnxqfSVUFyTeTKnK+JHLUdNjdPLQXmMelHKN9kTw9D/+A1+RH9T8JFNXuv64AvVUd5jCU3ueb7vPt8SyL3drdvCz/ujSyGUVjcN+kYYire+ueACBUkHGWklMCjbzB/ZUGtNOhvSnM9Ru7YRB9plUbf/yqj5yyekSKgq36pxgVHfH6voIF3vn/44v1m7sJ0FqTUP9eF6ckqwzkOg5vK2BHLyBw5ru2Tv7x5P/6YjW/0Pbwjt1zia91M9QQeHuy6d8bJdwH2EpvQ/tVbzUfqWROlj65zBAxIMWw8c0O3XhV59tdvQ26/GRuY21PwU7RFLk1rXf1C5KRTxyQVv7+hPSaaq0wxxCkvulgJXnCQP3KfY4BPyWEZKRy468E82pCl/bH1TAhU3vLUYKflebQSw0ipbICS7hcFZ4bXY/5uDhfErgKguxX6OtDJw5SrRUCfMS3+08NKfEoJdKyfffkIgbp5GxeCivdPnRz81Z9vNvLNP4B663Lj+MWzgeTNZLt5y4qU0RqtwkAAAA=", "pride": "data:image/webp;base64,UklGRvIGAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSBYCAAABoLVtmyFJlv9GRI5t27Zt27Z95Dm2tbatI9u2bZsVX8S7qMn8siNiApC3TSwAVOs6e/up2x5/9fW9OTkLoMG0Qw9+/BeLX5eLM0CTDXf/zP+HIBJ8vDwHZ4Ch1/xMMngJkf8XXqlmHTDxPpIikSmFV2g5YNj9ZJTI9MKLdaxB40vJIMwsvETFAcu/ZBQqCi/XcGh4M+mpKrwkm7EY9yklUuu8TMZgB+mpLbwwi4U9wxCYw6UZLMrfRh+Zx5XpLKo8QM88hZelsqbs/SwwpyvTGGtuoWdel6cwCc6ywNwuTpFgCz1LkMNAL7EEGVv1fQaWgEvO4XAlPUvCxcUcZtAz9xj+8hcWMabqRzHkFEVI8poiDvsozDUIyb9euXH/iP9Z0/r3EPMIQn537aLWDsUdLqNnjkK+sa0eALjEArCm498h6oXID9ZUAFxiDYo6XEShujAcqQY4g3NbNPo5RjXPd0cAziBtgl0UanveUxuJQXpT+nUGLeH1pZAgo8MIBioLb3awyHYxvZLw8fLGIqtBpU8ZdEL4pgkcMicYz0AlzkUCjRP0OsK74KBZ6lUGlRj/6qjUzlNXeDUcVFdQdGLoZ5QuolcRPmMMVO3zDCqeO5HoNPmBUSVKd1id0dQNfKsMjM5WBhXh1XDQvThKVGQhbkai9BAjdUfCKT0vBa9YkN+awyq1793j/z179kjZs0ePnl0ctAFWUDggtgQAAHAWAJ0BKjAAMAA+RRiKRCKhoRxttAAoBES2AF2cwOgO8T5f5glLfjH3H/cv++ZaLyB/cPuZ9wHqU+273AP05/u/UA8wH69/sr7KvqA9AD+Yf3TrAPQA8qr9hPgb/b/0Y//dmgG2v4t/z+lvALfBlA8ANIF8m85PohZyHoz/v+4Z+qX/B/svaU9Gb9a27rhF2hVVCj4/dz4b66e/M8NzONaabwuqqznDxNY58Pkyt4AWlosvui/MJlQzOAMAAP7/6Ddl//pSXZvfzhy3T4T+Egt2qm65h01gUxKXW7oh/yFXTv1SF0wVb+egkmS/EPd4cB//sOt/DDcWXO8ktvHxxVvqcEgo2XRT2qtbrIYMgdqIBWziW5qkeDd/Ddl4QlY2Y5CeITFdrv1m4Kb+T8116h8W4cIeHh79wFJZeEcSXpWBwUvO+FcBksv8TE2LjBZiLa4Y8+gdluQQKphnL3oYsP71jgyiE2Vowz5uICZIb/qEkfJTY3nm2xpglzGT/tN3IZ7XJZlGro/zJBipL1do1pLdN08d61A+o9T8i7XwO4rP+hp2tV3RDhHUUlNy3rDTZNHFNi2Bzit5AfcW9lwUt+4tMkGHTtFee62Q+Xh7iWFz1mr3+MZ6SEwCJUmo6tGlUiTnbi5REm4Ua3JdsUfwPeuxNXw1yJy+HHnhoyQDv4Xfy9CrahcI9PlraP/sS/fQAWaeuxafgwsmAqP5DUqxyvk36gYjscuYO15De5/Mh7r4k9zjiT57IXtdPRHLcrz6pm1lxMRJXM7TfU7BhioxvCuF38138ahfxjvCUJpWlbSBr9EHelWg81K0SFqnrjzST5J5nAR4A8WuKN1CQluOtV1TKbxqauacaPksCmBT+FAo2+TULp8nGQk1p/OVtGmS1XC6tWtA460k1hPUFUbDSy5BWOZV6DDuiIWTyzsu8lb2S1eeOzILzSg0vGWPZiu96FzD7xEsEF9FVbcVFqVJR6YBRJ7vU5vMA0GKrvX646VzYFhPkKBgrCFYOh2WzDJhxQnuwrax2lpp8fXPupjlxADuO20fN5v50gW8tV2Ptju7x97N24PIssdREMJFz3b5d7mbDe9jSV4n3Y1/NVXmo7yQc1XTLFmgXdnnGFexeGq41aoxVd5zwZrrbST7X/c3te+PiRqafLJXEiy/PGLmREPdFMFT5EyUc+5JJL+ZPXTpcbmg2H73LcDQQ2UbvS9yYo+VhUAEFP8YxvE20eTf/lwps0Gnq7G6XxsjssUR0AopUWvSvr4ATw/5n8/T6J+z2m4tCoFM0emtWCcgyGQhlOEvjA605iaTssPpP9ww7X+9LmA4ov/+dsPdHNdPUYTw1nckZ6f0ACHg6l+mbyhp+WBf//5eKOuDIQzHeFJsITtvcmGTzia64PFtdKsMgBC44+V2K3UrAS4Sk1+7x3Lw2r68tSCZTI4Sdm//xqjRDvc5MIHV4VXyfau1mXCYnq9w9La68kxuYfLsgcmbTMrpeKRnVAG5KkOc7vMPIS309kZyhO1xG85dMS3LfOO+cjDluD9O7WwhrchNxc+TKdjBMwAgcI/IMyyfMJd55uv/dxsKvZ+ZzKB3BKoLrPs5QnEjaoH0GkAAAA==", "plushie": "data:image/webp;base64,UklGRlQHAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSFwCAAABoHRtkyHblv9FRB2b19bItm3bxtT3jmzbtm3b9h3Z9u2KiG/QqsqImAAMr+hWFCtY4KjzT1wElQoAMzNpzCozqCz9A8nfNgWgauiWhgQAZASe53/e4Q9brzEPgA2vuGHfUZBGBKuedMFmwDzfZZLB5Cu3XnsxSd4zUqUBxUkkedXur3qSZLJnund4sNhwhvWYnTo4YGa4O0mPBzGiidOjQ9I9+gyY8cPG0KEqHM2aTSff2W2EyUAC1UV+ZzbFINeE9hMTVDb6uj+zOXrnt83UegkAAZb/nMEWna8AWlUCoDrkudcP2flvJluN+tjxAKAYdSd7BttN1ovOudvOMyC7svaITLad/uWP5Ocr4Ex3FusdfjJ2ZxaTSTp3nfIlo5Buj8uw3meR5XR4ouEkejn8Zh5M/ZRRSv7/2gqQ8e8Wk/n7wjAZ8QS9EEa9vprg0WIyf10NhnUZLIV/zQXFxn9HFhL8dgpE8CK9kMxfFoOJPMsohM6nRDDXX8xi8mkRTP4so5TkUVDFFSwnVoGpzPo1swzPN8dCRPQleiE8EAbBxA8ji8j4dUUoILIcM0uoeS0MAATHswjnpn0UD4W3V/NRKHqabMROa8Hf5pM+oqNuZ7Tk8cO2UPRVLHjf/55tJLkPKgwowMuMaM751fEYgYHNFrw+GNlIevC3RSEYUoBV3iZr7x4koyZ53SpQDK2C0Yf/xZ4eERleR5Cs79gSUDRpwEJH3Xr5S5eczQH/eOXwVQBVNCuK3se8/+Znf71/46k7bDqXAWpoXk1NTDBCJsyt6GmK9qVCt1ZmKhgaVlA4INIEAACQFwCdASowADAAPk0ei0QioaEY6zb8KATEsQBajbhZXKA83jTIt5D8jO7HfqX4vdBF648dFjX9k/LXkB3hv8R/uW8EcI/n/+K+2bnA7iz+3/mF6qv6AeVd4R7AH8K/n3+v/qXrL/2nk4/LP7F/ofcC/jH80/yH9o/eT+4///6lfWz+xHsL/p+XsDczFoJpChZ6qj8X0Xgsm81oTHqSlMsfK6Ra+FDvk/UNHHC2X4bZ2EoIOc23ms20/dCf+7E1RmbV8ABdAAD+/BPK/fi1B6q359VORYUPJIw+ZTZu67An0Pvgkrxgn2JpP/Z7aWA3VGlVJXqa+77P73UX0aasPFbsb52CZ9+iP+Pjx8qo8hoWr/8pB2TM/K8+CUf6x0PEMw7vjtwPOLgquLEu1zvbxN/uddwaM/oEmMCyJkd5LoClBxXhOzbHAZBavTN+FFFD/x67ZOBG5g6gXMYaGS/eEkBf9O/gEQYrqMcx0auScT0nRMsEhFxe2FcRMlIp83zMv6R2G1rzb/1g3/S6T0azezi5YIjbPSjPZmJZTJgnPSy7hDmJgnVnuvv8+ar71NPrOB57AxP7o//IpPT/9sUjTMNSeREOLuMcLz13mvOkuDFN8XjE7ethiLKvFEVJ63nu5d0EHN24aL5RO7jG/h/Mv3a9MGyCOif6oqxiJgYTt7/3h0xC5oq1PVpqzqZ6XNSkHjwOt/o+8PZ291Gr3P3qG6B1ARY+vfz/F0FocmUyw00uqG/bkVZgb+6ZkQQayGmbl4/7LfvV/1F57Hz/cUlsd7B95ljmWrxpMTv5IwhR2CLnjLW+/cLcNmzCJgQzFUc0Dyznp+4P0gfGv+1rdfdibshqymMgodSDkTqE4Qff3X+irsPHWzNJ4M6jlUCz/IOSNIP7mq4XIH6VIw/5bipDxbTTN+srO6fbsxzsTaWO9Gek/+/2QrfkYXn27rMt98gwpWVE9HY1DLaApfzl/4vdffhjPa92938GDEWRlB/+vwudrDYr4JvMo83n1SJq4IXgaHMvrH8Rwi0P8ZYNwvR6OO8reDYEIjJjdr4CVIpn92LhJ7qI3dmBybTxexAG1UVICsn4ZxBOWPJsgpB1eHeZf+NkvB17iHGaQzONTgh5STjry+3FsPKp2UjFtH+LZrQ6kL3uOL/5mMyRyepsI7yRSYGKZ6mAFBPZOsjFVyH7TH7Vs7byj/x1QI1Gvmr2djwFDDrUdjzI4R674FK6Gsz5HTVEQufMGgSrQO8utYcPf2GHogzUqrPmSB/8BK/3tg2mInLVKdj6LafXv5b2HCG9S9JledMwkr+/DR5WEmbGCkJyTY3ZkFL3PMoaEDo3F88kwiheafAkKZNf6Qf+kIV9t+ls0oGYS/9NrD6GDTUzKNMTfzMGLEid9zEAm8mfOn/pZCAi9yI8FnZXe6WpYWbqtL56E8kaXGTuF/8nO72K207Or721MJ8qc6GSfzD8Dy38yjw2GA2UxRpZy1lYB9SvcqIov67N+NPbsT2LdIsXtckQK5nz9TAFq8bulF4ky0ntliKQPgEDMsGoZ5lkXQw6+KnSfMC2TqJ6WkVNS78B/VIPES/yQ+yItfu9VgFs99H6FN4OKIbh7foraxqbPYQHIB9Tpd6Dqo4uQQS8y7cY0L2kQAAA"};
// la rareza de una carta de evento es el dibujito del evento (SEASON GREETINGS 2026 usa el de season greetings)
// el nombre del evento sin el año del final ("SEASON GREETINGS 2027" → "SEASON GREETINGS"), para juntar todos los años en uno
function sinAnio(ev) { return String(ev || "").replace(/\s*\d{4}$/, "").trim(); }
function icoEvento(ev) {
  const e = String(ev || "").toLowerCase().replace(/\s*\d{4}$/, "").trim();
  return ICO_EVENTO[e] || "";
}
// una carta: la imagen redondeada y abajo el nombre con la rareza al lado, más las líneas extra (copia, estado...)
function arteCarta(r, a, b, img) {
  const d = document.createElement("div");
  d.className = "carta" + (r === 3 ? " r3" : "") + (img ? " con-img" : "");
  d.style.setProperty("--a", a);
  d.style.setProperty("--b", b);
  if (img) {
    d._img = rutaEntera(img);
    // la imagen se baja recién cuando la carta está por aparecer en pantalla (así la página no se traba)
    d._poner = () => {
      d.style.setProperty("--img", `url("${rutaEntera(img)}")`);
      // el brillo usa la imagen como máscara; va con otra dirección para que el navegador la pida aparte (si no, reusa la copia guardada sin permiso y el brillo no se ve)
      d.style.setProperty("--mask", `url("${rutaEntera(img)}${img.includes("?") ? "&" : "?"}m=1")`);
      d.style.backgroundImage = "var(--img)";
      // la foto de lo que estás viendo se pide primero, antes que las que se bajan de fondo
      try { const u = rutaEntera(img), im = new Image(); im.fetchPriority = "high"; im.decoding = "async"; im.onload = () => fotosListas.add(u); im.src = u; } catch {}
    };
    if ("IntersectionObserver" in window) {
      arteCarta.obs = arteCarta.obs || new IntersectionObserver(es => {
        for (const e of es) if (e.isIntersecting) { arteCarta.obs.unobserve(e.target); e.target._poner(); }
      }, { rootMargin: "400px" });
      arteCarta.obs.observe(d);
    } else d._poner();
  }
  return d;
}
// AL BUSCAR O CAMBIAR DE PÁGINA: las cartas nuevas aparecen recién cuando sus fotos ya bajaron (máximo 3 segundos),
// así no se ven cuadros vacíos que se van llenando. Mientras, queda lo de antes con una ruedita encima.
const fotosListas = new Set(); // fotos que ya terminaron de bajar
function cambiarCuandoCarguen(caja, ...hijos) {
  const tok = caja._tok = (caja._tok || 0) + 1;
  const urls = [];
  for (const h of hijos) for (const c of (h.matches && h.matches(".carta") ? [h] : h.querySelectorAll ? h.querySelectorAll(".carta") : [])) if (c._img && !esLocal(c._img) && !fotosListas.has(c._img)) urls.push(c._img);
  const poner = () => { if (caja._tok !== tok) return; caja.classList.remove("esperando-fotos"); caja.replaceChildren(...hijos); };
  if (!urls.length || enPrueba()) return poner();
  caja.classList.add("esperando-fotos");
  let listo = false;
  const fin = () => { if (!listo) { listo = true; poner(); } };
  Promise.all(urls.map(u => new Promise(res => { const im = new Image(); im.fetchPriority = "high"; im.onload = () => { fotosListas.add(u); res(); }; im.onerror = res; im.src = u; }))).then(fin);
  setTimeout(fin, 3000);
}
// imagen chiquita (miniatura) para las listas; el detalle usa la grande
// las fotos que vienen con la página (img/…) con la dirección entera, así andan también dentro de variables de CSS
// ¿es una foto que viene con la página? (metida adentro, o un archivo al lado del index.html)
function esLocal(u) { return /^(data:|img\/|[0-9a-f]{12}\.(webp|png|jpe?g|gif|svg)$)/.test(u || ""); }
const rutaEntera = u => typeof u === "string" && esLocal(u) && !u.startsWith("data:") ? new URL(u, document.baseURI).href : u;
// pantallas con más resolución (celus, notebooks con zoom 125 %/150 %): la miniatura de 480 para que no se vea borrosa
const ANCHO_MINI = (window.devicePixelRatio || 1) >= 1.2 ? 480 : 320;
const mini = u => typeof API === "string" && u && u.startsWith(API + "/img/") && !u.includes("?") ? u + "?w=" + ANCHO_MINI : u;
// baja de antes las fotos de la página siguiente, así al pasar de página ya están (cada una una sola vez)
const yaPrecargadas = new Set();
function precargar(cartas) {
  for (const [img, r] of cartas) {
    const u = mini(img);
    if (!u || esLocal(u) || yaPrecargadas.has(u)) continue;
    yaPrecargadas.add(u);
    const im = new Image(); im.decoding = "async"; im.fetchPriority = "low"; im.onload = () => fotosListas.add(u); im.src = u;
    if (r === 3) { const m = new Image(); m.crossOrigin = "anonymous"; m.src = u + (u.includes("?") ? "&" : "?") + "m=1"; } // el brillo de las r3
  }
}
// PÁGINAS: 30 cartas por página (6 x 5) y abajo las flechas: primera, -10, anterior, número, siguiente, +10, última
const POR_PAGINA = 30;
function armarPaginas(caja, pag, total, ir) {
  caja.hidden = total < 2;
  if (total < 2) return caja.replaceChildren();
  const en = idioma === "en";
  const b = (txt, dest, aria, off) => `<button type="button" data-ir="${dest}" aria-label="${aria}"${off ? " disabled" : ""}>${txt}</button>`;
  caja.setAttribute("aria-label", en ? "Pages" : "Páginas");
  caja.innerHTML =
    b("|‹", 1, en ? "First page" : "Primera página", pag === 1) +
    b("«", Math.max(1, pag - 10), en ? "Back 10 pages" : "10 páginas atrás", pag === 1) +
    b("‹", pag - 1, en ? "Previous page" : "Página anterior", pag === 1) +
    `<label class="pag-num"><input type="number" min="1" max="${total}" value="${pag}" inputmode="numeric" aria-label="${en ? "Page" : "Página"}"><span>/ ${total}</span></label>` +
    b("›", pag + 1, en ? "Next page" : "Página siguiente", pag === total) +
    b("»", Math.min(total, pag + 10), en ? "Forward 10 pages" : "10 páginas adelante", pag === total) +
    b("›|", total, en ? "Last page" : "Última página", pag === total);
  const vamos = n => { ir(Math.min(total, Math.max(1, n))); caja.parentElement.scrollIntoView({ block: "start" }); scrollBy(0, -90); };
  caja.onclick = e => { const bt = e.target.closest("button[data-ir]"); if (bt && !bt.disabled) vamos(+bt.dataset.ir); };
  const input = caja.querySelector("input");
  input.onchange = () => vamos(parseInt(input.value, 10) || 1);
  input.onkeydown = e => { if (e.key === "Enter") input.blur(); };
}
// ref = de dónde sale la carta ("inv:3" = inventario[3], "idx:7" = catalogo[7]); sirve para abrir el detalle
function crearCarta({ nombre, r, a, b, img, lineas = "", falta = false, ref, nft = false, evento = "" }) {
  const t = document.createElement("div");
  t.className = "tile" + (falta ? " falta" : "");
  if (ref) {
    t.dataset.ref = ref;
    t.tabIndex = 0;
    t.setAttribute("role", "button");
    t.setAttribute("aria-label", tr("d_ver", { n: nombre }));
  }
  const d = arteCarta(r, a, b, mini(img));
  d.setAttribute("aria-hidden", "true");
  const pie = document.createElement("div");
  pie.className = "pie";
  const ico = r ? icoEvento(evento) : "";
  pie.innerHTML = `<span class="fila"><span>${nombre}</span>` + (ico
    ? `<small class="rareza ev" role="img" aria-label="${apEsc(evento)}" title="${apEsc(evento)}">${`<img src="${ico}" alt="">`.repeat(r)}</small>`
    : `<small class="rareza" role="img" aria-label="${tr("d_rareza_aria", { r })}">${"<i></i>".repeat(r)}</small>`) + `</span>${lineas}`;
  t.append(d, pie);
  if (nft) t.insertAdjacentHTML("beforeend", `<span class="nft" role="img" aria-label="${tr("d_nft_t")}" title="${tr("d_nft_t")}">✕</span>`);
  return t;
}
const filtros = ["fIdol","fGrupo","fEra","fRareza","fCopia","fOrden","fEvento"].map(campo);
// Tipo: "cartas" (las normales), "customs" (tus cartas custom) o "items" (tus packs y otros items)
var misItems = { packs: [], otros: [] };
function esCustomInv(c) {
  const m = c[10];
  if (m && typeof m.custom === "boolean") return m.custom;
  if (m && typeof modoReal !== "undefined" && modoReal) return !indiceCat.has(m.id) || /custom/i.test([c[0], c[1], c[2], c[8]].join(" "));
  return false;
}
// FOTOS DE LOS PACKS: nombre del pack (en minúscula, solo letras y números: "GO!" → "go") → foto. Los que no tienen foto salen con un color
const FOTOS_PACK = {
  "birthday": "img/548b189936e2.webp",
  "booster": "img/94f9b0845927.webp",
  "easter": "img/2be515797800.webp",
  "fashion": "img/5761ec1f863f.webp",
  "go": "img/798a7beb7364.webp",
  "greengreen": "img/3c20aff6142c.webp",
  "halloween": "img/b2f3f557077e.webp",
  "lullaby": "img/5798562ee4ea.webp",
  "martin": "img/ee23d223d5d6.webp",
  "martinbirthday": "img/548b189936e2.webp",
  "motion": "img/78006bba0509.webp",
  "plushie": "img/e2738a535f15.webp",
  "pride": "img/4d57efc82b0d.webp",
  "redred": "img/879f3d67ccd2.webp",
  "seasongreetings": "img/b98dfa5e0064.webp",
  "summer": "img/80dc99254771.webp",
  "tnt": "img/79756dcbedf0.webp",
};
// cada tipo de pack del bot (packType) → su nombre, su foto y qué hay que elegir al abrirlo (sale de packs.js y open.js del bot)
const INFO_PACK = {
  martin: ["Martin", "martin", "grupo"], shuffle: ["Lullaby", "lullaby"], elite: ["GREENGREEN", "greengreen", "grupo"],
  redred: ["REDRED", "redred"], motion: ["MOTION", "motion"], ultra: ["GO!", "go"], ruby: ["TNT", "tnt", "grupo"],
  mythical: ["FaSHioN", "fashion", "idol"], birthday: ["Birthday", "birthday"], martin_birthday: ["Birthday", "birthday"],
  booster: ["Booster", "booster"], easter: ["Easter", "easter"], plushie: ["Plushie", "plushie"], pride: ["Pride", "pride"],
  worldcup: ["World Cup", ""], summer: ["Summer", "summer"], halloween: ["Halloween", "halloween"],
  seasongreetings: ["Season Greetings", "seasongreetings"], xmas: ["Xmas", ""]
};
// las fotos de los álbumes en buena calidad (las hizo Rome)
const FOTOS_ALBUM = Object.fromEntries(["lngshot_sc","adp_adp","p1h_unique","team_wof","stayc_2love","kard_re","ateez_ghp5","itzy_motto","twice_tif","rv_queendom","enhypen_tsv","seventeen_fml","txt_bluehour","nct127_2baddies","bts_arirang","h2h_lemontang","katseye_wild","lesserafim_hot","aespa_lemonade","ive_wave"].map(k => [k, "img/album_" + k + ".webp"]));
const NOMBRES_ALBUM = { lngshot_sc: "LNGSHOT — SHOT CALLERS", team_wof: "&TEAM — We On Fire", p1h_unique: "P1Harmony — UNIQUE", ateez_ghp5: "ATEEZ — Golden Hour Part.5", adp_adp: "ALLDAY PROJECT", kard_re: "KARD — RE:", stayc_2love: "STAYC — 2:LOVE", rv_queendom: "Red Velvet — Queendom", twice_tif: "TWICE — THIS IS FOR", itzy_motto: "ITZY — MOTTO", enhypen_tsv: "ENHYPEN — THE SIN : VANISH", seventeen_fml: "SEVENTEEN — FML", txt_bluehour: "TXT — Blue Hour", nct127_2baddies: "NCT 127 — 2 Baddies", bts_arirang: "BTS — ARIRANG", h2h_lemontang: "Hearts2Hearts — Lemon Tang", katseye_wild: "KATSEYE — WILD", lesserafim_hot: "LE SSERAFIM — HOT", aespa_lemonade: "aespa — LEMONADE", ive_wave: "IVE — WAVE" };
const COLOR_ALBUM = {"adp_adp":"hsl(28 25% 55%)","aespa_lemonade":"hsl(71 85% 55%)","ateez_ghp5":"hsl(317 85% 55%)","bts_arirang":"hsl(224 25% 55%)","enhypen_tsv":"hsl(205 25% 55%)","h2h_lemontang":"hsl(203 77% 55%)","itzy_motto":"hsl(190 20% 62%)","ive_wave":"hsl(351 85% 55%)","kard_re":"hsl(240 15% 62%)","katseye_wild":"hsl(330 45% 65%)","lesserafim_hot":"hsl(30 54% 55%)","lngshot_sc":"hsl(351 85% 55%)","nct127_2baddies":"hsl(213 70% 50%)","p1h_unique":"hsl(181 85% 45%)","rv_queendom":"hsl(197 29% 55%)","seventeen_fml":"hsl(0 0% 62%)","stayc_2love":"hsl(199 38% 55%)","team_wof":"hsl(36 35% 50%)","twice_tif":"hsl(350 55% 62%)","txt_bluehour":"hsl(214 51% 65%)"};
// el color de cada pack (sale de su foto): para el fondo en el mercado y la tienda
const COLOR_PACK = {"birthday":"hsl(335 70% 58%)","booster":"hsl(305 70% 58%)","easter":"hsl(305 70% 58%)","fashion":"hsl(255 70% 58%)","go":"hsl(215 70% 58%)","greengreen":"hsl(125 70% 58%)","halloween":"hsl(35 70% 58%)","lullaby":"hsl(25 70% 58%)","martin":"hsl(205 70% 58%)","martinbirthday":"hsl(335 70% 58%)","motion":"hsl(55 70% 58%)","plushie":"hsl(175 70% 58%)","pride":"hsl(315 70% 58%)","redred":"hsl(5 70% 58%)","seasongreetings":"hsl(215 70% 58%)","summer":"hsl(215 70% 58%)","tnt":"hsl(5 70% 58%)","xmas":"hsl(5 70% 52%)","worldcup":"hsl(140 60% 45%)"};
function colorPack(tipo, nombre) {
  const k = String(tipo || ""), ip = INFO_PACK[k] || INFO_PACK[k.toLowerCase()] || [];
  const porNombre = String(nombre || "").toLowerCase().replace(/\s+pack$/, "").replace(/[^a-z0-9]/g, "");
  return COLOR_ALBUM[k] || COLOR_PACK[ip[1]] || COLOR_PACK[k.toLowerCase().replace(/[^a-z0-9]/g, "")] || COLOR_PACK[porNombre] || coloresDe("item-" + k)[0];
}
const esAlbumTipo = t => !!fotoAlbum(t) || /album$/i.test(String((packsVistos()[t] || {}).nombre || ""));
const fotoAlbum = k => FOTOS_ALBUM[String(k || "")] || FOTOS_ALBUM[String(k || "").toLowerCase()] || "";
function infoPack(tipo) {
  const k = String(tipo || "");
  const conocido = INFO_PACK[k] || INFO_PACK[k.toLowerCase()];
  const [nombre, foto, pide] = conocido || [k.replace(/_/g, " "), k.toLowerCase().replace(/[^a-z0-9]/g, "")];
  const v = packsVistos()[k] || {}; // los álbumes y packs nuevos: nombre y foto (el emoji del bot) que mandó el bot
  return { nombre: conocido ? nombre : v.nombre || NOMBRES_ALBUM[k] || nombre, foto: FOTOS_PACK[foto] || fotoAlbum(k) || v.img || "", pide: pide || "" };
}
// nombre y foto de cada tipo de pack o álbum que ya vimos (del inventario o de la tienda), guardados en el navegador
function packsVistos() {
  if (!packsVistos.m) { try { packsVistos.m = JSON.parse(localStorage.getItem("packs_vistos") || "{}") || {}; } catch { packsVistos.m = {}; } }
  return packsVistos.m;
}
function anotarPacks(lista) {
  const m = packsVistos(); let cambio = false;
  for (const p of lista || []) {
    const k = p && (p.tipo || p.key); if (!k || !(p.img || p.nombre)) continue;
    const v = m[k] || {}, n = { nombre: p.nombre || v.nombre || "", img: /^https:\/\//.test(p.img || "") ? p.img : v.img || "" };
    if (n.nombre !== v.nombre || n.img !== v.img) { m[k] = n; cambio = true; }
  }
  if (cambio) try { localStorage.setItem("packs_vistos", JSON.stringify(m)); } catch {}
}
function pintarItems() {
  const misItems = otroInv ? otroInv.items : window.misItems;
  const en = idioma === "en";
  // un casillero por cada tipo de pack, con cuántos tienes
  const cuenta = new Map();
  for (const p of misItems.packs) { const k = infoPack(p.tipo).nombre; const x = cuenta.get(k) || { tipo: p.tipo, n: 0 }; x.n++; cuenta.set(k, x); }
  const pq = campo("fPackQ").value.trim().toLowerCase(), pc = campo("fPackCat").value, po = campo("fPackOrden").value;
  const pasa = (nombre, tipo) => (!pq || (nombre + " " + tipo).toLowerCase().replace(/_/g, " ").includes(pq));
  const lista = [...cuenta].filter(([nombre, { tipo }]) => pasa(nombre, tipo) && (pc !== "otros") && (!pc || (pc === "albumes") === esAlbumTipo(tipo)));
  lista.sort((x, y) => po === "mas" ? y[1].n - x[1].n || x[0].localeCompare(y[0]) : po === "menos" ? x[1].n - y[1].n || x[0].localeCompare(y[0]) : x[0].localeCompare(y[0]));
  const tiles = lista.map(([nombre, { tipo, n }]) => {
    const { foto } = infoPack(tipo);
    const [a, b] = coloresDe("item-" + tipo);
    const t = crearCarta({ nombre, r: 0, a, b, img: foto, lineas: `<small>${esAlbumTipo(tipo) ? (en ? "Album" : "Álbum") : "Pack"}</small><span class="pack-n">×${n}</span>` });
    t.classList.add("item");
    if (!foto) t.querySelector(".carta").insertAdjacentHTML("beforeend", `<span class="item-nombre">${nombre}</span>`);
    if (!otroInv) { // tu propio inventario: botón para abrir el pack
      const cod = (misItems.packs.find(p => p.tipo === tipo) || {}).codigo || "";
      t.insertAdjacentHTML("beforeend", `<button type="button" class="pack-abrir" data-tipo="${apEsc(tipo)}" data-codigo="${apEsc(cod)}">${en ? "Open" : "Abrir"}</button>`);
    }
    return t;
  });
  for (const o of misItems.otros) {
    if ((pc && pc !== "otros") || !pasa(String(o), "")) continue;
    const [a, b] = coloresDe("item-" + o);
    const t = crearCarta({ nombre: o, r: 0, a, b, img: "", lineas: `<small>Item</small>` });
    t.classList.add("item");
    t.querySelector(".carta").insertAdjacentHTML("beforeend", `<span class="item-nombre">${o}</span>`);
    tiles.push(t);
  }
  campo("cartas-inv").replaceChildren(...tiles);
  const total = misItems.packs.length + misItems.otros.length;
  if (!tiles.length) campo("cartas-inv").textContent = total && (pq || pc) ? tr("sin_res") : tr("t_sin_items");
  campo("pag-inv").hidden = true;
  campo("cuenta").textContent = misItems.packs.length + misItems.otros.length + " items";
}
// ABRIR UN PACK desde la página: eliges grupo/idol si el pack lo pide, el bot arma las cartas,
// eliges las que quieres (si el pack es de elegir) y quedan en tu inventario. Usa lo mismo que /open en Discord.
const ELIGE_PACK = { martin: 2, shuffle: 2, elite: 3, redred: 1, motion: 2, ultra: 0, ruby: 0, mythical: 0, worldcup: 0 };
const AP = { b: null, token: null, elegir: 0, cartas: [], sel: new Set(), fin: 0, reloj: null, ocupado: false };
const apCuerpo = () => campo("abrir-pack").querySelector(".ap-cuerpo");
const apEn = () => idioma === "en";
const apEsc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// ABRIR_WEB = true deja abrir los packs desde la página (necesita el open.js y el webapi.js nuevos en el bot)
const ABRIR_WEB = true;
function apPuedeAbrir() { const s = sesionDiscord(); return enPrueba() || (ABRIR_WEB && modoReal && !!(s && s.tok)); }
async function apPost(ruta, datos) {
  const s = sesionDiscord();
  const r = await fetch(API + ruta, { method: "POST", headers: { Authorization: "Bearer " + s.tok, "Content-Type": "application/json" }, body: JSON.stringify(datos) });
  let j = null; try { j = await r.json(); } catch {}
  if (!r.ok) { const e = new Error((j && j.error) || (r.status === 404 ? "viejo" : "HTTP " + r.status)); e.status = r.status; throw e; }
  return j;
}
function apComando(b, pide) { return `/open pack:${b.dataset.codigo}` + (pide === "grupo" ? " grupo:" : pide === "idol" ? " grupo: idol:" : ""); }
function apInicio(b) {
  const { nombre, foto, pide } = infoPack(b.dataset.tipo);
  const en = apEn(), web = apPuedeAbrir();
  AP.b = b; AP.token = null; AP.ocupado = false;
  const campos = pide === "grupo" ? `<label><span>${en ? "Group" : "Grupo"}</span><input id="ap-grupo" list="ap-grupos" placeholder="aespa" autocomplete="off" required></label>` :
    pide === "idol" ? `<label><span>${en ? "Group" : "Grupo"}</span><input id="ap-grupo" list="ap-grupos" placeholder="aespa" autocomplete="off" required></label><label><span>Idol</span><input id="ap-idol" list="ap-idols" placeholder="Karina" autocomplete="off" required></label>` : "";
  apCuerpo().innerHTML = `<div class="ap-foto"${foto ? ` style="background-image:url('${foto}')"` : ""}></div><h3 class="ap-t">${apEsc(nombre)} Pack</h3>` +
    (web ? `<form class="ap-form">${campos}<button type="submit" class="ap-boton">${en ? "Open pack" : "Abrir pack"}</button></form>` :
      `<p class="ap-p">${en ? "For now, open it in Discord with <b>/open</b>. Soon you'll be able to open your packs right here too." : "Por ahora ábrelo en Discord con <b>/open</b>. ¡Muy pronto también vas a poder abrir tus packs desde aquí!"}</p><button type="button" class="ap-boton ap-listo">${en ? "OK" : "Listo"}</button>`) +
    `<datalist id="ap-grupos">${[...new Set(catalogo.map(c => c[1]))].sort().map(g => `<option value="${apEsc(g)}">`).join("")}</datalist><datalist id="ap-idols"></datalist>`;
  const g = campo("ap-grupo"), i = campo("ap-idol");
  if (g && i) g.addEventListener("input", () => {
    const gv = g.value.trim().toLowerCase();
    campo("ap-idols").innerHTML = [...new Set(catalogo.filter(c => c[1].toLowerCase() === gv).map(c => c[0]))].sort().map(n => `<option value="${apEsc(n)}">`).join("");
  });
}
// la cabecera de la ventana: foto del pack, nombre, lo que hay que hacer y (si hay) el reloj
function apCab(titulo, sub, reloj) {
  const { foto } = infoPack(AP.b?.dataset.tipo);
  return `<header class="ap-cab"><div class="ap-mini"${foto ? ` style="background-image:url('${foto}')"` : ""}></div><div class="ap-cab-t"><h3>${apEsc(titulo)}</h3><p>${sub}</p></div>` +
    (reloj ? `<span class="ap-reloj"><i></i><span id="ap-reloj">3:00</span></span>` : "") + `</header>`;
}
function apCarta(c, k) {
  const [a, b] = coloresDe(c.id || c.idol + c.era);
  const t = crearCarta({ nombre: apEsc(c.idol), r: c.rareza, a, b, img: enPrueba() ? c.img : (imgApi(c.img) || c.img), evento: c.evento, lineas: `<small>${apEsc(c.evento ? (c.grupo || c.evento) : (c.era || c.grupo))}</small>` }); // en los packs de evento va el grupo (es más fácil saber quién es)
  if (c.copia != null) t.insertAdjacentHTML("afterbegin", `<span class="copia-n">#${apEsc(c.copia)}</span>`);
  if (k != null) { t.dataset.k = k; t.tabIndex = 0; t.setAttribute("role", "button"); }
  return t;
}
function apError(msg) {
  const en = apEn();
  AP.ocupado = false; clearInterval(AP.reloj);
  apCuerpo().innerHTML = `<h3 class="ap-t">${en ? "Couldn't open it" : "No se pudo abrir"}</h3><p class="ap-p">${apEsc(msg)}</p><button type="button" class="ap-boton ap-volver">${en ? "Back" : "Volver"}</button>`;
}
function apElegir(r) {
  const en = apEn();
  AP.token = r.token; AP.elegir = r.elegir; AP.cartas = r.cartas; AP.sel = new Set(); AP.fin = Date.now() + (r.segundos || 180) * 1000;
  const sub = en ? `Pick ${r.elegir} ${r.elegir === 1 ? "card" : "cards"}` : `Elige ${r.elegir} ${r.elegir === 1 ? "carta" : "cartas"}`;
  apCuerpo().innerHTML = apCab(r.pack, sub, true) + `<div class="ap-grilla"></div><footer class="ap-pie"><span class="ap-cuenta" id="ap-cuenta"></span><span id="ap-falta" class="ap-falta"></span><button type="button" class="ap-boton ap-confirmar" disabled>${en ? "Keep these" : "Confirmar"}</button></footer>`;
  apCuerpo().querySelector(".ap-grilla").append(...r.cartas.map(apCarta));
  apMarcar();
  clearInterval(AP.reloj);
  AP.reloj = setInterval(() => {
    const s = Math.max(0, Math.ceil((AP.fin - Date.now()) / 1000));
    const el = campo("ap-reloj"); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    if (!s) { clearInterval(AP.reloj); AP.token = null; apError(en ? "Time's up. The pack went back to your inventory." : "Se terminó el tiempo. El pack volvió a tu inventario."); }
  }, 500);
}
function apMarcar() {
  const en = apEn(), falta = AP.elegir - AP.sel.size;
  for (const t of apCuerpo().querySelectorAll(".ap-grilla .tile")) t.classList.toggle("elegida", AP.sel.has(+t.dataset.k));
  campo("ap-cuenta").textContent = `${AP.sel.size} / ${AP.elegir}`;
  campo("ap-falta").textContent = falta ? (en ? `${falta} more to go` : `Te ${falta === 1 ? "falta" : "faltan"} ${falta}`) : (en ? "Ready!" : "¡Listo!");
  apCuerpo().querySelector(".ap-confirmar").disabled = !!falta;
}
function apResultado(r) {
  const en = apEn();
  clearInterval(AP.reloj); AP.token = null; AP.ocupado = false;
  const n = r.cartas.length;
  apCuerpo().innerHTML = apCab(en ? "You got" : "¡Conseguiste!", apEsc(r.pack || infoPack(AP.b?.dataset.tipo).nombre + " Pack") + ` · ${n} ${en ? (n === 1 ? "card" : "cards") : (n === 1 ? "carta nueva" : "cartas nuevas")}`) +
    `<div class="ap-grilla ap-res"></div><footer class="ap-pie"><button type="button" class="ap-boton ap-listo">${en ? "Done" : "¡Genial!"}</button></footer>`;
  apCuerpo().querySelector(".ap-grilla").append(...r.cartas.map(c => apCarta(c)));
  if (!enPrueba()) cargarYo(true); // trae tu inventario nuevo (el pack ya no está y las cartas sí)
}
// en el modo prueba no se toca el bot: inventa cartas con las del Índice
function apSimular(tipo, conToken) {
  const n = ELIGE_PACK[tipo] === 0 ? 5 : 12, pool = catalogo.filter(c => c[7]);
  const cartas = Array.from({ length: n }, () => { const c = pool[Math.floor(Math.random() * pool.length)] || catalogo[0]; return { id: c[8], idol: c[0], grupo: c[1], era: c[2], evento: c[4], rareza: c[3], copia: 1 + Math.floor(Math.random() * 40), img: c[7] }; });
  return conToken ? { pack: infoPack(tipo).nombre + " Pack", token: "prueba", elegir: ELIGE_PACK[tipo] ?? 2, segundos: 120, cartas } : { pack: infoPack(tipo).nombre + " Pack", cartas };
}
// otro pack tuyo que se ve en el mismo casillero (mismo nombre, aunque el tipo sea otro)
function apOtroPack(tipo) {
  const nom = infoPack(tipo).nombre, l = (window.misItems && misItems.packs) || [];
  return l.find(p => p.tipo === tipo) || l.find(p => infoPack(p.tipo).nombre === nom) || null;
}
// si la lista de la página estaba vieja (el bot dice que ese pack ya no está), la actualiza y prueba una vez más con otro
async function apAbrirPedir(b, grupo, idol) {
  const pedir = () => apPost("/api/packs/abrir", { codigo: b.dataset.codigo, tipo: b.dataset.tipo, grupo, idol });
  try { return await pedir(); }
  catch (e) {
    if (e.status !== 404 || e.message === "viejo") throw e;
    try { await cargarYo(true); } catch {}
    const otro = apOtroPack(b.dataset.tipo);
    if (!otro) throw e;
    b.dataset.codigo = otro.codigo; b.dataset.tipo = otro.tipo;
    return await pedir();
  }
}
async function apAbrir() {
  if (AP.ocupado) return;
  const b = AP.b, tipo = b.dataset.tipo, en = apEn();
  const grupo = campo("ap-grupo")?.value.trim() || "", idol = campo("ap-idol")?.value.trim() || "";
  AP.ocupado = true;
  apCuerpo().innerHTML = `<div class="ap-cargando"></div><p class="ap-p">${en ? "Opening your pack…" : "Abriendo tu pack…"}</p>`;
  try {
    const r = enPrueba() ? await new Promise(ok => setTimeout(() => ok(apSimular(tipo, ELIGE_PACK[tipo] !== 0)), 700))
      : await apAbrirPedir(b, grupo, idol);
    AP.ocupado = false;
    // ese pack ya no está: se saca de la lista enseguida (así el próximo "Abrir" usa otro código)
    if (!enPrueba() && window.misItems && misItems.packs) {
      const i = misItems.packs.findIndex(p => p.codigo === b.dataset.codigo);
      if (i >= 0) misItems.packs.splice(i, 1);
      const otro = apOtroPack(b.dataset.tipo);
      if (otro) { b.dataset.codigo = otro.codigo; b.dataset.tipo = otro.tipo; }
      try { if (campo("fTipo").value === "items") pintarItems(); } catch {}
    }
    r.token ? apElegir(r) : apResultado(r);
  } catch (e) {
    apError(e.message === "viejo" ? (en ? "The bot still can't open packs from the page. Use the command in Discord." : "El bot todavía no puede abrir packs desde la página. Usa el comando en Discord.") : e.message);
  }
}
async function apConfirmar() {
  if (AP.ocupado || AP.sel.size !== AP.elegir) return;
  const en = apEn(), elegidas = [...AP.sel];
  AP.ocupado = true;
  apCuerpo().querySelector(".ap-confirmar").textContent = en ? "Saving…" : "Guardando…";
  try {
    const r = enPrueba() ? { pack: "", cartas: elegidas.map(i => AP.cartas[i]) } : await apPost("/api/packs/elegir", { token: AP.token, indices: elegidas });
    apResultado(r);
  } catch (e) { apError(e.message); }
}
document.addEventListener("click", e => {
  const b = e.target.closest(".pack-abrir");
  if (!b) return;
  e.stopPropagation();
  apInicio(b);
  campo("abrir-pack").showModal();
}, true);
campo("abrir-pack").addEventListener("cancel", e => { if (AP.token || AP.ocupado) e.preventDefault(); }); // mientras eliges no se cierra
campo("abrir-pack").addEventListener("submit", e => { e.preventDefault(); apAbrir(); });
campo("abrir-pack").addEventListener("click", e => {
  const d = campo("abrir-pack");
  if (e.target.closest(".ap-cerrar") || (e.target === d && !AP.token && !AP.ocupado) || e.target.closest(".ap-listo")) {
    if (AP.token && !e.target.closest(".ap-listo")) {
      if (!confirm(apEn() ? "If you close it, the pack goes back to your inventory. Close?" : "Si cierras, el pack vuelve a tu inventario. ¿Cerrar?")) return;
      // le avisa al bot para que el pack vuelva enseguida (y puedas abrir otro)
      if (!enPrueba() && AP.token !== "prueba") apPost("/api/packs/cancelar", { token: AP.token }).then(() => cargarYo(true)).catch(() => {});
      clearInterval(AP.reloj); AP.token = null;
    }
    return d.close();
  }
  if (e.target.closest(".ap-volver")) return apInicio(AP.b);
  if (e.target.closest(".ap-confirmar")) return apConfirmar();
  const c = e.target.closest(".ap-copiar");
  if (c) return navigator.clipboard.writeText(d.querySelector(".ap-cmd code").textContent).then(() => { c.textContent = apEn() ? "Copied!" : "¡Copiado!"; }).catch(() => {});
  const t = e.target.closest(".ap-grilla:not(.ap-res) .tile");
  if (t && AP.token && !AP.ocupado) {
    const k = +t.dataset.k;
    if (AP.sel.has(k)) AP.sel.delete(k); else if (AP.sel.size < AP.elegir) AP.sel.add(k); else if (AP.elegir === 1) { AP.sel.clear(); AP.sel.add(k); }
    apMarcar();
  }
});
campo("abrir-pack").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".ap-grilla .tile[data-k]")) { e.preventDefault(); e.target.click(); } });
function pintar(irA) {
  pintar.pag = typeof irA === "number" ? irA : 1; // al cambiar un filtro vuelve a la página 1
  const tipo = campo("fTipo").value;
  campo("inventario").classList.toggle("modo-items", tipo === "items");
  if (tipo === "items") return pintarItems();
  // en Customs solo se puede filtrar por grupo e idol: lo demás queda bloqueado (y vacío)
  for (const id of ["fEra", "fEvento", "fRareza", "fCopia"]) {
    const f = campo(id), off = tipo === "customs";
    if (off) f.value = f.tagName === "SELECT" ? f.options[0].value : "";
    f.disabled = off;
    f.closest("label").classList.toggle("bloqueado", off);
  }
  const [idol, grupo, era, rareza, copia, orden, evento] = filtros.map(f => f.value.trim().toLowerCase());
  const fuente = otroInv ? otroInv.cartas : inventario;
  const lista = fuente.filter(c => (tipo === "customs") === esCustomInv(c) && !(tipo === "customs" && (!c[7] || /\/0B\//.test(c[7]))) && mismoIdol(c[0], idol) && coincide(c[1], grupo) && coincide(c[2], era) && coincide(c[8] || "", evento) &&
    (!rareza || c[3] == rareza) && (!copia || c[4] == copia));
  if (orden === "abc") lista.sort((x, y) => ordenAbc(x, y, 8) || x[4] - y[4]);
  if (orden === "old") lista.reverse();
  if (orden === "rareza") lista.sort((a, b) => b[3] - a[3]);
  if (orden === "copia") lista.sort((a, b) => a[4] - b[4]);
  if (orden === "idol") lista.sort((a, b) => a[0].localeCompare(b[0]));
  const posInv = new Map(fuente.map((c, k) => [c, k]));
  const totalPag = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  pintar.pag = Math.min(totalPag, pintar.pag);
  cambiarCuandoCarguen(campo("cartas-inv"), ...lista.slice((pintar.pag - 1) * POR_PAGINA, pintar.pag * POR_PAGINA).map(c => {
    const [nombre, , , r, n, a, b, img] = c;
    const t = crearCarta({ nombre, r, a, b, img, evento: c[8], ref: (otroInv ? "oinv:" : "inv:") + posInv.get(c) });
    t.insertAdjacentHTML("afterbegin", `<span class="copia-n">#${n}</span>`); // número de copia en la esquina, como en la Búsqueda
    return t;
  }));
  armarPaginas(campo("pag-inv"), pintar.pag, totalPag, pintar);
  precargar(lista.slice(Math.max(0, pintar.pag - 2) * POR_PAGINA, (pintar.pag + 3) * POR_PAGINA).map(c => [c[7], c[3]]));
  // lo que filtraste va primero en la fila de fotos que se bajan de fondo (así las de ese grupo, era… aparecen al toque)
  if (!enPrueba()) precargarLote("inv", lista.slice(0, 1500).concat(fuente.slice(0, 2500)).map(c => [c[7], c[3]]), 4000);
  if (!lista.length) campo("cartas-inv").textContent = tr("sin_res");
  campo("cuenta").textContent = tr("x_de_y", { a: lista.length, b: fuente.length });
}
// al escribir se espera un toque (con inventarios grandes no se traba a cada letra); los menús cambian al instante
for (const f of filtros) f.addEventListener("input", () => { clearTimeout(pintar.t); if (f.tagName === "SELECT") pintar(); else pintar.t = setTimeout(pintar, 120); });
campo("fTipo").addEventListener("input", pintar);
// en el celu: deslizar el dedo de costado sobre las cartas pasa de página (inventario e Índice)
function deslizarPaginas(caja, pag, actual) {
  let x0 = null, y0 = 0, t0 = 0;
  caja.addEventListener("touchstart", e => { if (e.touches.length !== 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
  caja.addEventListener("touchend", e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.8 || Date.now() - t0 > 700) return;
    const n = actual() || 1, b = pag.querySelector(`[data-ir="${dx < 0 ? n + 1 : n - 1}"]`);
    if (b && !b.disabled) b.click();
  }, { passive: true });
}
deslizarPaginas(campo("cartas-inv"), campo("pag-inv"), () => pintar.pag);
for (const id of ["fPackQ", "fPackCat", "fPackOrden"]) campo(id).addEventListener("input", () => { clearTimeout(pintar.t); pintar.t = setTimeout(pintarItems, id === "fPackQ" ? 120 : 0); });
campo("limpiar").addEventListener("click", () => {
  for (const f of [...filtros, campo("fPackQ"), campo("fPackCat"), campo("fPackOrden")]) f.value = f.tagName === "SELECT" ? f.options[0].value : "";
  pintar();
});
pintar();
// PERFIL (estilo Instagram): tus números, la carta favorita y la CC favorita del bot, más las favoritas que agregues aquí
var perfilYo = null; // lo que mandó /api/yo
var otroPerfil = null; // { id, usuario, nombre, avatar, coins, tinkets, racha, bio, favorita, ccFavorita, ccs:Set, cartas }
var perfilTab = "cartas";
// pestañas con íconos, como en IG: cuadrícula (cartas), estrella (favoritas) y medalla (CCs)
var ICONOS_TAB = {
  cartas: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><rect x="16" y="9.5" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1"/><rect x="16" y="16" width="5" height="5" rx="1"/></svg>',
  favs: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  ccs: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M7.5 17.5c1-2 2.6-3 4.5-3s3.5 1 4.5 3"/></svg>'
};
const PERFIL_TXT = {
  es: { cartas: "cartas", desde: " · Empezó a jugar el {f}", bio: "Todavía no escribió nada sobre sí.", fav: "FAVORITA", cc: "CC", agregar: "Agregar", t_cartas: "FAVORITAS", t_favs: "VITRINA", t_ccs: "CCS",
    v_cartas: "Todavía no tienes cartas.", v_favs: "Elige tus favoritas en Editar perfil → Favoritas.", v_ccs: "Todavía no tienes CCs.", ir_inv: "Toca una de tus cartas aquí abajo y después ★ Agregar a favoritas.",
    poner: "★ Agregar a favoritas", sacar: "★ Sacar de favoritas", racha: "Racha de {n} días",
    ver_inv: "Ver inventario", compartir: "Compartir perfil", volver: "Volver a mi perfil", copiado: "¡Link copiado! Pégalo donde quieras.", buscar_ph: "Usuario o ID de Discord", ver: "Ver", buscar_t: "Descubrir personas", cartas_n: "{n} cartas", ver_perfil: "Ver perfil", sin_gente: "Todavía no hay jugadores para mostrar.", cargando: "Cargando…", viendo: "Estás viendo el perfil de {q}.", v_favs_otro: "Todavía no eligió una favorita.", seguidores: "seguidores", seguidos: "seguidos", seguir: "Seguir", siguiendo: "Siguiendo", seguir_tb: "Seguir también", nota_ph: "Hoy me siento…", banner_chip: "Agregar banner", mas: "Más opciones", editar_c: "Editar", no_seguir: "No pude guardar eso en el bot. Prueba de nuevo.", nft_list: "NFT list", atras: "Volver a mi perfil", copiar: "Copiar link del perfil", editar: "Editar perfil", pe_bio: "Bio", pe_ph: "Cuéntanos algo sobre ti…", pe_color: "Color del borde de tu foto", pe_nota: "Tus cartas favoritas se eligen en la pestaña Favoritas.", cancelar: "Cancelar", guardar: "Guardar", guardado: "¡Listo! Guardé tu perfil.", no_guardo: "No pude guardar en el bot. Prueba de nuevo en un rato.", banner: "Banner", sin_banner: "Sin banner", subir: "Subir foto", sacar_b: "Sacar", foto_mal: "No pude leer esa foto. Prueba con otra." },
  en: { cartas: "cards", desde: " · Started playing on {f}", bio: "Nothing written here yet.", fav: "FAVORITE", cc: "CC", agregar: "Add", t_cartas: "FAVORITES", t_favs: "SHOWCASE", t_ccs: "CCS",
    v_cartas: "You don't have any cards yet.", v_favs: "Pick your favorites in Edit profile → Favorites.", v_ccs: "You don't have any CCs yet.", ir_inv: "Tap one of your cards below, then ★ Add to favorites.",
    poner: "★ Add to favorites", sacar: "★ Remove from favorites", racha: "{n}-day streak",
    ver_inv: "See inventory", compartir: "Share profile", volver: "Back to my profile", copiado: "Link copied! Paste it anywhere.", buscar_ph: "Discord username or ID", ver: "View", buscar_t: "Discover people", cartas_n: "{n} cards", ver_perfil: "View profile", sin_gente: "No players to show yet.", cargando: "Loading…", viendo: "You're viewing {q}'s profile.", v_favs_otro: "No favorite chosen yet.", seguidores: "followers", seguidos: "following", seguir: "Follow", siguiendo: "Following", seguir_tb: "Follow back", nota_ph: "Today I feel…", banner_chip: "Add banner", mas: "More options", editar_c: "Edit", no_seguir: "Couldn't save that to the bot. Try again.", nft_list: "NFT list", atras: "Back to my profile", copiar: "Copy profile link", editar: "Edit profile", pe_bio: "Bio", pe_ph: "Tell people about you…", pe_color: "Your photo border color", pe_nota: "Pick your favorite cards in the Favorites tab.", cancelar: "Cancel", guardar: "Save", guardado: "Done! Profile saved.", no_guardo: "Couldn't save to the bot. Try again later.", banner: "Banner", sin_banner: "No banner", subir: "Upload photo", sacar_b: "Remove", foto_mal: "Couldn't read that photo. Try another one." }
};
const pt = k => PERFIL_TXT[idioma === "en" ? "en" : "es"][k];
// tus favoritas extra quedan en este navegador (la favorita principal es la del bot, /fav en Discord)
function claveFav(meta, nombre, copia) { return (meta && meta.codigo) || `${nombre}|${copia}`; }
function claveFavInv(c) { return claveFav(c[10], c[0], c[4]); }
function favsPerfil() { const s = sesionDiscord(); try { return JSON.parse(localStorage.getItem("perfil_favs_" + (s ? s.id : "anon")) || "[]"); } catch { return []; } }
function guardarFavs(l) { const s = sesionDiscord(); try { localStorage.setItem("perfil_favs_" + (s ? s.id : "anon"), JSON.stringify(l)); } catch {} }
// cuándo cambiaste tus favoritas en este navegador: lo que manda el bot solo las pisa si es más nuevo
function favsT(v) { const s = sesionDiscord(), k = "perfil_favs_t_" + (s ? s.id : "anon"); try { if (v != null) localStorage.setItem(k, String(v)); return Number(localStorage.getItem(k)) || 0; } catch { return 0; } }
function pintarBotonFav() {
  const fb = campo("det-fav");
  if (fb && fb.dataset.k) fb.textContent = favsPerfil().includes(fb.dataset.k) ? pt("sacar") : pt("poner");
}
campo("det-fav").addEventListener("click", () => {
  const k = campo("det-fav").dataset.k, l = favsPerfil();
  const i = l.indexOf(k);
  i >= 0 ? l.splice(i, 1) : l.unshift(k);
  guardarFavs(l.slice(0, 30));
  pintarBotonFav(); pintarRecientes();
  guardarPerfilWeb({}, true);
});
function favPrincipal() {
  const datos = otroPerfil || perfilYo, inv = otroPerfil ? otroPerfil.cartas : inventario;
  const f = datos && datos.favorita;
  if (f) { const k = inv.findIndex(c => c[10] && (c[10].codigo === f || c[10].id === f || c[10].id === String(f).split(".")[0])); if (k >= 0) return k; }
  return enPrueba() && inv.length ? inv.reduce((m, c, k) => (c[3] > inv[m][3] ? k : m), 0) : -1; // en el modo prueba: la de más rareza
}
function ccFavorita() {
  if (typeof ccsTodas === "undefined" || !ccsTodas) return null; // todavía no se cargaron las CCs
  const datos = otroPerfil || perfilYo, suyas = otroPerfil ? otroPerfil.ccs : misCcs;
  const id = datos && datos.ccFavorita;
  if (id) return ccsTodas.find(c => c.id === String(id)) || null;
  return enPrueba() ? ccsTodas.find(c => suyas.has(c.id)) || null : null;
}
const fmtNum = n => Number(n || 0).toLocaleString(idioma === "en" ? "en" : "es-AR");
const ICO_RACHA = '<svg viewBox="0 0 24 24"><defs><linearGradient id="gRa" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffc83d"/></linearGradient></defs><path fill="url(#gRa)" d="M12 2.5c.6 3.2-1.3 5-3 6.9C7.4 11.2 6 13 6 15.6A6 6 0 0 0 18 15.6c0-2.6-1.2-4.4-2.4-5.6.1 1.6-.5 2.8-1.6 3.4.4-3.9-.8-8.4-2-10.9z"/><path fill="#fff3c4" opacity=".85" d="M12 21a2.8 2.8 0 0 1-2.8-2.8c0-1.6 1.3-2.6 2.2-3.8.3 1 .9 1.5 1.6 1.7.9.4 1.8 1.1 1.8 2.3A2.8 2.8 0 0 1 12 21z"/></svg>';
const ICO_CARTAS = '<svg viewBox="0 0 24 24"><rect x="3.2" y="5" width="11" height="15" rx="2.2" transform="rotate(-12 8.7 12.5)" fill="#c9b8ff" stroke="#7c5cff" stroke-width="1.3"/><rect x="9.2" y="3.6" width="11" height="15" rx="2.2" transform="rotate(9 14.7 11.1)" fill="#ffd1ec" stroke="#ff5fb8" stroke-width="1.3"/><path d="M0.00 -3.10L0.76 -1.05L2.95 -0.96L1.24 0.40L1.82 2.51L0.00 1.30L-1.82 2.51L-1.24 0.40L-2.95 -0.96L-0.76 -1.05z" transform="translate(14.7 11.35) rotate(9)" fill="#ff5fb8" stroke="#ff5fb8" stroke-width=".4" stroke-linejoin="round"/></svg>';
const ICO_COWONS = "img/984e0eeb4910.webp", ICO_TINKETS = "img/32f5c6d700ff.webp";
function pintarRecientes() {
  if (!campo("pn-cartas")) return;
  try { aplicarFondoPerfil(fondoActual()); } catch {}
  try { aplicarModoPerfil(); } catch {}
  const en = idioma === "en";
  const otro = otroPerfil, datos = otro || perfilYo, inv = otro ? otro.cartas : inventario, pre = otro ? "operf:" : "inv:";
  // quién: tu perfil o el de la persona que buscaste
  const s = sesionDiscord();
  campo("perfil-nombre").textContent = otro ? otro.nombre : s ? s.nombre : "usuario";
  campo("perfil-handle").textContent = "@" + (otro ? otro.usuario : s ? s.usuario : "usuario");
  const av = document.querySelector("#perfil .avatar");
  const fondo = otro ? (otro.avatar ? `url("${fotoHD(otro.avatar, 512)}"), ` : "") + "linear-gradient(140deg,var(--lima),var(--azul))" : fondoMio();
  av.style.backgroundImage = fondo; av.style.backgroundSize = fondo ? "cover" : "";
  campo("perfil-b1").textContent = otro ? pt("ver_inv") : pt("editar_c");
  campo("perfil-b2").hidden = !!otro;
  const sg = campo("perfil-seg");
  sg.hidden = !otro;
  if (otro) { sg.textContent = otro.loSigo ? pt("siguiendo") : otro.meSigue ? pt("seguir_tb") : pt("seguir"); sg.classList.toggle("siguiendo", !!otro.loSigo); sg.setAttribute("aria-pressed", !!otro.loSigo); }
  campo("perfil-b1").setAttribute("aria-expanded", !otro && !campo("perfil-edit").hidden);
  if (otro) campo("perfil-edit").hidden = true;
  const web = (datos && datos.web) || {};
  const editando = !otro && !campo("perfil-edit").hidden;
  pintarBorde(av, editando && colorElegido !== undefined ? colorElegido : web.color);
  aplicarAcento(null); // ya no hay "color de perfil": la página usa siempre tu color de la página
  const bUrl = !otro && bannerNuevo !== undefined && !campo("perfil-edit").hidden ? bannerNuevo : bannerDe(otro);
  campo("perfil-banner").hidden = !bUrl;
  campo("perfil-banner").style.backgroundImage = bUrl ? `url("${bUrl}")` : "";
  campo("perfil").classList.toggle("con-banner", !!bUrl);
  // si la foto del banner no carga, mejor no mostrar el cuadro negro
  if (bUrl && !esLocal(bUrl)) { const im = new Image(); im.onerror = () => { if (campo("perfil-banner").style.backgroundImage.includes(bUrl)) { campo("perfil-banner").hidden = true; campo("perfil").classList.remove("con-banner"); } }; im.src = bUrl; }
  campo("perfil-chip").hidden = !!otro || !!bUrl;
  campo("perfil-chip-t").textContent = pt("banner_chip");
  campo("perfil-b2").textContent = otro ? pt("nft_list") : pt("compartir");
  campo("perfil").classList.toggle("otro", !!otro);
  campo("perfil-top-u").textContent = otro ? otro.usuario : s ? s.usuario : "usuario";
  campo("perfil-menu").hidden = true; campo("perfil-mas").setAttribute("aria-expanded", "false");
  if (otro) { campo("perfil-top-u").textContent = otro.usuario; campo("perfil-atras").title = campo("perfil-atras").ariaLabel = pt("atras"); campo("perfil-mas").title = campo("perfil-mas").ariaLabel = pt("copiar"); }
  campo("perfil-buscar-b").title = campo("perfil-buscar-b").ariaLabel = pt("buscar_t");
  campo("perfil-quien").placeholder = pt("buscar_ph");
  campo("perfil-ver").textContent = pt("ver");
  campo("perfil-desc-t").textContent = ntx("Sugerencias para ti", "Suggested for you");
  campo("perfil-ver-todo").textContent = ntx("Ver todo", "See all");
  campo("gente-t").textContent = ntx("Descubrir", "Discover"); campo("gente-atras").ariaLabel = pt("atras");
  campo("gente-p").textContent = ntx("Perfiles que la gente decoró. Mira los que te gusten y sigue a sus dueños.", "Profiles people decorated. Check the ones you like and follow their owners.");
  // arriba: números, racha, desde cuándo juega y la bio
  campo("pn-seg").textContent = fmtNum(datos && datos.seguidores);
  campo("pn-sdos").textContent = fmtNum(datos && datos.seguidos);
  campo("pn-seg-t").textContent = pt("seguidores"); campo("pn-sdos-t").textContent = pt("seguidos");
  pintarNota(otro, datos);
  const racha = datos && datos.racha != null ? datos.racha : enPrueba() ? 4 : 0;
  campo("perfil-racha").textContent = "🔥 " + racha;
  campo("perfil-racha").title = pt("racha").replace("{n}", racha);
  const fechas = inv.map(c => c[10] && c[10].obtenida).filter(Boolean).map(Number);
  campo("perfil-desde").textContent = fechas.length ? pt("desde").replace(otro ? /^\s*·\s*/ : /^$/, "").replace("{f}", new Date(Math.min(...fechas)).toLocaleDateString(en ? "en" : "es-AR", { day: "numeric", month: "long", year: "numeric" })) : "";
  const bio = (datos && datos.bio) || "";
  campo("perfil-bio").textContent = bio || pt("bio");
  campo("perfil-bio").classList.toggle("vacia", !bio);
  // destacadas (circulitos): cowons, tinkets, racha, cartas y tus favoritas; al final "+" para agregar
  const iFav = favPrincipal(), cc = ccFavorita();
  const extras = otro ? ((otro.web && otro.web.favs) || []).map(k => inv.findIndex(c => claveFavInv(c) === k)).filter(k => k >= 0).slice(0, FAVS_EXTRA) : favsPerfil().map(k => inventario.findIndex(c => claveFavInv(c) === k)).filter(k => k >= 0).slice(0, FAVS_EXTRA);
  // arriba (al lado de seguidores): cuántas favoritas tiene; el total de cartas ya está en las tarjetas de abajo
  campo("pn-cartas").textContent = fmtNum(extras.length);
  campo("pn-cartas-t").textContent = ntx("publicaciones", "posts");
  const circulo = (clase, img, titulo, sub, alClick) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "ig-d " + clase;
    b.innerHTML = `<span class="c">${img ? `<i style="background-image:url('${String(img).replace(/'/g, "%27")}')"></i>` : "+"}</span><small>${sub ? `<b>${sub}</b>` : ""}${apEsc(titulo)}</small>`;
    b.addEventListener("click", alClick);
    return b;
  };
  const abrirInv = k => () => { pintarRecientes.tab("cartas"); const t = campo("recientes").querySelector(`[data-ref="${pre}${k}"]`); if (t) abrirDetalle(t); };
  const dest = [];
  // cowons, tinkets, racha y cartas: una fila propia arriba de las destacadas
  const corto = n => { n = Number(n) || 0; const f = (v, u) => (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toLocaleString(idioma === "en" ? "en" : "es") + u; return n >= 1e6 ? f(n / 1e6, "M") : n >= 1e4 ? f(n / 1e3, "K") : fmtNum(n); };
  const stat = (clase, ico, n, nombre) => {
    const d = document.createElement("div");
    d.className = "st " + clase; d.title = fmtNum(n) + " " + nombre.toLowerCase();
    d.innerHTML = `<span class="ic" aria-hidden="true">${esLocal(ico) ? `<img src="${ico}" alt="">` : ico}</span><span class="tx"><strong>${corto(n)}</strong><small>${apEsc(nombre)}</small></span>`;
    return d;
  };
  const stats = datos ? [
    stat("cowons", ICO_COWONS, datos.coins, ntx("Cowons", "Cowons")),
    stat("tinkets", ICO_TINKETS, datos.tinkets, ntx("Tinkets", "Tinkets")),
    stat("racha", ICO_RACHA, datos.racha != null ? datos.racha : enPrueba() ? 4 : 0, ntx("Días de racha", "Day streak")),
    stat("cartas", ICO_CARTAS, otro && otro.nCartas != null ? otro.nCartas : inv.length, ntx("Cartas", "Cards")),
  ] : [];
  campo("perfil-stats").replaceChildren(...stats);
  campo("perfil-stats").hidden = !stats.length;
  for (const k of extras) dest.push(circulo("", mini(inv[k][7]), inv[k][0], "", abrirInv(k)));
  if (!otro) dest.push(circulo("mas", "", pt("agregar"), "", () => { abrirEditar(true); tabEditar("favs"); }));
  campo("perfil-dest").replaceChildren(); campo("perfil-dest").hidden = true; // ya no se usan las destacadas
  // pestañas
  for (const k of ["cartas", "favs", "ccs"]) { const b = campo("pt-" + k); if (!b.firstChild) b.innerHTML = ICONOS_TAB[k]; b.title = b.ariaLabel = pt("t_" + k); b.setAttribute("aria-pressed", perfilTab === k); }
  const tile = k => { const c = inv[k]; const [nombre, grupo, , r, n, a, b, img] = c;
    const t = crearCarta({ nombre, r, a, b, img, evento: c[8], lineas: `<small>${apEsc(grupo)}</small>`, ref: pre + k }); t.insertAdjacentHTML("afterbegin", `<span class="copia-n">#${apEsc(n)}</span>`);
    // en el perfil la foto se pide ya (no espera a que la carta aparezca en pantalla): cuando entrás, ya está cargada
    const art = t.querySelector(".carta"); if (art && art._poner) { if (arteCarta.obs) arteCarta.obs.unobserve(art); art._poner(); art._poner = null; }
    return t; }; // en el perfil sin la crucecita de NFT
  // vitrina: tu carta favorita (vertical) y tu CC favorita (horizontal), al lado de las tarjetas
  {
    const vf = campo("vt-fav"), vc = campo("vt-cc");
    // vitrina: un solo panel con el fondo borroso de tu carta favorita (o de tu CC si no hay carta)
    { const fondoVt = iFav >= 0 ? mini(inv[iFav][7]) : cc ? (grandeApi(cc.img) || cc.img) : "";
      if (fondoVt) campo("vt-cajas").style.setProperty("--vt-bg", `url('${String(fondoVt).replace(/'/g, "%27")}')`); else campo("vt-cajas").style.removeProperty("--vt-bg"); }
    campo("vt-fav-t").textContent = ntx("Carta favorita", "Favorite card"); campo("vt-cc-t").textContent = ntx("CC favorita", "Favorite CC");
    if (iFav >= 0) {
      const t = tile(iFav); t.classList.add("vt-carta");
      // se abre el detalle igual que las cartas del tablero, sin cambiar de pestaña
      t.addEventListener("click", e => { e.stopPropagation(); abrirDetalle(t); });
      t.addEventListener("keydown", e => { if (e.key === "Enter") { e.stopPropagation(); abrirDetalle(t); } });
      vf.replaceChildren(t); vf.classList.remove("vacio");
    } else {
      vf.classList.add("vacio");
      vf.innerHTML = `<button type="button" class="vt-hueco"><b>★</b><span>${otro ? ntx("Sin carta favorita", "No favorite card") : ntx("Elige tu carta favorita", "Pick your favorite card")}</span></button>`;
      if (!otro) vf.querySelector("button").addEventListener("click", () => { abrirEditar(true); tabEditar("favs"); }); else vf.querySelector("button").disabled = true;
    }
    if (cc) {
      vc.classList.remove("vacio");
      vc.innerHTML = `<button type="button" class="vt-ccb" title="${apEsc(cc.era || cc.grupo || "CC")}"><i style="background-image:url('${String(grandeApi(cc.img) || cc.img).replace(/'/g, "%27")}')"></i><span><small>CC</small><b>${apEsc(cc.era || cc.grupo || "")}</b>${cc.idol || cc.grupo ? `<em>${apEsc([cc.idol, cc.grupo].filter(Boolean).join(" · "))}</em>` : ""}</span></button>`;
      vc.querySelector("button").addEventListener("click", () => verCcGrande(cc));
    } else {
      vc.classList.add("vacio");
      vc.innerHTML = `<div class="vt-hueco"><b>CC</b><span>${otro ? ntx("Sin CC favorita", "No favorite CC") : ntx("Todavía no tienes una CC favorita", "No favorite CC yet")}</span></div>`;
    }
  }
  const suyas = otro ? otro.ccs : misCcs;
  let tiles = [], vacio = "";
  // 1.ª pestaña: tus favoritas · ⭐: la vitrina (carta y CC favoritas) · 3.ª: algunas de tus CCs
  campo("vt-cajas").hidden = perfilTab !== "favs";
  campo("recientes").classList.toggle("es-ccs", perfilTab === "ccs");
  campo("recientes").classList.toggle("es-favs", perfilTab === "cartas");
  if (perfilTab === "cartas") {
    // las cartas que elegiste en la página (hasta 8); tu favorita del bot va en la ⭐ (vitrina)
    tiles = extras.slice(0, FAVS_EXTRA).map(tile);
    vacio = otro ? pt("v_favs_otro") : pt("v_favs");
  }
  else if (perfilTab === "favs") { tiles = []; vacio = ""; }
  else {
    const todas = (typeof ccsTodas === "undefined" || !ccsTodas ? [] : ccsTodas).filter(c => suyas.has(c.id));
    const limC = 9; // 3 filas de 3
    tiles = todas.slice(0, limC).map(c => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "cc-mini";
      b.innerHTML = `<i style="background-image:url('${String(grandeApi(c.img) || c.img || "").replace(/'/g, "%27")}')"></i><span><b>${apEsc(c.era || c.grupo || "")}</b><small>${apEsc([c.idol, c.grupo].filter(Boolean).join(" · "))}</small></span>`;
      b.addEventListener("click", () => verCcGrande(c));
      return b;
    });
    vacio = pt("v_ccs");
  }
  campo("recientes").replaceChildren(...tiles);
  if (!campo("perfil-vacio").dataset.fijo) {
    const pv = campo("perfil-vacio"); pv.hidden = tiles.length > 0 || !vacio || !!(otro && otro.cargando);
    // vacío como en IG: un ícono en un círculo y el texto grande; abajo, en tu perfil, cómo agregarlas
    const esCc = perfilTab === "ccs";
    const ico = esCc ? ICONOS_TAB.ccs : '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.4-2h5.8l1.4 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.4"/></svg>';
    const tit = esCc ? ntx("Aún no hay CCs", "No CCs yet") : ntx("Aún no hay publicaciones", "No posts yet");
    pv.innerHTML = `<span class="iv-ico">${ico}</span><b>${tit}</b>` + (otro ? "" : `<small>${apEsc(vacio)}</small>`);
  }
}
pintarRecientes.tab = k => {
  const orden = ["cartas", "favs", "ccs"], antes = orden.indexOf(perfilTab), despues = orden.indexOf(k);
  if (antes !== despues && antes >= 0) requestAnimationFrame(() => {
    for (const el of [campo("recientes"), campo("vt-cajas"), campo("perfil-vacio")]) {
      el.classList.remove("tab-der", "tab-izq"); void el.offsetWidth;
      el.classList.add(despues > antes ? "tab-der" : "tab-izq");
    }
  });
  perfilTab = k; pintarRecientes.verTodas = false; campo("perfil-vacio").hidden = true; pintarRecientes(); };
for (const b of document.querySelectorAll("#perfil .ig-tabs button")) b.addEventListener("click", () => pintarRecientes.tab(b.dataset.tab));
try { pintarRecientes(); } catch {} // al cargar todavía faltan datos (se vuelve a pintar cuando llegan)
// botones: ver inventario (o volver a tu perfil), compartir el link y buscar el perfil de otra persona
const quienOtro = () => /^\d{15,21}$/.test(String(otroPerfil.id)) ? String(otroPerfil.id) : otroPerfil.usuario;
campo("perfil-b1").addEventListener("click", () => {
  if (otroPerfil) { // su inventario: se muestra al toque con las cartas que ya vinieron con el perfil, y los packs llegan después
    const q = quienOtro(), o = otroPerfil;
    location.hash = "inventario";
    // su inventario de verdad (no las cartas del perfil, que pueden ser solo sus favoritas): se ve su nombre al toque y la ruedita mientras llega
    if (!enPrueba()) {
      // ya llegó su perfil completo (todas sus cartas): se muestran al toque y los packs llegan después
      const completo = o.nCartas == null && o.cartas && o.cartas.length;
      return setTimeout(() => {
        otroInv = { id: o.id, q, nombre: o.nombre || o.usuario, avatar: o.avatar, cartas: completo ? o.cartas : [], items: { packs: [], otros: [] }, cargando: !completo };
        tituloInv();
        if (completo) { pintar(1); verOtroInv(q, true); return; }
        const g = campo("cartas-inv"); g.replaceChildren(); g.classList.add("esperando-fotos"); if (campo("pag-inv")) campo("pag-inv").hidden = true;
        verOtroInv(q, true).then(() => {
          // si no llegó su inventario, se usan las cartas de su perfil completo
          if (otroInv && otroInv.cargando && otroInv.q === q) {
            const p = pedirPerfil(q);
            if (p) return p.then(d => { if (!otroInv || otroInv.q !== q || !d) return; otroInv.cartas = (d.cartas || []).map(c => { const [a, b] = coloresDe(c.id); return [c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]; }); otroInv.cargando = false; tituloInv(); pintar(1); }).catch(() => {});
          }
        }).finally(() => campo("cartas-inv").classList.remove("esperando-fotos"));
      }, 30);
    }
    return setTimeout(() => verOtroInv(q), 80);
  }
  abrirEditar(campo("perfil-edit").hidden);
});
campo("perfil-atras").addEventListener("click", () => {
  if (history.state && history.state.perfil && history.state.aca) return history.back();
  // entraste directo con el link de su perfil: la flecha te lleva al tuyo (no te saca de la página)
  history.pushState(null, "", urlPerfil(null)); hashVisto = location.hash; volverAMiPerfil();
});
campo("perfil-mas").addEventListener("click", e => {
  e.stopPropagation();
  const m = campo("perfil-menu"); m.hidden = !m.hidden;
  campo("perfil-mas").setAttribute("aria-expanded", !m.hidden);
  campo("pm-nft").textContent = pt("nft_list"); campo("pm-link").textContent = ntx("Dar regalo", "Send a gift");
  if (!m.hidden && otroPerfil) pedirNft(quienOtro()); // la NFT list se empieza a pedir apenas abrís el menú
});
campo("perfil-mas").addEventListener("pointerenter", () => { if (otroPerfil) pedirNft(quienOtro()); }, { passive: true });
campo("perfil-mas").addEventListener("touchstart", () => { if (otroPerfil) pedirNft(quienOtro()); }, { passive: true });
document.addEventListener("click", e => { const m = campo("perfil-menu"); if (!m.hidden && !m.contains(e.target)) { m.hidden = true; campo("perfil-mas").setAttribute("aria-expanded", "false"); } });
campo("pm-nft").addEventListener("click", () => { const q = quienOtro(); location.hash = "nft"; setTimeout(() => verOtroNft(q), 80); });
// "Dar regalo": te lleva a las membresías para regalarle una a esta persona
var regaloPara = "";
campo("pm-link").addEventListener("click", () => {
  campo("perfil-menu").hidden = true; campo("perfil-mas").setAttribute("aria-expanded", "false");
  abrirRegalo();
});
// DAR REGALO (como /transfer en Discord): elegir cartas, paquetes y Cowons para regalarle a esta persona
var rgSel = new Map(), rgPag = 1, rgPara = null, rgPaso = "elegir", rgEnviando = false;
const rgDlg = campo("rg-dlg");
function rgCartas() { return inventario.filter(c => c[10] && c[10].codigo && !c[9] && !c[10].enVenta); }
function rgPacks() { return ((window.misItems && misItems.packs) || []).filter(p => p && p.codigo); }
function rgMonedas() { return Number(DEMO.monedas) || 0; }
function rgCoins() { const n = Math.floor(Number(campo("rg-coins").value) || 0); return Math.max(0, n); }
function abrirRegalo() {
  const s = sesionDiscord();
  if (!otroPerfil) return;
  if (!enPrueba() && !(s && s.tok)) { campo("perfil-msg").textContent = ntx("Inicia sesión con Discord para mandar regalos.", "Log in with Discord to send gifts."); return; }
  rgPara = { id: otroPerfil.id, usuario: otroPerfil.usuario || otroPerfil.nombre };
  rgSel = new Map(); rgPag = 1; rgEnviando = false;
  for (const id of ["rg-idol", "rg-grupo", "rg-era", "rg-evento", "rg-coins"]) campo(id).value = "";
  campo("rg-rareza").value = ""; campo("rg-orden").value = "new"; campo("rg-tipo").value = "c";
  campo("rg-coin-ico").src = ICO_COWONS;
  // textos (español / inglés)
  campo("rg-t").textContent = ntx(`Un regalo para ${rgPara.usuario}`, `A gift for ${rgPara.usuario}`);
  campo("rg-l-tipo").textContent = ntx("Tipo", "Type"); campo("rg-l-grupo").textContent = ntx("Grupos", "Groups"); campo("rg-l-era").textContent = "Eras"; campo("rg-l-evento").textContent = ntx("Eventos", "Events"); campo("rg-l-rareza").textContent = ntx("Rareza", "Rarity"); campo("rg-l-orden").textContent = ntx("Ordenar por", "Sort by");
  const t = campo("rg-tipo").options; t[0].text = ntx("Cartas", "Cards"); t[1].text = ntx("Paquetes", "Packs");
  const o = campo("rg-orden").options; o[0].text = ntx("Más recientes", "Newest"); o[1].text = ntx("Más antiguas", "Oldest"); o[2].text = ntx("Rareza", "Rarity"); o[3].text = ntx("Número de copia", "Copy number");
  campo("rg-rareza").options[0].text = ntx("Todas", "All");
  campo("rg-pagina").textContent = ntx("Seleccionar esta página", "Select this page"); campo("rg-quitar").textContent = ntx("Quitar selección", "Clear selection");
  campo("rg-cancelar").textContent = ntx("Cancelar", "Cancel"); campo("rg-x").ariaLabel = ntx("Cerrar", "Close");
  campo("rg-ojo").textContent = ntx("Cuando lo envíes, ya no se puede deshacer.", "Once you send it, it can't be undone.");
  rgIrPaso("elegir");
  pintarRegalo();
  rgDlg.showModal();
}
function rgIrPaso(p) {
  rgPaso = p;
  campo("rg-elegir").hidden = p !== "elegir"; campo("rg-revisar").hidden = p !== "revisar"; campo("rg-listo").hidden = p !== "listo";
  campo("rg-coins-box").hidden = campo("rg-tienes").hidden = p !== "elegir";
  campo("rg-cancelar").textContent = p === "revisar" ? ntx("Volver", "Back") : ntx("Cancelar", "Cancel");
  campo("rg-cancelar").hidden = false;
  if (p === "listo") campo("rg-cancelar").textContent = ntx("Regalar más", "Give more");
  rgBotones();
}
function rgBotones() {
  const ok = campo("rg-ok"), hay = rgSel.size > 0 || rgCoins() > 0;
  ok.textContent = rgPaso === "elegir" ? ntx("Revisar regalo", "Review gift") : rgPaso === "revisar" ? (rgEnviando ? ntx("Enviando…", "Sending…") : ntx("Enviar regalo", "Send gift")) : ntx("Listo", "Done");
  ok.disabled = rgPaso === "elegir" ? !hay || rgCoins() > rgMonedas() : rgPaso === "revisar" ? rgEnviando : false;
  const a = campo("rg-ayuda");
  if (rgPaso === "elegir") {
    a.classList.toggle("mal", rgCoins() > rgMonedas());
    a.textContent = rgCoins() > rgMonedas() ? ntx("No tienes tantos Cowons.", "You don't have that many Cowons.") : ntx("Toca cartas o paquetes para añadirlos, o escribe una cantidad de Cowons.", "Tap cards or packs to add them, or type an amount of Cowons.");
  } else if (rgPaso === "listo") { a.classList.remove("mal"); a.textContent = ""; }
  campo("rg-tienes").innerHTML = `${ntx("Tienes", "You have")} ${fmtNum(rgMonedas())} <img src="${ICO_COWONS}" alt="Cowons">`;
}
function rgListaVisible() {
  const tipo = campo("rg-tipo").value;
  rgDlg.dataset.tipo = tipo;
  if (tipo === "p") return rgPacks().slice().sort((a, b) => (b.obtenida || 0) - (a.obtenida || 0)).map(p => ({ clave: "p:" + p.codigo, tipo: "p", p }));
  const [fi, fg, fe, fv] = ["rg-idol", "rg-grupo", "rg-era", "rg-evento"].map(id => campo(id).value.trim().toLowerCase());
  const rz = campo("rg-rareza").value, orden = campo("rg-orden").value;
  const fecha = c => Number(c[10] && c[10].obtenida) || 0;
  const l = rgCartas().filter(c => (!fi || String(c[0]).toLowerCase().includes(fi)) && (!fg || String(c[1]).toLowerCase().includes(fg)) && (!fe || String(c[2] || "").toLowerCase().includes(fe)) && (!fv || String(c[8] || "").toLowerCase().includes(fv)) && (!rz || String(c[3]) === rz));
  l.sort((x, y) => orden === "old" ? fecha(x) - fecha(y) : orden === "rareza" ? (y[3] - x[3]) || (fecha(y) - fecha(x)) : orden === "idol" ? String(x[0]).localeCompare(String(y[0])) || (fecha(y) - fecha(x)) : orden === "copia" ? (Number(x[4]) || 0) - (Number(y[4]) || 0) : fecha(y) - fecha(x));
  return l.map(c => ({ clave: "c:" + c[10].codigo, tipo: "c", c }));
}
function rgTile(x) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "fv-it" + (x.tipo === "p" ? " rg-pack" : ""); b.setAttribute("aria-pressed", rgSel.has(x.clave));
  if (x.tipo === "c") {
    const c = x.c, u = mini(c[7]);
    b.style.setProperty("--a", c[5]); b.style.setProperty("--b", c[6]);
    b.innerHTML = `<i${u ? ` style="background-image:url('${String(u).replace(/'/g, "%27")}')"` : ""}></i><span class="fv-n">#${apEsc(c[4])}</span><span class="fv-o">✓</span><b>${apEsc(c[0])}</b><small>${apEsc(c[1])}</small>`;
  } else {
    const { nombre, foto } = infoPack(x.p.tipo);
    b.innerHTML = `<i${foto ? ` style="background-image:url('${String(foto).replace(/'/g, "%27")}')"` : ""}></i><span class="fv-o">✓</span><b>${apEsc(nombre)}</b><small>${apEsc(x.p.codigo)}</small>`;
  }
  b.addEventListener("click", () => {
    if (rgSel.has(x.clave)) rgSel.delete(x.clave); else rgSel.set(x.clave, x);
    b.setAttribute("aria-pressed", rgSel.has(x.clave));
    rgCuenta();
  });
  return b;
}
var rgVisibles = [];
function pintarRegalo(irA) {
  if (typeof irA === "number") rgPag = irA;
  const lista = rgListaVisible();
  const POR = matchMedia("(max-width:700px)").matches ? 18 : 24;
  const paginas = Math.max(1, Math.ceil(lista.length / POR)); rgPag = Math.min(paginas, Math.max(1, rgPag));
  rgVisibles = lista.slice((rgPag - 1) * POR, rgPag * POR);
  const items = rgVisibles.map(rgTile);
  if (!items.length) {
    const p = document.createElement("p"); p.className = "fv-vacio";
    const tipo = campo("rg-tipo").value;
    p.textContent = tipo === "p" ? ntx("No tienes paquetes para regalar.", "You don't have packs to give.") : rgCartas().length ? ntx("No encontré cartas con esos filtros.", "No cards match those filters.") : ntx("No tienes cartas para regalar.", "You don't have cards to give.");
    items.push(p);
  }
  campo("rg-grid").replaceChildren(...items);
  campo("rg-grid").scrollTop = 0;
  rgDlg._total = lista.length;
  armarPaginas(campo("rg-pag"), rgPag, paginas, pintarRegalo);
  rgCuenta();
}
function rgCuenta() {
  const tipo = campo("rg-tipo").value, n = rgDlg._total || 0;
  const txt = tipo === "p" ? ntx(`${fmtNum(n)} paquetes que puedes regalar`, `${fmtNum(n)} packs you can give`) : ntx(`${fmtNum(n)} cartas que puedes regalar`, `${fmtNum(n)} cards you can give`);
  campo("rg-cuenta").textContent = txt + (rgSel.size ? ntx(` · ${rgSel.size} elegidas`, ` · ${rgSel.size} picked`) : "");
  campo("rg-quitar").disabled = !rgSel.size;
  campo("rg-pagina").disabled = !rgVisibles.length || rgVisibles.every(x => rgSel.has(x.clave));
  rgBotones();
}
for (const id of ["rg-idol", "rg-grupo", "rg-era", "rg-evento"]) campo(id).addEventListener("input", () => pintarRegalo(1));
for (const id of ["rg-tipo", "rg-rareza", "rg-orden"]) campo(id).addEventListener("change", () => pintarRegalo(1));
campo("rg-coins").addEventListener("input", () => rgBotones());
campo("rg-pagina").addEventListener("click", () => { for (const x of rgVisibles) rgSel.set(x.clave, x); pintarRegalo(); });
campo("rg-quitar").addEventListener("click", () => { rgSel.clear(); pintarRegalo(); });
const cerrarRegalo = () => { if (!rgEnviando) rgDlg.close(); };
campo("rg-x").addEventListener("click", cerrarRegalo);
rgDlg.addEventListener("click", e => { if (e.target === rgDlg) cerrarRegalo(); });
rgDlg.addEventListener("cancel", e => { if (rgEnviando) e.preventDefault(); });
campo("rg-cancelar").addEventListener("click", () => { if (rgPaso === "revisar") { if (!rgEnviando) rgIrPaso("elegir"); } else if (rgPaso === "listo") { rgIrPaso("elegir"); pintarRegalo(); } else cerrarRegalo(); });
function rgPartes() {
  const sel = [...rgSel.values()], nc = sel.filter(x => x.tipo === "c").length, np = sel.length - nc, m = rgCoins();
  const p = [];
  if (nc) p.push(ntx(`${fmtNum(nc)} carta${nc === 1 ? "" : "s"}`, `${fmtNum(nc)} card${nc === 1 ? "" : "s"}`));
  if (np) p.push(ntx(`${fmtNum(np)} paquete${np === 1 ? "" : "s"}`, `${fmtNum(np)} pack${np === 1 ? "" : "s"}`));
  if (m) p.push(`${fmtNum(m)} Cowons`);
  return p.length > 1 ? p.slice(0, -1).join(", ") + ntx(" y ", " and ") + p.at(-1) : p[0] || "";
}
function rgRevisar() {
  const sel = [...rgSel.values()], m = rgCoins();
  campo("rg-resumen").innerHTML = ntx(`Vas a regalarle a <b>@${apEsc(rgPara.usuario)}</b>: ${apEsc(rgPartes())}.`, `You're giving <b>@${apEsc(rgPara.usuario)}</b>: ${apEsc(rgPartes())}.`);
  const minis = sel.map(x => {
    const d = document.createElement("div");
    if (x.tipo === "c") { const u = mini(x.c[7]); d.className = "rg-mini"; d.style.setProperty("--a", x.c[5]); d.style.setProperty("--b", x.c[6]); if (u) d.style.backgroundImage = `url('${String(u).replace(/'/g, "%27")}')`; d.innerHTML = `<span>#${apEsc(x.c[4])}</span>`; d.setAttribute("aria-label", `${x.c[0]} #${x.c[4]}`); }
    else { const { nombre, foto } = infoPack(x.p.tipo); d.className = "rg-mini rg-pack"; if (foto) d.style.backgroundImage = `url('${String(foto).replace(/'/g, "%27")}')`; d.setAttribute("aria-label", nombre); }
    return d;
  });
  if (m) { const d = document.createElement("div"); d.className = "rg-mon"; d.innerHTML = `<img src="${ICO_COWONS}" alt=""><span>${fmtNum(m)}</span>`; minis.unshift(d); }
  campo("rg-lista").replaceChildren(...minis);
  campo("rg-ayuda").classList.remove("mal"); campo("rg-ayuda").textContent = "";
  rgIrPaso("revisar");
}
async function rgEnviar() {
  const sel = [...rgSel.values()], m = rgCoins();
  const cartasR = sel.filter(x => x.tipo === "c").map(x => x.c[10].codigo), packsR = sel.filter(x => x.tipo === "p").map(x => x.p.codigo);
  rgEnviando = true; rgBotones();
  try {
    let j;
    if (enPrueba()) { await new Promise(ok => setTimeout(ok, 500)); j = { ok: true, coins: rgMonedas() - m }; }
    else j = await apPost("/api/regalo", { para: String(rgPara.id), cartas: cartasR, packs: packsR, coins: m });
    // se saca de lo tuyo al toque (después se vuelve a pedir al bot para quedar igual)
    const fuera = new Set(cartasR);
    for (const k of [...cartasR, ...packsR]) rgDados.set(k, Date.now());
    for (let k = inventario.length - 1; k >= 0; k--) if (inventario[k][10] && fuera.has(inventario[k][10].codigo)) inventario.splice(k, 1);
    if (window.misItems && misItems.packs) misItems.packs = misItems.packs.filter(p => !packsR.includes(p.codigo));
    DEMO.monedas = j && typeof j.coins === "number" ? j.coins : rgMonedas() - m;
    if (perfilYo) { perfilYo.coins = DEMO.monedas; if (Array.isArray(perfilYo.cartas)) perfilYo.cartas = perfilYo.cartas.filter(c => !fuera.has(c.codigo)); }
    try { repintarTodo(); } catch {}
    try { if (typeof pintarSesion === "function") pintarSesion(); } catch {}
    campo("rg-listo-t").textContent = ntx("¡Regalo enviado!", "Gift sent!");
    campo("rg-listo-p").textContent = ntx(`@${rgPara.usuario} ya tiene ${rgPartes()}.`, `@${rgPara.usuario} now has ${rgPartes()}.`);
    rgEnviando = false; rgIrPaso("listo");
    rgSel = new Map(); campo("rg-coins").value = "";
    if (!enPrueba()) setTimeout(() => { try { cargarYo(true); } catch {} }, 600);
  } catch (e) {
    rgEnviando = false; rgBotones();
    const a = campo("rg-ayuda"); a.classList.add("mal");
    a.textContent = e && e.message && e.message !== "viejo" && !/^HTTP/.test(e.message) ? e.message : ntx("No se pudo mandar el regalo. Prueba de nuevo en un rato.", "Couldn't send the gift. Try again in a bit.");
  }
}
campo("rg-ok").addEventListener("click", () => {
  if (rgPaso === "elegir") rgRevisar();
  else if (rgPaso === "revisar") rgEnviar();
  else rgDlg.close();
});
// al salir de las membresías se olvida para quién era el regalo
addEventListener("hashchange", () => { if (location.hash !== "#membresias" && regaloPara) { regaloPara = ""; campo("regalo-para").hidden = true; } 
});
campo("perfil-b2").addEventListener("click", () => {
  const s = sesionDiscord(), u = otroPerfil ? otroPerfil.usuario : s ? s.usuario : "";
  const link = location.origin + urlPerfil(u);
  const listo = () => { campo("perfil-msg").textContent = pt("copiado"); };
  (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(listo, () => { campo("perfil-msg").textContent = link; });
});
// LA NOTA (la burbujita arriba de la foto, como en IG): dura 24 h y la ve todo el mundo
function pintarNota(otro, datos) {
  const b = campo("perfil-nota");
  if (b.querySelector("input")) return; // la estás escribiendo
  const nota = (datos && datos.web && datos.web.nota) || "";
  const can = (datos && datos.web && datos.web.cancion) || null;
  b.classList.toggle("mia", !otro);
  b.classList.toggle("vacia", !otro && !nota && !can);
  b.classList.toggle("con-cancion", !!can);
  colorBurbuja(b, (nota || can) && datos && datos.web ? datos.web.notaColor : "");
  b.hidden = !!otro && !nota && !can;
  if (can) b.innerHTML = htmlCancion(can, "nt-c") + (nota ? `<span class="nt-t">${apEsc(nota)}</span>` : ""); // como en IG: la canción arriba y el texto abajo
  else if (nota) b.innerHTML = `<span class="nt-t">${apEsc(nota)}</span>`; // hasta 3 renglones; el resto, tocándola
  else b.textContent = otro ? "" : pt("nota_ph");
  b.title = otro ? "" : pt("nota_ph");
  // un solo artista: va centrado; si son varios, al costado
  b.classList.toggle("un-art", !!can && !/,|&|\s(x|y|and|feat\.?|ft\.?|with)\s/i.test(String(can.a || "")));
  if (can) requestAnimationFrame(() => marquesina(b.querySelector(".nt-c b")));
  requestAnimationFrame(() => { const t = b.querySelector(".nt-t"); b.classList.toggle("larga", !!t && t.scrollHeight > t.clientHeight + 1); });
}
// el título de la canción va pasando (como en IG) si no entra; la foto queda quieta
function marquesina(el) {
  if (!el || el.classList.contains("mq")) return;
  if (el.scrollWidth <= el.clientWidth + 1) return;
  const t = el.textContent;
  el.classList.add("mq");
  el.innerHTML = `<span class="mq-in"><span>${apEsc(t)}</span><span aria-hidden="true">${apEsc(t)}</span></span>`;
  const ancho = el.querySelector(".mq-in>span").offsetWidth;
  el.style.setProperty("--mq-dur", Math.max(5, ancho / 28) + "s");
}
const ntx = (es, en) => idioma === "en" ? en : es;
function htmlCancion(c, clase) {
  const tapa = /^https:\/\/i\.scdn\.co\//.test(c.t || "") ? ` style="background-image:url('${c.t}')"` : "";
  return `<span class="${clase}"><i aria-hidden="true"${tapa}></i><span><b>♫ ${apEsc(c.n)}</b><small>${apEsc(c.a)}</small></span></span>`;
}
const embedSpotify = id => `<iframe class="sp-emb" src="https://open.spotify.com/embed/track/${encodeURIComponent(id)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify"></iframe>`;
campo("perfil-nota").addEventListener("click", () => {
  if (otroPerfil) { // la nota de otra persona: si tiene canción, se abre para escucharla
    const w = otroPerfil.web || {};
    const t = campo("perfil-nota").querySelector(".nt-t"), cortada = t && t.scrollHeight > t.clientHeight + 1;
    if (!w.cancion && !cortada) return; // sin canción y entra entera: no hay nada más para ver
    campo("no-t").textContent = ntx("Nota de ", "Note from ") + (otroPerfil.nombre || otroPerfil.usuario || "");
    campo("no-txt").textContent = w.nota || "";
    campo("no-emb").innerHTML = w.cancion ? embedSpotify(w.cancion.id) : "";
    campo("nota-oir").hidden = false;
    return;
  }
  abrirNotaDlg();
});
// cerrar las ventanitas con animación de salida (y recién al terminar se esconden)
function cerrarDlg(el, despues) {
  if (el.hidden || el.classList.contains("saliendo")) return;
  const fin = () => { el.classList.remove("saliendo"); el.hidden = true; if (despues) despues(); };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fin();
  el.classList.add("saliendo");
  setTimeout(fin, 220);
}
function cerrarOir() { cerrarDlg(campo("nota-oir"), () => campo("no-emb").replaceChildren()); }
campo("no-x").addEventListener("click", cerrarOir);
campo("nota-oir").addEventListener("click", e => { if (e.target === campo("nota-oir")) cerrarOir(); });
// vista previa de una CC (desde el perfil): imagen grande y datos, sin salir del perfil
function verCcGrande(c) {
  const d = campo("cc-ver"); if (!d || !c) return;
  d.querySelector("img").src = grandeApi(c.img) || c.img || "";
  d.querySelector("b").textContent = c.era || c.grupo || "CC";
  d.querySelector("span").textContent = [c.idol, c.grupo].filter(Boolean).join(" · ");
  d.querySelector("small").textContent = c.id ? "ID: " + c.id : "";
  if (!d.open) d.showModal();
}
campo("cc-ver").addEventListener("click", e => { if (e.target === campo("cc-ver") || e.target.closest(".cv-x")) campo("cc-ver").close(); });
// EDITOR DE LA NOTA: texto y/o una canción de Spotify
let ndCancion = null, ndTimer = 0, ndPedido = 0, ndColor = "";
const COLORES_NOTA = ["", "#d8f23c", "#ff6b8b", "#5ac8fa", "#a78bfa", "#ffb340", "#34d399", "#ffffff", "#1c3fb8"];
// color del texto según el fondo (claro → letra negra)
function letraPara(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return "";
  const n = parseInt(hex.slice(1), 16), l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return l > 0.6 ? "#111216" : "#f7f9ff";
}
function colorBurbuja(el, hex) {
  if (hex && letraPara(hex)) { el.style.setProperty("--nb", hex); el.style.setProperty("--nt", letraPara(hex)); }
  else { el.style.removeProperty("--nb"); el.style.removeProperty("--nt"); }
}
const CANCIONES_PRUEBA = [
  { id: "0VjIjW4GlUZAMYd2vXMi3b", n: "Blinding Lights", a: "The Weeknd" }, { id: "5sdQOyqq2IDhvmx2lHOpwd", n: "Super Shy", a: "NewJeans" },
  { id: "6VBhH7CyP56BXjp8VsDFPZ", n: "Supernova", a: "aespa" }, { id: "1Qrg8KqiBpW07V7PNxwwwL", n: "Kill Bill", a: "SZA" },
  { id: "3rUGC1vUpkDG9CZFHMur1t", n: "Magnetic", a: "ILLIT" }, { id: "2HRqTpkrJO5ggZyyK6NPWz", n: "Spicy", a: "aespa" },
  { id: "0V3wPSX9ygBnCm8psDIegu", n: "Anti-Hero", a: "Taylor Swift" }, { id: "6rdkCkjk6D12xRpdMXy0I2", n: "Smoke", a: "Dynamic Duo, Lee Young Ji" }];
function textosNotaDlg() {
  campo("nd-t").textContent = ntx("Tu nota", "Your note");
  campo("nd-txt").placeholder = pt("nota_ph");
  campo("nd-bus").placeholder = ntx("Busca en Spotify una canción o artista", "Search Spotify for a song or artist");
  campo("nd-paleta").ariaLabel = ntx("Color de la burbuja", "Bubble color");
  campo("nd-musica").ariaLabel = ntx("Agregar canción", "Add song");
  campo("nd-borrar").textContent = ntx("Borrar nota", "Delete note");
  campo("nd-ok").textContent = ntx("Listo", "Done");
}
function pintarNdCancion() {
  const c = campo("nd-cancion");
  if (!ndCancion) { c.replaceChildren(); return; }
  c.innerHTML = htmlCancion(ndCancion, "nd-c").replace(/<\/span>$/, `<button type="button" class="x" id="nd-sacar" aria-label="${ntx("Sacar canción", "Remove song")}">✕</button></span>`);
  campo("nd-sacar").addEventListener("click", () => { ndCancion = null; pintarNdCancion(); });
}
function abrirNotaDlg() {
  textosNotaDlg();
  const w = (perfilYo && perfilYo.web) || {};
  campo("nd-txt").value = w.nota || "";
  ndCancion = w.cancion || null;
  ndColor = w.notaColor || "";
  colorBurbuja(campo("nd-burbuja"), ndColor);
  const s = sesionDiscord(), f = s ? avatarDiscord(s) : "";
  campo("nd-av").style.backgroundImage = f || "";
  campo("nd-buscar").hidden = true; campo("nd-musica").setAttribute("aria-expanded", "false");
  campo("nd-bus").value = ""; campo("nd-res").replaceChildren(); campo("nd-msg").textContent = "";
  pintarNdCancion();
  campo("nota-dlg").hidden = false;
  ndNormal();
  setTimeout(() => campo("nd-txt").focus(), 50);
}
function cerrarNotaDlg() { cerrarDlg(campo("nota-dlg"), () => campo("nd-cancion").replaceChildren()); }
async function buscarCanciones(q) {
  if (enPrueba()) { const k = q.toLowerCase(); return CANCIONES_PRUEBA.filter(c => (c.n + " " + c.a).toLowerCase().includes(k)); }
  const s = sesionDiscord();
  const r = await fetch(API + "/api/canciones?q=" + encodeURIComponent(q), { headers: s && s.tok ? { Authorization: "Bearer " + s.tok } : {} });
  let j = null; try { j = await r.json(); } catch {}
  if (!r.ok) throw new Error((j && j.error) || (r.status === 404 ? ntx("Falta actualizar el bot para buscar canciones.", "The bot needs an update to search songs.") : "HTTP " + r.status));
  return (j && j.canciones) || [];
}
campo("nd-bus").addEventListener("input", () => {
  clearTimeout(ndTimer);
  const q = campo("nd-bus").value.replace(/\s+/g, " ").trim();
  if (q.length < 2) { campo("nd-res").replaceChildren(); campo("nd-msg").textContent = ""; return; }
  ndTimer = setTimeout(async () => {
    const yo = ++ndPedido;
    campo("nd-msg").textContent = ntx("Buscando…", "Searching…");
    try {
      const l = await buscarCanciones(q);
      if (yo !== ndPedido) return;
      campo("nd-msg").textContent = l.length ? "" : ntx("No encontré canciones con eso.", "No songs found.");
      campo("nd-res").replaceChildren(...l.map(c => {
        const b = document.createElement("button");
        b.type = "button"; b.innerHTML = htmlCancion(c, "nd-c"); const el = b.firstChild; el.setAttribute("role", "presentation");
        b.className = "nd-c"; b.innerHTML = el.innerHTML;
        b.addEventListener("click", () => { ndCancion = c; campo("nd-res").replaceChildren(); campo("nd-bus").value = ""; campo("nd-buscar").hidden = true; campo("nd-musica").setAttribute("aria-expanded", "false"); pintarNdCancion(); });
        return b;
      }));
    } catch (e) { if (yo === ndPedido) { campo("nd-res").replaceChildren(); campo("nd-msg").textContent = e.message; } }
  }, 350);
});
campo("nd-paleta").addEventListener("click", () => {
  ndColor = COLORES_NOTA[(COLORES_NOTA.indexOf(ndColor) + 1) % COLORES_NOTA.length];
  colorBurbuja(campo("nd-burbuja"), ndColor);
});
campo("nd-musica").addEventListener("click", () => {
  const abrir = campo("nd-buscar").hidden;
  campo("nd-buscar").hidden = !abrir; campo("nd-musica").setAttribute("aria-expanded", abrir);
  if (abrir) campo("nd-bus").focus(); else { campo("nd-res").replaceChildren(); campo("nd-msg").textContent = ""; }
});
campo("nd-ok").addEventListener("click", () => {
  const t = campo("nd-txt").value.replace(/\s+/g, " ").trim();
  const w = (perfilYo && perfilYo.web) || {};
  const viejaC = w.cancion ? w.cancion.id : "", nuevaC = ndCancion ? ndCancion.id : "";
  cerrarNotaDlg();
  if (t !== (w.nota || "") || viejaC !== nuevaC || ndColor !== (w.notaColor || "")) guardarNota(t, ndCancion, ndColor); else pintarRecientes();
});
campo("nd-borrar").addEventListener("click", () => { cerrarNotaDlg(); guardarNota("", null, ""); });
campo("nd-x").addEventListener("click", cerrarNotaDlg);
campo("nota-dlg").addEventListener("click", e => { if (e.target === campo("nota-dlg")) cerrarNotaDlg(); });
campo("nd-txt").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); campo("nd-ok").click(); } });
// mientras escribes crece; al salir vuelve al tamaño normal (achica la letra si hace falta)
function ndCrecer() { const t = campo("nd-txt"); t.style.fontSize = ""; t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }
function ndNormal() {
  const t = campo("nd-txt"); t.style.height = ""; t.style.fontSize = "";
  t.style.height = t.clientHeight + "px";
  let f = 20; while (t.scrollHeight > t.clientHeight + 1 && f > 12) { f -= 1; t.style.fontSize = f + "px"; }
}
campo("nd-txt").addEventListener("input", ndCrecer);
campo("nd-txt").addEventListener("focus", ndCrecer);
campo("nd-txt").addEventListener("blur", ndNormal);
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!campo("nota-dlg").hidden) cerrarNotaDlg(); if (!campo("nota-oir").hidden) cerrarOir(); });
function guardarNota(t, cancion, color) {
  if (!perfilYo) perfilYo = {};
  const c = cancion ? { id: cancion.id, n: cancion.n || "", a: cancion.a || "", t: cancion.t || "" } : null;
  color = color || "";
  perfilYo.web = { ...(perfilYo.web || {}), nota: t, cancion: c, notaColor: color };
  notaLocal = { web: { nota: t, cancion: c, notaColor: color }, hasta: Date.now() + 3 * 60e3 };
  // la copia guardada en este navegador también se actualiza, así al volver a entrar no aparece la vieja
  try { const s0 = sesionDiscord(); if (s0 && ultimoYo && ultimoYo.id === s0.id) { ultimoYo.datos.web = { ...(ultimoYo.datos.web || {}), ...notaLocal.web }; ultimoYo.texto = JSON.stringify(ultimoYo.datos); guardarGrande("yo_" + s0.id, ultimoYo.texto); } } catch {}
  pintarRecientes();
  const s = sesionDiscord();
  if (enPrueba()) { try { localStorage.setItem("perfil_nota_prueba", t); localStorage.setItem("perfil_cancion_prueba", c ? JSON.stringify(c) : ""); localStorage.setItem("perfil_notacolor_prueba", color); } catch {} return; }
  if (s && s.tok) apPost("/api/perfil", { nota: t, cancion: c, notaColor: color })
    .then(() => { if (notaLocal) notaLocal.hasta = Date.now() + 60e3; })
    .catch(e => { console.warn("API /api/perfil:", e); notaLocal = null; campo("perfil-msg").textContent = pt("no_guardo"); });
}
// SEGUIDORES Y SEGUIDOS: tocando los números se abre la lista (como en IG)
let sgDe = null, sgTipo = "seguidores", sgGente = [], sgPedido = 0;
const GENTE_PRUEBA = ["minji.cards", "hanni_pham", "sakura.m", "yuqi_love", "karina.aespa", "wonyoung", "danielle", "haerin.cat", "chaewon", "jake.sim", "sunghoon", "taehyun"];
function textosSeg() {
  campo("sg-tab-seguidores").textContent = ntx("Seguidores", "Followers");
  campo("sg-tab-seguidos").textContent = ntx("Seguidos", "Following");
  campo("sg-filtro").placeholder = ntx("Buscar", "Search");
}
function abrirSeg(tipo) {
  const s = sesionDiscord();
  if (!s && !enPrueba()) return;
  sgDe = otroPerfil ? { id: otroPerfil.id, usuario: otroPerfil.usuario } : { id: s ? s.id : "0", usuario: s ? s.usuario : "modo_prueba" };
  campo("sg-t").textContent = sgDe.usuario || "";
  textosSeg(); campo("sg-filtro").value = "";
  campo("seg-dlg").hidden = false;
  cargarSeg(tipo);
}
async function cargarSeg(tipo) {
  sgTipo = tipo;
  for (const b of document.querySelectorAll(".sg-tabs button")) b.setAttribute("aria-pressed", b.dataset.t === tipo);
  const yo = ++sgPedido;
  const clave = sgDe.id + "|" + tipo, ya = sgMemo.get(clave);
  if (ya) { sgGente = ya; pintarSeg(); } else { campo("sg-lista").replaceChildren(); campo("sg-msg").textContent = ntx("Cargando…", "Loading…"); }
  try {
    const gente = await pedirSeg(sgDe.id, tipo);
    if (yo !== sgPedido) return;
    sgGente = gente; pintarSeg();
    // de paso trae la otra pestaña, así al tocarla ya está
    const otra = tipo === "seguidores" ? "seguidos" : "seguidores";
    if (!sgMemo.has(sgDe.id + "|" + otra)) pedirSeg(sgDe.id, otra).catch(() => {});
  } catch (e) { if (yo === sgPedido && !ya) campo("sg-msg").textContent = e.message; }
}
const sgMemo = new Map(); // "id|tipo" → lista (se ve al toque y después se actualiza)
// las tuyas quedan guardadas en el navegador: al volver a entrar ya se ven sin esperar
try { const g = JSON.parse(localStorage.getItem("seg_guardados") || "{}"); for (const k in g) if (Array.isArray(g[k])) sgMemo.set(k, g[k]); } catch {}
const sgEnCamino = new Map();
function pedirSeg(id, tipo) {
  const k = id + "|" + tipo;
  if (sgEnCamino.has(k)) return sgEnCamino.get(k);
  const p = pedirSegYa(id, tipo).finally(() => sgEnCamino.delete(k));
  sgEnCamino.set(k, p);
  return p;
}
// se piden las dos listas antes de que toques (al entrar al perfil o al pasar el mouse por los números)
function precargarSeg() {
  const s = sesionDiscord();
  if (!s && !enPrueba()) return;
  const id = otroPerfil ? otroPerfil.id : s ? s.id : "0";
  if (!id) return;
  for (const t of ["seguidores", "seguidos"]) { const m = sgMemo.get(id + "|" + t); if (!m || !precargarSeg.hecho.has(id + "|" + t)) { precargarSeg.hecho.add(id + "|" + t); pedirSeg(id, t).catch(() => {}); } }
}
precargarSeg.hecho = new Set();
async function pedirSegYa(id, tipo) {
  {
    let gente;
    if (enPrueba()) {
      let sigo = []; try { sigo = JSON.parse(localStorage.getItem("sigo_prueba") || "[]"); } catch {}
      const n = tipo === "seguidores" ? 9 : 7, desde = tipo === "seguidores" ? 0 : 4;
      gente = GENTE_PRUEBA.slice(desde, desde + n).map((u, i) => ({ id: "p" + (desde + i), usuario: u, avatar: null, loSigo: sigo.includes(u) || (tipo === "seguidos" && !otroPerfil) }));
    } else {
      const s = sesionDiscord();
      const r = await fetch(API + "/api/seguidores/" + encodeURIComponent(id) + "?tipo=" + tipo, { headers: s && s.tok ? { Authorization: "Bearer " + s.tok } : {} });
      let j = null; try { j = await r.json(); } catch {}
      if (!r.ok) throw new Error((j && j.error) || (r.status === 404 ? ntx("Falta actualizar el bot para ver esta lista.", "The bot needs an update for this list.") : "HTTP " + r.status));
      gente = j.gente || [];
    }
    sgMemo.set(id + "|" + tipo, gente);
    const s = sesionDiscord();
    if (s && String(id) === String(s.id) && !enPrueba()) { try { localStorage.setItem("seg_guardados", JSON.stringify({ [id + "|seguidores"]: sgMemo.get(id + "|seguidores") || [], [id + "|seguidos"]: sgMemo.get(id + "|seguidos") || [] })); } catch {} }
    return gente;
  }
}
// lo que ya sabemos de una persona (nombre y foto) para mostrar su perfil al instante mientras llega el resto
var perfilPista = new Map();
function pintarSeg() {
  const f = campo("sg-filtro").value.trim().toLowerCase();
  const l = sgGente.filter(g => !f || String(g.usuario || "").toLowerCase().includes(f));
  campo("sg-msg").textContent = l.length ? "" : (sgGente.length ? ntx("Nadie con ese nombre.", "No one with that name.") : (sgTipo === "seguidores" ? ntx("Todavía no tiene seguidores.", "No followers yet.") : ntx("Todavía no sigue a nadie.", "Not following anyone yet.")));
  // los primeros de la lista se piden enseguida (cuando tocás uno, ya está)
  if (!f && !enPrueba()) setTimeout(() => { for (const g of l.slice(0, 12)) if (!g.soyYo) pedirPerfil(g.id, true); }, 150);
  campo("sg-lista").replaceChildren(...l.map(g => {
    const d = document.createElement("div");
    d.className = "sg-fila";
    const foto = g.avatar && /^https:\/\//.test(g.avatar) ? ` style="background-image:url('${String(fotoHD(g.avatar)).replace(/'/g, "%27")}')"` : "";
    d.innerHTML = `<button type="button" class="sg-quien"><i aria-hidden="true"${foto}></i><b>${apEsc(g.usuario || g.id)}</b></button>` +
      (g.soyYo ? "" : `<button type="button" class="sg-b${g.loSigo ? " si" : ""}">${g.loSigo ? ntx("Siguiendo", "Following") : ntx("Seguir", "Follow")}</button>`);
    if (!g.soyYo) { precargarPerfil(d.querySelector(".sg-quien"), g.id); perfilPista.set(String(g.id), { usuario: g.usuario, avatar: g.avatar }); }
    d.querySelector(".sg-quien").addEventListener("click", () => {
      cerrarSeg();
      if (g.soyYo) { if (otroPerfil) campo("perfil-atras").click(); return; }
      if (enPrueba()) verOtroPerfil(g.usuario); else verOtroPerfil(g.id);
    });
    const b = d.querySelector(".sg-b");
    if (b) b.addEventListener("click", async () => {
      const quiere = !g.loSigo;
      g.loSigo = quiere; pintarSeg();
      if (!otroPerfil && perfilYo) { perfilYo.seguidos = Math.max(0, (perfilYo.seguidos || 0) + (quiere ? 1 : -1)); pintarRecientes(); }
      if (enPrueba()) { try { const st = new Set(JSON.parse(localStorage.getItem("sigo_prueba") || "[]")); quiere ? st.add(g.usuario) : st.delete(g.usuario); localStorage.setItem("sigo_prueba", JSON.stringify([...st])); } catch {} return; }
      try { await apPost("/api/seguir", { id: g.id, seguir: quiere }); }
      catch (e) { g.loSigo = !quiere; pintarSeg(); campo("sg-msg").textContent = pt("no_seguir"); }
    });
    return d;
  }));
}
function cerrarSeg() { cerrarDlg(campo("seg-dlg")); }
for (const id of ["pn-seg", "pn-sdos"]) {
  const el = campo(id).parentElement;
  el.addEventListener("click", () => abrirSeg(id === "pn-seg" ? "seguidores" : "seguidos"));
  el.addEventListener("pointerenter", precargarSeg); el.addEventListener("touchstart", precargarSeg, { passive: true });
}
addEventListener("hashchange", () => { if (location.hash === "#perfil") setTimeout(precargarSeg, 900); });
// cada vez que entrás al perfil arranca en la pestaña principal (donde pusiste tus cartas)
addEventListener("hashchange", () => { if (location.hash === "#perfil" && perfilTab !== "cartas" && !(history.state && history.state.perfil)) { perfilTab = "cartas"; try { pintarRecientes(); } catch {} } });
if (location.hash === "#perfil") setTimeout(precargarSeg, 1500);
for (const b of document.querySelectorAll(".sg-tabs button")) b.addEventListener("click", () => cargarSeg(b.dataset.t));
campo("sg-filtro").addEventListener("input", pintarSeg);
campo("sg-x").addEventListener("click", cerrarSeg);
campo("seg-dlg").addEventListener("click", e => { if (e.target === campo("seg-dlg")) cerrarSeg(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !campo("seg-dlg").hidden) cerrarSeg(); });
// SEGUIR (como en IG): cambia los números al toque y lo guarda en el bot
campo("perfil-seg").addEventListener("click", async () => {
  const o = otroPerfil;
  if (!o) return;
  const quiere = !o.loSigo;
  o.loSigo = quiere;
  o.seguidores = Math.max(0, (o.seguidores || 0) + (quiere ? 1 : -1));
  if (perfilYo) perfilYo.seguidos = Math.max(0, (perfilYo.seguidos || 0) + (quiere ? 1 : -1));
  if (enPrueba()) {
    o.web = { ...(o.web || {}), nota: quiere && o.meSigue ? o.notaPrueba || "" : "" };
    try { const l = new Set(JSON.parse(localStorage.getItem("sigo_prueba") || "[]")); quiere ? l.add(o.usuario) : l.delete(o.usuario); localStorage.setItem("sigo_prueba", JSON.stringify([...l])); } catch {}
    return pintarRecientes();
  }
  pintarRecientes();
  try {
    const j = await apPost("/api/seguir", { id: o.id, seguir: quiere });
    if (otroPerfil !== o) return;
    if (j && typeof j.seguidores === "number") o.seguidores = j.seguidores;
    // si ahora se siguen entre los dos, el bot ya deja ver su nota
    const d = await api("/api/perfil/" + encodeURIComponent(o.id), true);
    if (otroPerfil !== o) return;
    o.web = d.web || {}; o.loSigo = !!d.loSigo; o.meSigue = !!d.meSigue; o.seguidores = d.seguidores || 0; o.seguidos = d.seguidos || 0;
    pintarRecientes();
  } catch (e) { console.warn("API /api/seguir:", e); campo("perfil-msg").textContent = pt("no_seguir"); }
});
campo("perfil-chip").addEventListener("click", () => abrirEditar(true));
// EDITAR PERFIL: bio y color del borde de la foto (se guardan en el bot; las favoritas también)
var COLORES_PERFIL = ["#000000", "#d8f23c", "#5ac8fa", "#ff5fa2", "#a78bfa", "#ff9f43", "#ff4d4d", "#ffd23f", "#ffffff"];
// "sin" = sin borde
const HOLOS = {};
const bordeValido = c => COLORES_PERFIL.includes(c) || c in HOLOS || c === "sin" || /^#[0-9a-f]{6}$/i.test(String(c || ""));
function pintarBorde(av, c) {
  av.classList.remove("b-holo", "b-sin"); av.style.borderColor = ""; av.style.removeProperty("--holo");
  if (c in HOLOS) { av.classList.add("b-holo"); av.style.setProperty("--holo", HOLOS[c]); }
  // "sin borde" ya no existe: quien lo tenía guardado ve el borde negro de siempre
  else av.style.borderColor = /^#[0-9a-f]{6}$/i.test(String(c || "")) ? c : "#000000"; // por defecto, negro
}
// color del perfil: cambia --lima solo dentro de tu perfil (botones, pestañas, detalles)
const ACENTOS = ["#d8f23c", "#7cf0c8", "#5ac8fa", "#7b8cff", "#c084fc", "#ff7ad9", "#ff6b6b", "#ffb347", "#ffe066"];
var acentoElegido;
// FONDO DEL PERFIL: el recuadro de todo el perfil toma el color que elijas (oscurecido, así el texto se sigue leyendo)
var fondoElegido = "";
const FONDOS_PERFIL = ["", "#cfe8ff", "#ffd6e8", "#e4d7ff", "#d4f5e2", "#fff1c4", "#ffdcc7", "#2b2f3a", "#352563", "#173a6b", "#1d4a37", "#5a1d2e"];
const fondoValido = c => /^#[0-9a-f]{6}$/i.test(String(c || ""));
const mezclaFondo = (c, claro) => claro ? `color-mix(in srgb, ${c} 26%, #ffffff)` : `color-mix(in srgb, ${c} 40%, #0c0d10)`;
// el color va en el panel grande de atrás del perfil (el recuadro con tu info queda igual); las letras de arriba se ajustan para leerse
const esClaro = c => { const n = parseInt(c.slice(1), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6; };
function aplicarFondoPerfil(c) {
  const p = campo("perfil");
  if (fondoValido(c)) { p.style.setProperty("--pf-pag", c); p.style.setProperty("--pf-txt", esClaro(c) ? "#111" : "#fff"); }
  else { p.style.removeProperty("--pf-pag"); p.style.removeProperty("--pf-txt"); }
}
// el perfil de otra persona se ve en el modo (claro u oscuro) que usa esa persona; el tuyo, con tu modo
const modoTema = () => leerTema().oscuro === false ? "claro" : "oscuro";
function aplicarModoPerfil() {
  const p = campo("perfil"), m = otroPerfil && (otroPerfil.web || {}).modo;
  p.classList.toggle("t-claro", m === "claro"); p.classList.toggle("t-oscuro", m === "oscuro");
  // tu modo se guarda en el bot (una vez), así los demás ven tu perfil como lo diseñaste
  const s = sesionDiscord();
  if (!otroPerfil && perfilYo && perfilYo.web && s && s.tok && !enPrueba() && perfilYo.web.modo !== modoTema() && !aplicarModoPerfil.mandado) {
    aplicarModoPerfil.mandado = true; perfilYo.web.modo = modoTema();
    apPost("/api/perfil", { modo: modoTema() }).catch(() => {});
  }
}
function fondoActual() {
  if (otroPerfil) return (otroPerfil.web || {}).fondo || "";
  if (!campo("perfil-edit").hidden && editarAntes) return fondoElegido;
  return ((perfilYo && perfilYo.web) || {}).fondo || "";
}
// mientras miras un perfil, TODA la página (logo, barra, botones) toma el color de ese perfil; al salir vuelve tu color
var acentoVista = null;
function aplicarAcento(hex) {
  hex = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex.toLowerCase() : null; // null: el color que elegiste para la página
  if (acentoVista === hex) return;
  acentoVista = hex;
  try { aplicarTema(); } catch {} // al cargar la página todavía no existe: se aplica después solo
}
let colorElegido = "";
var fotoArchivo = null; // el GIF elegido (se manda recién al guardar)
var fotoNueva; // undefined: sin cambios; "": volver a la de Discord; "data:…": la foto nueva
function fondoFotoEditando(s) {
  if (fotoNueva === undefined) return avatarDiscord(s, false, true);
  return fotoNueva ? `url("${fotoNueva}"), linear-gradient(140deg,var(--lima),var(--azul))` : avatarDiscord(s, true);
}
// tu foto en el perfil: mientras editas se ve la nueva; en modo prueba (sin Discord) la que subiste o el degradé
function fondoMio() {
  const s = sesionDiscord(), editando = !campo("perfil-edit").hidden;
  if (s) return editando ? fondoFotoEditando(s) : avatarDiscord(s, false, true);
  const u = editando && fotoNueva !== undefined ? fotoNueva : enPrueba() ? miFotoPropia() : "";
  return u ? `url("${u}"), linear-gradient(140deg,var(--lima),var(--azul))` : "";
}
function pintarVistaFoto() {
  if (typeof cpRecomendar === "function" && !campo("perfil-edit").hidden) setTimeout(cpRecomendar, 0);
  campo("pe-foto-v").style.backgroundImage = fondoMio();
  campo("pe-foto-dc").hidden = fotoNueva === "" || (fotoNueva === undefined && !miFotoPropia());
  pintarRecientes();
}
// recorta la foto al medio en un cuadrado de 400x400 para que pese poco
function fotoACuadrado(archivo) {
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(archivo), im = new Image();
    im.onload = () => {
      const L = 400, c = document.createElement("canvas"); c.width = L; c.height = L;
      const k = Math.max(L / im.naturalWidth, L / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      c.getContext("2d").drawImage(im, (L - w) / 2, (L - h) / 2, w, h);
      URL.revokeObjectURL(url);
      let d = c.toDataURL("image/webp", .86);
      if (!d.startsWith("data:image/webp")) d = c.toDataURL("image/jpeg", .86);
      ok(d);
    };
    im.onerror = () => { URL.revokeObjectURL(url); mal(new Error("foto")); };
    im.src = url;
  });
}
var bannerNuevo; // undefined: sin cambios; "": sacarlo; "data:…": la foto nueva
function bannerDe(otro) {
  if (otro) return otro.web && otro.web.bannerV && !enPrueba() ? `${API}/api/banner/${otro.id}?v=${otro.web.bannerV}` : "";
  if (enPrueba()) { try { return localStorage.getItem("perfil_banner_prueba") || ""; } catch { return ""; } }
  const s = sesionDiscord(), w = perfilYo && perfilYo.web;
  return s && w && w.bannerV ? `${API}/api/banner/${s.id}?v=${w.bannerV}` : "";
}
function pintarVistaBanner() {
  if (typeof cpRecomendar === "function" && !campo("perfil-edit").hidden) setTimeout(cpRecomendar, 0);
  const u = bannerNuevo !== undefined ? bannerNuevo : bannerDe(null), v = campo("pe-banner-v");
  v.style.backgroundImage = u ? `url("${u}")` : ""; v.textContent = u ? "" : pt("sin_banner");
  campo("pe-banner-sacar").hidden = !u;
  pintarRecientes();
}
// achica la foto a 1500x500 (recortada al medio) para que pese poco
function fotoABanner(archivo) {
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(archivo), im = new Image();
    im.onload = () => {
      const W = 1500, H = 500, c = document.createElement("canvas"); c.width = W; c.height = H;
      const k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      c.getContext("2d").drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
      URL.revokeObjectURL(url);
      let d = c.toDataURL("image/webp", .82);
      if (!d.startsWith("data:image/webp")) d = c.toDataURL("image/jpeg", .82);
      ok(d);
    };
    im.onerror = () => { URL.revokeObjectURL(url); mal(new Error("foto")); };
    im.src = url;
  });
}
campo("pe-banner-f").addEventListener("change", async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = "";
  if (!f) return;
  try { bannerNuevo = await fotoABanner(f); pintarVistaBanner(); } catch { campo("perfil-msg").textContent = pt("foto_mal"); }
});
campo("pe-banner-sacar").addEventListener("click", () => { bannerNuevo = ""; pintarVistaBanner(); });
campo("pe-foto-f").addEventListener("change", async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = "";
  if (!f) return;
  // GIF: se manda tal cual (si pasa por el canvas deja de moverse); el bot lo recorta a 400x400 y lo deja animado
  if (f.type === "image/gif") {
    if (f.size > 10 * 1024 * 1024) { campo("perfil-msg").textContent = ntx("Ese GIF es muy pesado: elige uno de 10 MB o menos.", "That GIF is too big: pick one of 10 MB or less."); return; }
    // la vista previa usa el archivo directo (al toque y sin trabar); recién al guardar se convierte para mandarlo
    fotoArchivo = f; fotoNueva = URL.createObjectURL(f); pintarVistaFoto();
    return;
  }
  fotoArchivo = null;
  try { fotoNueva = await fotoACuadrado(f); pintarVistaFoto(); } catch { campo("perfil-msg").textContent = pt("foto_mal"); }
});
campo("pe-foto-dc").addEventListener("click", () => { fotoNueva = ""; fotoArchivo = null; pintarVistaFoto(); });
const leerDataURL = f => new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = mal; r.readAsDataURL(f); });
function webLocal() { const s = sesionDiscord(); try { return JSON.parse(localStorage.getItem("perfil_web_" + (enPrueba() ? "prueba" : s ? s.id : "anon")) || "{}"); } catch { return {}; } }
function abrirEditar(abrir) {
  const f = campo("perfil-edit"), fondo = campo("pe-fondo");
  clearTimeout(abrirEditar.t);
  f.classList.remove("saliendo"); fondo.classList.remove("saliendo");
  document.documentElement.classList.toggle("pe-abierto", !!abrir);
  if (!abrir && !f.hidden) { // se va deslizando y después se esconde
    f.classList.add("saliendo"); fondo.classList.add("saliendo");
    abrirEditar.t = setTimeout(() => { f.hidden = true; fondo.hidden = true; f.classList.remove("saliendo"); fondo.classList.remove("saliendo"); }, 220);
  } else { f.hidden = !abrir; fondo.hidden = !abrir; }
  campo("perfil-b1").setAttribute("aria-expanded", abrir);
  if (!abrir) return;
  campo("perfil-desc").hidden = true; campo("perfil-buscar-b").setAttribute("aria-expanded", "false");
  const d = perfilYo || {}, web = d.web || {};
  campo("pe-t").textContent = pt("editar"); campo("pe-bio-t").textContent = pt("pe_bio"); campo("pe-color-t").textContent = pt("pe_color");
  campo("pe-nota").textContent = pt("pe_nota"); campo("pe-cancelar").textContent = pt("cancelar"); campo("pe-guardar").textContent = pt("guardar");
  campo("pe-bio").placeholder = pt("pe_ph");
  campo("pe-bio").value = d.bio || "";
  campo("pe-cuenta").textContent = campo("pe-bio").value.length + "/190";
  colorElegido = bordeValido(web.color) ? web.color : "#000000";
  acentoElegido = web.acento || "";
  fondoElegido = fondoValido(web.fondo) ? web.fondo.toLowerCase() : "";
  pintarColores();
  campo("pe-banner-t").textContent = pt("banner"); campo("pe-banner-subir").textContent = pt("subir"); campo("pe-banner-sacar").textContent = pt("sacar_b");
  bannerNuevo = undefined; pintarVistaBanner();
  campo("pe-foto-t").textContent = ntx("Foto de perfil", "Profile photo"); campo("pe-foto-p").textContent = ntx("Usa la de Discord o sube otra (también GIF).", "Use your Discord one or upload another (GIFs too).");
  campo("pe-foto-subir").textContent = ntx("Cambiar foto", "Change photo"); campo("pe-foto-dc").textContent = ntx("Usar la de Discord", "Use Discord photo");
  fotoNueva = undefined; pintarVistaFoto();
  for (const b of campo("pe-tabs").querySelectorAll("button")) b.querySelector("span").textContent = { perfil: ntx("Perfil", "Profile"), colores: ntx("Colores", "Colors"), favs: ntx("Favoritas", "Favorites"), banner: "Banner" }[b.dataset.pe];
  campo("pe-desc-t").textContent = ntx("¿Descartar los cambios?", "Discard changes?");
  campo("pe-desc-p").textContent = ntx("Tienes cambios sin guardar. Si sales ahora, se pierden.", "You have unsaved changes. If you leave now, they'll be lost.");
  campo("pe-seguir").textContent = ntx("Seguir editando", "Keep editing"); campo("pe-descartar-b").textContent = ntx("Descartar", "Discard");
  campo("pe-descartar").hidden = true;
  campo("pe-x").ariaLabel = ntx("Cerrar", "Close");
  tabEditar("perfil");
  favsEditar = favsPerfil().slice(0, FAVS_EXTRA); 
  campo("pe-fav-tit").textContent = ntx("Tus favoritas", "Your favorites"); campo("pe-fav-elegir").textContent = ntx("Elegir cartas", "Pick cards");
  campo("pe-fav-ayuda").textContent = ntx("Se muestran en la primera pestaña de tu perfil (hasta 8). Tu favorita del bot va en la ⭐.", "They show on your profile's first tab (up to 8). Your bot favorite goes in the ⭐ tab.");
  editarAntes = { bio: campo("pe-bio").value, color: colorElegido, acento: acentoElegido || "", fondo: fondoElegido || "", favs: favsEditar.join("|") };
  if (matchMedia("(hover:hover)").matches) setTimeout(() => campo("pe-bio").focus({ preventScroll: true }), 280);
}
// Favoritas: se eligen desde "Editar perfil" (antes era desde el botón de cada carta)
var favsEditar = [];
const FAVS_EXTRA = 8; // las que eliges en la página (1.ª pestaña del perfil); la favorita del bot va en la ⭐
// en el editor: tu favorita del bot (fija) y las que elegiste; los huecos y el botón abren la ventana para elegir
function miniFav(c, extra) {
  const b = document.createElement(extra.tag || "button");
  if (b.tagName === "BUTTON") b.type = "button";
  b.className = "pe-fv " + (extra.clase || ""); b.style.setProperty("--a", c[5]); b.style.setProperty("--b", c[6]);
  const u = mini(c[7]); if (u) b.style.backgroundImage = `url("${u}")`;
  b.innerHTML = `<i>${extra.marca}</i><small>${apEsc(c[0])} · #${apEsc(c[4])}</small>`;
  b.title = extra.title || (c[0] + " · " + c[1]);
  return b;
}
function pintarFavsEditar() {
  const kBot = favPrincipal(), items = [];
  favsEditar = favsEditar.filter(f => inventario.some(c => claveFavInv(c) === f));
  campo("pe-fav-n").textContent = favsEditar.length + "/" + FAVS_EXTRA;
  favsEditar.forEach((f, n) => {
    const b = miniFav(inventario.find(c => claveFavInv(c) === f), { marca: n + 1 });
    b.setAttribute("aria-pressed", "true");
    b.addEventListener("click", abrirElegirFavs);
    items.push(b);
  });
  for (let n = favsEditar.length; n < FAVS_EXTRA; n++) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pe-fv-vacio"; b.textContent = "+"; b.ariaLabel = ntx("Elegir cartas", "Pick cards");
    b.addEventListener("click", abrirElegirFavs);
    items.push(b);
  }
  campo("pe-favs").replaceChildren(...items);
}
campo("pe-fav-elegir").addEventListener("click", () => abrirElegirFavs());
// ventana para elegir tus favoritas: filtros, páginas y el orden en que las eliges
var fvSel = [], fvPag = 1;
function abrirElegirFavs() {
  const en = idioma === "en";
  fvSel = favsEditar.slice(); fvPag = 1;
  limpiarFiltrosFv();
  campo("fv-t").textContent = ntx("Elige tus favoritas", "Pick your favorites");
  campo("fv-l-grupo").textContent = ntx("Grupo", "Group"); campo("fv-l-rareza").textContent = ntx("Rareza", "Rarity"); campo("fv-l-orden").textContent = ntx("Ordenar", "Sort"); campo("fv-l-copia").textContent = ntx("Número de copia", "Copy number"); campo("fv-copia").placeholder = ntx("Cualquiera", "Any"); campo("fv-limpiar").textContent = ntx("Limpiar filtros", "Clear filters");
  const o = campo("fv-orden").options; o[0].text = ntx("Más recientes", "Newest"); o[1].text = ntx("Más antiguas", "Oldest"); o[2].text = ntx("Rareza", "Rarity"); o[3].text = ntx("Número de copia", "Copy number"); o[4].text = "Idol"; campo("fv-l-evento").textContent = ntx("Evento", "Event");
  campo("fv-rareza").options[0].text = ntx("Todas", "All");
  campo("fv-quitar").textContent = ntx("Quitar selección", "Clear selection");
  campo("fv-cancelar").textContent = ntx("Cancelar", "Cancel"); campo("fv-usar").textContent = ntx("Usar estas cartas", "Use these cards");
  campo("fv-x").ariaLabel = ntx("Cerrar", "Close");
  pintarElegirFavs();
  campo("fv-dlg").showModal();
}
function pintarElegirFavs(irA) {
  if (typeof irA === "number") fvPag = irA;
  const kBot = favPrincipal();
  const [fi, fg, fe, fv] = ["fv-idol", "fv-grupo", "fv-era", "fv-evento"].map(id => campo(id).value.trim().toLowerCase());
  const rz = campo("fv-rareza").value, cp = campo("fv-copia").value.trim(), orden = campo("fv-orden").value;
  const fecha = c => Number(c[10] && c[10].obtenida) || 0;
  const lista = inventario.map((c, k) => k).filter(k => { const c = inventario[k];
    return (!fi || String(c[0]).toLowerCase().includes(fi)) && (!fg || String(c[1]).toLowerCase().includes(fg)) && (!fe || String(c[2] || "").toLowerCase().includes(fe)) && (!fv || String(c[8] || "").toLowerCase().includes(fv)) && (!rz || String(c[3]) === rz) && (!cp || String(c[4]) === cp); });
  lista.sort((a, b) => { const x = inventario[a], y = inventario[b];
    return orden === "old" ? fecha(x) - fecha(y) : orden === "rareza" ? (y[3] - x[3]) || (fecha(y) - fecha(x)) : orden === "idol" ? String(x[0]).localeCompare(String(y[0])) || (fecha(y) - fecha(x)) : orden === "copia" ? (Number(x[4]) || 0) - (Number(y[4]) || 0) || (fecha(y) - fecha(x)) : fecha(y) - fecha(x); });
  const POR = matchMedia("(max-width:700px)").matches ? 18 : 24;
  const paginas = Math.max(1, Math.ceil(lista.length / POR)); fvPag = Math.min(paginas, Math.max(1, fvPag));
  const items = lista.slice((fvPag - 1) * POR, fvPag * POR).map(k => {
    const c = inventario[k], clave = claveFavInv(c), n = fvSel.indexOf(clave);
    const b = document.createElement("button");
    b.type = "button"; b.className = "fv-it"; b.setAttribute("aria-pressed", n >= 0);
    b.style.setProperty("--a", c[5]); b.style.setProperty("--b", c[6]);
    const u = mini(c[7]);
    b.innerHTML = `<i${u ? ` style="background-image:url('${String(u).replace(/'/g, "%27")}')"` : ""}></i><span class="fv-n">#${apEsc(c[4])}</span><span class="fv-o">${n >= 0 ? n + 1 : ""}</span><b>${apEsc(c[0])}</b><small>${apEsc(c[1])}</small>`;
    b.title = c[0] + " · " + c[1];
    b.addEventListener("click", () => {
      const i = fvSel.indexOf(clave);
      if (i >= 0) fvSel.splice(i, 1);
      else if (fvSel.length < FAVS_EXTRA) fvSel.push(clave);
      else { campo("fv-ayuda").textContent = ntx(`Ya elegiste ${FAVS_EXTRA}: saca una para sumar otra.`, `You already picked ${FAVS_EXTRA}: remove one to add another.`); return; }
      pintarElegirFavs();
    });
    return b;
  });
  if (!items.length) { const p = document.createElement("p"); p.className = "fv-vacio"; p.textContent = inventario.length ? ntx("No encontré cartas con esos filtros.", "No cards match those filters.") : ntx("Todavía no tienes cartas.", "You don't have any cards yet."); items.push(p); }
  campo("fv-grid").replaceChildren(...items);
  campo("fv-grid").scrollTop = 0;
  campo("fv-cuenta").textContent = ntx(`${fmtNum(lista.length)} cartas tuyas · ${fvSel.length}/${FAVS_EXTRA} elegidas`, `${fmtNum(lista.length)} of your cards · ${fvSel.length}/${FAVS_EXTRA} picked`);
  campo("fv-ayuda").textContent = ntx(`Elige hasta ${FAVS_EXTRA} cartas. Se muestran en el orden en que las eliges.`, `Pick up to ${FAVS_EXTRA} cards. They show in the order you pick them.`);
  campo("fv-quitar").disabled = !fvSel.length;
  armarPaginas(campo("fv-pag"), fvPag, paginas, pintarElegirFavs);
}
for (const id of ["fv-idol", "fv-grupo", "fv-era", "fv-evento", "fv-copia"]) campo(id).addEventListener("input", () => pintarElegirFavs(1));
function limpiarFiltrosFv() { for (const id of ["fv-idol", "fv-grupo", "fv-era", "fv-evento", "fv-copia"]) campo(id).value = ""; campo("fv-rareza").value = ""; campo("fv-orden").value = "new"; }
campo("fv-limpiar").addEventListener("click", () => { limpiarFiltrosFv(); pintarElegirFavs(1); });
for (const id of ["fv-rareza", "fv-orden"]) campo(id).addEventListener("change", () => pintarElegirFavs(1));
campo("fv-quitar").addEventListener("click", () => { fvSel = []; pintarElegirFavs(); });
const cerrarFv = () => campo("fv-dlg").close();
campo("fv-x").addEventListener("click", cerrarFv);
campo("fv-cancelar").addEventListener("click", cerrarFv);
campo("fv-dlg").addEventListener("click", e => { if (e.target === campo("fv-dlg")) cerrarFv(); });
campo("fv-usar").addEventListener("click", () => { favsEditar = fvSel.slice(); cerrarFv(); pintarFavsEditar(); });
function tabEditar(t) {
  if (t === "favs") pintarFavsEditar();
  for (const b of campo("pe-tabs").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.pe === t);
  for (const el of campo("perfil-edit").querySelectorAll("[data-pe-sec]")) el.hidden = el.dataset.peSec !== t;
}
campo("pe-tabs").addEventListener("click", e => { const b = e.target.closest("button[data-pe]"); if (b) tabEditar(b.dataset.pe); });
// ¿cambió algo desde que abriste el editor?
var editarAntes = null;
function hayCambiosEditar() {
  if (!editarAntes) return false;
  return campo("pe-bio").value !== editarAntes.bio || colorElegido !== editarAntes.color || (acentoElegido || "") !== editarAntes.acento || (fondoElegido || "") !== editarAntes.fondo || bannerNuevo !== undefined || fotoNueva !== undefined || favsEditar.join("|") !== editarAntes.favs;
}
// el panel vive fuera del perfil, así queda encima de todo (la barra de arriba incluida)
document.body.append(campo("pe-capa"));
// la X y tocar afuera hacen lo mismo que Cancelar
campo("pe-x").addEventListener("click", () => campo("pe-cancelar").click());
campo("pe-fondo").addEventListener("click", () => campo("pe-cancelar").click());
addEventListener("keydown", e => { if (e.key === "Escape" && !campo("perfil-edit").hidden && !campo("perfil-edit").classList.contains("saliendo")) campo("pe-cancelar").click(); });
campo("pe-seguir").addEventListener("click", () => { campo("pe-descartar").hidden = true; });
// DESCARTAR: todo vuelve a como estaba antes de abrir el editor (colores, fondo, banner, foto y favoritas)
function descartarEditar() {
  if (editarAntes) { colorElegido = editarAntes.color; acentoElegido = editarAntes.acento; fondoElegido = editarAntes.fondo; campo("pe-bio").value = editarAntes.bio; }
  bannerNuevo = undefined; fotoNueva = undefined; fotoArchivo = null;
  favsEditar = favsPerfil().slice(0, FAVS_EXTRA);
  editarAntes = null;
  abrirEditar(false);
  const repintar = () => { try { aplicarFondoPerfil(fondoActual()); pintarRecientes(); if (typeof pintarSesion === "function") pintarSesion(); } catch {} };
  repintar(); setTimeout(repintar, 260);
}
campo("pe-descartar-b").addEventListener("click", () => { campo("pe-descartar").hidden = true; descartarEditar(); });
// SELECTOR DE COLOR (borde de la foto y fondo del perfil): cuadro de saturación, tono, gotero, código y colores listos
var cpModo = "borde", cpH = 200, cpS = 0, cpV = 0;
const CP_PRED = []; // sin colores predefinidos: solo los recomendados de tu foto y banner
// RECOMENDADOS: los colores que más se ven en tu foto y tu banner (se sacan achicando la imagen y contando colores)
const cpRecMemo = new Map(); // url → [hex]
var cpRec = [];
function coloresDeImagen(url) {
  if (cpRecMemo.has(url)) return Promise.resolve(cpRecMemo.get(url));
  return new Promise(ok => {
    const im = new Image();
    if (!/^(data|blob):/.test(url)) im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 48;
        const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, 48, 48);
        const d = x.getImageData(0, 0, 48, 48).data, cubos = new Map();
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 200) continue;
          const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
          const e = cubos.get(k) || { n: 0, r: 0, g: 0, b: 0 }; e.n++; e.r += d[i]; e.g += d[i + 1]; e.b += d[i + 2]; cubos.set(k, e);
        }
        const lista = [...cubos.values()].sort((a, b) => b.n - a.n).map(e => [e.r / e.n, e.g / e.n, e.b / e.n]);
        const elegidos = [];
        for (const c2 of lista) { if (elegidos.every(o => Math.hypot(o[0] - c2[0], o[1] - c2[1], o[2] - c2[2]) > 50)) elegidos.push(c2); if (elegidos.length >= 6) break; }
        const hex = elegidos.map(c2 => "#" + c2.map(v => Math.round(v).toString(16).padStart(2, "0")).join(""));
        cpRecMemo.set(url, hex); ok(hex);
      } catch { cpRecMemo.set(url, []); ok([]); } // la imagen no deja leer sus colores: no se recomienda nada de ahí
    };
    im.onerror = () => { cpRecMemo.set(url, []); ok([]); };
    im.src = /^(data|blob):/.test(url) ? url : url + (url.includes("?") ? "&" : "?") + "pal=1";
  });
}
function urlFotoParaColores() {
  if (fotoNueva) return fotoNueva;
  const propia = miFotoPropia(); if (propia) return propia;
  const s = sesionDiscord();
  if (s && s.avatar && /^(a_)?[0-9a-f]+$/.test(s.avatar)) return `https://cdn.discordapp.com/avatars/${s.id}/${s.avatar}.webp?size=128`;
  return "";
}
// borde: colores de tu foto · fondo: colores de tu banner (si no tienes banner, de tu foto)
var cpRecFoto = [], cpRecBanner = [];
async function cpRecomendar() {
  const uf = urlFotoParaColores(), ub = bannerNuevo !== undefined ? bannerNuevo : bannerDe(null);
  const [f, b] = await Promise.all([uf ? coloresDeImagen(uf) : [], ub ? coloresDeImagen(ub) : []]);
  cpRecFoto = f.slice(0, 6); cpRecBanner = b.slice(0, 6);
  if (!campo("perfil-edit").hidden) cpPintar();
}
function hsvAHex(h, s, v) {
  const f = n => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))); };
  return "#" + [f(5), f(3), f(1)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function hexAHsv(hex) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round((h * 60 + 360) % 360), mx ? d / mx : 0, mx];
}
const cpActual = () => cpModo === "borde" ? (/^#[0-9a-f]{6}$/i.test(colorElegido || "") ? colorElegido : "#000000") : (fondoValido(fondoElegido) ? fondoElegido : "");
function cpUsar(hex, desdeCuadro) {
  hex = hex ? hex.toLowerCase() : "";
  if (cpModo === "borde") { colorElegido = hex || "sin"; pintarBorde(document.querySelector("#perfil .avatar"), colorElegido); }
  else { fondoElegido = hex; aplicarFondoPerfil(hex); }
  if (hex && !desdeCuadro) [cpH, cpS, cpV] = hexAHsv(hex);
  cpPintar();
}
function cpPintar() {
  const c = cpActual();
  if (c && !cpPintar.arrastrando) { const [h, s2, v] = hexAHsv(c); if (s2 > 0.02) cpH = h; cpS = s2; cpV = v; }
  campo("cp-sv").style.setProperty("--h", cpH);
  campo("cp-pt").style.left = (cpS * 100) + "%"; campo("cp-pt").style.top = ((1 - cpV) * 100) + "%";
  campo("cp-pt").hidden = !c;
  campo("cp-hue").value = cpH;
  campo("cp-muestra").style.background = c || "";
  campo("cp-muestra").classList.toggle("vacia", !c);
  if (document.activeElement !== campo("cp-hex")) campo("cp-hex").value = c || "";
  campo("cp-hex").placeholder = cpModo === "borde" ? ntx("Sin borde", "No border") : ntx("Sin color", "No color");
  for (const b of campo("cp").querySelectorAll(".cp-tabs button")) b.setAttribute("aria-pressed", b.dataset.cp === cpModo);
  const deBanner = cpModo === "fondo" && cpRecBanner.length;
  cpRec = deBanner ? cpRecBanner : cpRecFoto;
  campo("cp-rec").hidden = campo("cp-rec-t").hidden = !cpRec.length;
  campo("cp-rec-t").textContent = deBanner ? ntx("Recomendados de tu banner", "Picked from your banner") : ntx("Recomendados de tu foto", "Picked from your photo");
  campo("cp-rec").replaceChildren(...cpRec.map(p => { const b = document.createElement("button"); b.type = "button"; b.style.background = p; b.title = p; b.setAttribute("aria-label", p); b.setAttribute("aria-pressed", p === c); b.addEventListener("click", () => cpUsar(p)); return b; }));
  campo("cp-pred").replaceChildren(...CP_PRED.map(p => { const b = document.createElement("button"); b.type = "button"; b.style.background = p; b.title = p; b.setAttribute("aria-label", p); b.setAttribute("aria-pressed", p === c); b.addEventListener("click", () => cpUsar(p)); return b; }));
  campo("cp-sin").textContent = cpModo === "borde" ? ntx("Sin borde", "No border") : ntx("Sin color de fondo", "No background color");
  campo("cp-sin").setAttribute("aria-pressed", !c);
  campo("cp-sin").hidden = true;
  campo("cp-t").textContent = ntx("Colores", "Colors");
  campo("cp-tab-borde").textContent = ntx("Borde de tu foto", "Photo border"); campo("cp-tab-fondo").textContent = ntx("Fondo del perfil", "Profile background");
  campo("cp-hex-t").textContent = ntx("Color elegido", "Chosen color"); campo("cp-pred-t").textContent = ntx("Colores predefinidos", "Preset colors");
  campo("cp-ayuda").textContent = cpModo === "borde" ? ntx("El aro alrededor de tu foto. Lo ven todos.", "The ring around your photo. Everyone sees it.") : ntx("El color del panel grande de atrás de tu perfil. Lo ven todos.", "The color of the big panel behind your profile. Everyone sees it.");
  campo("cp-gotero").hidden = true;
  campo("cp-gotero").title = campo("cp-gotero").ariaLabel = ntx("Tomar un color de la pantalla", "Pick a color from the screen");
}
for (const b of campo("cp").querySelectorAll(".cp-tabs button")) b.addEventListener("click", () => { cpModo = b.dataset.cp; cpPintar(); });
{
  const sv = campo("cp-sv");
  const mover = e => {
    const r = sv.getBoundingClientRect();
    cpS = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); cpV = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    cpUsar(hsvAHex(cpH, cpS, cpV), true);
  };
  let dedo = null;
  sv.addEventListener("pointerdown", e => { if (e.button) return; dedo = e.pointerId; cpPintar.arrastrando = true; sv.setPointerCapture(e.pointerId); mover(e); });
  sv.addEventListener("pointermove", e => { if (dedo !== e.pointerId || !cpPintar.arrastrando || (e.pointerType === "mouse" && !(e.buttons & 1))) return; mover(e); });
  const soltar = () => { dedo = null; cpPintar.arrastrando = false; };
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) sv.addEventListener(t, soltar);
  addEventListener("pointerup", soltar); addEventListener("blur", soltar);
}
campo("cp-hue").addEventListener("input", e => {
  cpH = +e.target.value; cpPintar.arrastrando = true;
  if (!cpActual()) { cpS = 1; cpV = 1; }
  cpUsar(hsvAHex(cpH, cpS, cpV), true); cpPintar.arrastrando = false;
});
campo("cp-hex").addEventListener("input", e => {
  let v = e.target.value.trim(); if (v && v[0] !== "#") v = "#" + v;
  if (/^#[0-9a-f]{6}$/i.test(v)) cpUsar(v);
});
campo("cp-hex").addEventListener("blur", () => cpPintar());
campo("cp-sin").addEventListener("click", () => cpUsar(""));
campo("cp-gotero").addEventListener("click", async () => { try { const r = await new EyeDropper().open(); if (r && r.sRGBHex) cpUsar(r.sRGBHex); } catch {} });
function pintarColores() {
  const av = () => document.querySelector("#perfil .avatar");
  const boton = (c, clase, titulo, alTocar, activo) => {
    const b = document.createElement("button");
    b.type = "button"; if (clase) b.className = clase;
    if (c && c.startsWith("#")) b.style.setProperty("--c", c); else if (HOLOS[c]) b.style.setProperty("--holo", HOLOS[c]);
    b.setAttribute("aria-label", titulo); b.title = titulo; b.setAttribute("aria-pressed", activo);
    b.addEventListener("click", alTocar);
    return b;
  };
  const elegirBorde = c => () => { colorElegido = c; pintarColores(); pintarBorde(av(), c); };
  campo("pe-colores").replaceChildren(
    ...COLORES_PERFIL.map(c => boton(c, "", c, elegirBorde(c), c === colorElegido)));
  const elegirAcento = c => () => { acentoElegido = c; pintarColores(); aplicarAcento(c); };
  const propio = acentoElegido && !ACENTOS.includes(acentoElegido) ? acentoElegido : "";
  const lbl = document.createElement("label"); lbl.className = "elegir"; lbl.title = ntx("Otro color", "Other color");
  lbl.innerHTML = `+<input type="color" value="${propio || "#d8f23c"}" aria-label="${ntx("Otro color", "Other color")}">`;
  if (propio) { lbl.style.borderStyle = "solid"; lbl.style.borderColor = propio; lbl.style.background = propio; lbl.style.color = "transparent"; }
  lbl.querySelector("input").addEventListener("input", e => { acentoElegido = e.target.value.toLowerCase(); aplicarAcento(acentoElegido); });
  lbl.querySelector("input").addEventListener("change", () => pintarColores());
  campo("pe-acentos").replaceChildren(
    ...ACENTOS.map(c => boton(c, "", c, elegirAcento(c), c === (acentoElegido || ACENTOS[0]))), lbl);
  campo("pe-color-t").textContent = ntx("Borde de tu foto", "Photo border");
  pintarFondos();
  cpPintar();
  cpRecomendar();
  campo("pe-acento-t").textContent = ntx("Color de tu perfil", "Profile color");
  campo("pe-acento-p").textContent = ntx("Cambia los botones y detalles de tu perfil. Lo ven todos.", "Changes your profile's buttons and details. Everyone sees it.");
}
function pintarFondos() {
  const caja = campo("pe-pfondos");
  const claro = document.documentElement.classList.contains("claro");
  const elegir = c => { fondoElegido = c; pintarFondos(); aplicarFondoPerfil(c); };
  const bs = FONDOS_PERFIL.map(c => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pf-sw" + (c ? "" : " ninguno");
    if (c) b.style.background = c;
    const t = c || ntx("Sin color", "No color");
    b.title = t; b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", c === (fondoElegido || ""));
    b.addEventListener("click", () => elegir(c));
    return b;
  });
  const propio = fondoElegido && !FONDOS_PERFIL.includes(fondoElegido) ? fondoElegido : "";
  const lbl = document.createElement("label"); lbl.className = "elegir"; lbl.title = ntx("Otro color", "Other color");
  lbl.innerHTML = `+<input type="color" value="${propio || "#7c4dff"}" aria-label="${ntx("Otro color", "Other color")}">`;
  if (propio) { lbl.style.borderStyle = "solid"; lbl.style.borderColor = propio; lbl.style.background = propio; lbl.style.color = "transparent"; }
  lbl.querySelector("input").addEventListener("input", e => { fondoElegido = e.target.value.toLowerCase(); aplicarFondoPerfil(fondoElegido); });
  lbl.querySelector("input").addEventListener("change", () => pintarFondos());
  caja.replaceChildren(...bs, lbl);
  campo("pe-pf-t").textContent = ntx("Fondo de tu perfil", "Profile background");
  campo("pe-pf-p").textContent = ntx("El color del fondo grande de atrás de tu perfil. Lo ven todos.", "The color of the big background behind your profile. Everyone sees it.");
}
campo("pe-bio").addEventListener("input", () => { campo("pe-cuenta").textContent = campo("pe-bio").value.length + "/190"; });
campo("pe-cancelar").addEventListener("click", () => {
  if (hayCambiosEditar()) { campo("pe-descartar").hidden = false; return; }
  descartarEditar();
});
campo("perfil-edit").addEventListener("submit", e => {
  e.preventDefault();
  const cambios = { bio: campo("pe-bio").value.trim().slice(0, 190), color: colorElegido, acento: acentoElegido || "", fondo: fondoElegido || "" };
  guardarFavs(favsEditar.slice(0, 30));
  editarAntes = null;
  if (bannerNuevo !== undefined) cambios.banner = bannerNuevo;
  bannerNuevo = undefined;
  if (fotoNueva !== undefined) { cambios.foto = fotoNueva; if (fotoArchivo && String(fotoNueva).startsWith("blob:")) cambios.fotoArchivo = fotoArchivo; }
  fotoNueva = undefined; fotoArchivo = null;
  abrirEditar(false);
  guardarPerfilWeb(cambios);
});
// guarda en la página y, con sesión real, en el bot (POST /api/perfil)
function guardarPerfilWeb(cambios, callado) {
  const s = sesionDiscord();
  if (!perfilYo) perfilYo = {};
  const web = { ...(perfilYo.web || {}) };
  if ("color" in cambios) web.color = cambios.color;
  if ("acento" in cambios) web.acento = cambios.acento;
  if ("fondo" in cambios) web.fondo = cambios.fondo;
  web.favs = favsPerfil().slice(0, 30);
  if (!cambios.reenvio) web.favsT = favsT(Date.now()); else web.favsT = favsT();
  perfilYo.web = web;
  // lo que quedó guardado de /api/yo también se actualiza, así no vuelven las favoritas viejas al recargar
  try { if (ultimoYo && ultimoYo.datos) { ultimoYo.datos.web = { ...(ultimoYo.datos.web || {}), favs: web.favs, favsT: web.favsT }; ultimoYo.texto = JSON.stringify(ultimoYo.datos); if (s) guardarGrande("yo_" + s.id, ultimoYo.texto); } } catch {}
  if ("bio" in cambios) perfilYo.bio = cambios.bio;
  try { localStorage.setItem("perfil_web_" + (enPrueba() ? "prueba" : s ? s.id : "anon"), JSON.stringify({ bio: perfilYo.bio || "", color: web.color || "", acento: web.acento || "", fondo: web.fondo || "" })); } catch {}
  if ("foto" in cambios && enPrueba()) {
    try { cambios.foto ? localStorage.setItem("perfil_foto_prueba", cambios.foto) : localStorage.removeItem("perfil_foto_prueba"); } catch {}
    if (cambios.fotoArchivo) leerDataURL(cambios.fotoArchivo).then(d => { try { localStorage.setItem("perfil_foto_prueba", d); } catch {} }).catch(() => {});
  }
  if ("foto" in cambios && !enPrueba()) { fotoRecienSubida = cambios.foto || ""; if (!cambios.foto) { web.fotoV = null; perfilYo.web = web; } }
  if ("foto" in cambios && typeof pintarSesion === "function") pintarSesion();
  if ("banner" in cambios && enPrueba()) { try { cambios.banner ? localStorage.setItem("perfil_banner_prueba", cambios.banner) : localStorage.removeItem("perfil_banner_prueba"); } catch {} }
  pintarRecientes();
  const msg = campo("perfil-msg");
  if (s && s.tok && !enPrueba()) {
    const cuerpo = { bio: perfilYo.bio || "", color: web.color || "", acento: web.acento || "", fondo: web.fondo || "", modo: modoTema(), favs: web.favs, favsT: web.favsT };
    if ("foto" in cambios) cuerpo.foto = cambios.foto;
    if ("banner" in cambios) { cuerpo.banner = cambios.banner; if (cambios.banner) { campo("perfil-banner").hidden = false; campo("perfil-banner").style.backgroundImage = `url("${cambios.banner}")`; campo("perfil").classList.add("con-banner"); } }
    // un GIF se convierte recién acá (no traba la página mientras editás) y avisa que está subiendo
    const enviar = async () => {
      if (cambios.fotoArchivo) { msg.textContent = ntx("Subiendo tu GIF… puede tardar unos segundos.", "Uploading your GIF… it can take a few seconds."); cuerpo.foto = await leerDataURL(cambios.fotoArchivo); }
      return apPost("/api/perfil", cuerpo);
    };
    enviar()
      .then(j => { if (j && j.web && "bannerV" in j.web) { perfilYo.web.bannerV = j.web.bannerV; pintarRecientes(); }
        if (j && j.web && "fotoV" in j.web) { perfilYo.web.fotoV = j.web.fotoV; if (!String(fotoRecienSubida).startsWith("blob:")) fotoRecienSubida = ""; if (cambios.fotoArchivo) msg.textContent = ""; pintarSesion(); pintarRecientes(); }
        else if ("foto" in cuerpo && !callado) { msg.textContent = ntx("La foto no se guardó: el bot todavía no tiene la versión nueva (falta actualizar webapi.js).", "Photo not saved: the bot needs the new webapi.js."); return; } if (!callado) msg.textContent = ""; })
      .catch(e => { console.warn("API /api/perfil:", e); msg.textContent = pt("no_guardo"); });
  } else if (!callado) msg.textContent = "";
}
// el link "Editar perfil" del menú de tu cuenta abre directo el editor
for (const a of document.querySelectorAll('a[data-i18n="u_editar"]')) a.addEventListener("click", () => setTimeout(() => { if (!otroPerfil) abrirEditar(true); }, 120));
// la personita con el +: "Descubrir personas" (tarjetas de otros jugadores) y un buscador
var jugadores = null;
const ocultosJug = () => { try { return new Set(JSON.parse(localStorage.getItem("jug_ocultos") || "[]")); } catch { return new Set(); } };
function pintarJugadores() {
  const carr = campo("perfil-carr");
  if (!jugadores) { carr.innerHTML = `<p class="vacio">${pt("cargando")}</p>`; return; }
  const s = sesionDiscord(), fuera = ocultosJug();
  const lista = jugadores.filter(x => !fuera.has(x.id) && !(s && (x.id === s.id || x.usuario === s.usuario)));
  if (!lista.length) { carr.innerHTML = `<p class="vacio">${pt("sin_gente")}</p>`; return; }
  carr.replaceChildren(...lista.map(x => {
    const c = document.createElement("div");
    c.className = "ig-p";
    // abajo del nombre, como en IG: "Seguido por X + N más", "Te sigue" o la cantidad de cartas
    const sub = subJug(x);
    c.innerHTML = `<button type="button" class="x" aria-label="✕">✕</button><button type="button" class="quien"><i${x.avatar ? ` style="background-image:url('${String(fotoHD(x.avatar)).replace(/'/g, "%27")}')"` : ""}></i>` +
      `<b>${apEsc(x.usuario)}</b><small>${sub}</small></button><button type="button" class="ver${x.loSigo ? " si" : ""}">${x.loSigo ? pt("siguiendo") : x.teSigue ? pt("seguir_tb") : pt("seguir")}</button>`;
    c.querySelector(".quien").addEventListener("click", () => verOtroPerfil(enPrueba() ? x.usuario : x.id));
    c.querySelector(".ver").addEventListener("click", () => seguirJug(x));
    precargarPerfil(c, x.id);
    c.querySelector(".x").addEventListener("click", () => ocultarJug(x));
    return c;
  }));
  flechasCarr();
}
// abajo del nombre, como en IG: "Seguido por X + N más", "Te sigue" o la cantidad de cartas
function subJug(x) {
  return x.comunNombre ? ntx("Seguido por ", "Followed by ") + apEsc(x.comunNombre) + (x.comun > 1 ? ntx(` + ${x.comun - 1} más`, ` + ${x.comun - 1} more`) : "")
    : x.teSigue ? ntx("Te sigue", "Follows you") : x.cartas != null ? pt("cartas_n").replace("{n}", fmtNum(x.cartas))
    : x.nombre && x.nombre !== x.usuario ? apEsc(x.nombre) : ntx("Sugerencia para ti", "Suggested for you");
}
// seguir / dejar de seguir desde las tarjetas o desde "Ver todo" (se actualiza en los dos lados)
async function seguirJug(x) {
  const quiere = !x.loSigo, iguales = () => [x, ...[...(jugadores || []), ...buscarUlt, ...[...genteDatos.values()].flatMap(m => (m.d && m.d.perfiles) || [])].filter(j => j !== x && j.id === x.id)];
  for (const j of iguales()) { j.loSigo = quiere; if (j.seguidores != null) j.seguidores = Math.max(0, j.seguidores + (quiere ? 1 : -1)); }
  for (const k of [...genteDatos.keys()]) if (k.startsWith("siguiendo:")) genteDatos.delete(k);
  pintarJugadores(); pintarGente();
  if (perfilYo && !otroPerfil) { perfilYo.seguidos = Math.max(0, (perfilYo.seguidos || 0) + (quiere ? 1 : -1)); pintarRecientes(); }
  for (const [, m] of perfilMemo) if (m.d && m.d.id === x.id) m.d.loSigo = quiere;
  if (enPrueba()) return;
  try { await apPost("/api/seguir", { id: x.id, seguir: quiere }); }
  catch (e) { for (const j of iguales()) { j.loSigo = !quiere; if (j.seguidores != null) j.seguidores = Math.max(0, j.seguidores + (quiere ? -1 : 1)); } pintarJugadores(); pintarGente(); campo("perfil-msg").textContent = campo("gente-sub").dataset.err = pt("no_seguir"); pintarGente(); }
}
function ocultarJug(x) {
  const f = ocultosJug(); f.add(x.id);
  try { localStorage.setItem("jug_ocultos", JSON.stringify([...f].slice(-200))); } catch {}
  pintarJugadores(); pintarGente();
}
// flechas del carrusel (en compu): aparecen solo si hay más tarjetas para ese lado
function flechasCarr() {
  const c = campo("perfil-carr"), izq = campo("carr-izq"), der = campo("carr-der");
  izq.hidden = c.scrollLeft < 8;
  der.hidden = c.scrollLeft + c.clientWidth >= c.scrollWidth - 8;
}
campo("perfil-carr").addEventListener("scroll", () => flechasCarr(), { passive: true });
addEventListener("resize", () => { if (!campo("perfil-desc").hidden) flechasCarr(); });
for (const [id, lado] of [["carr-izq", -1], ["carr-der", 1]]) campo(id).addEventListener("click", () => {
  const c = campo("perfil-carr");
  c.scrollBy({ left: lado * Math.max(160, c.clientWidth - 120), behavior: "smooth" });
});
// DESCUBRIR (Colección → Explorar, y el "Ver todo" de las sugerencias): pestañas Para ti / Populares / Nuevos / Siguiendo,
// tarjetas con banner, foto, nota, bio y números, y un buscador arriba
var genteAtras = false, genteTab = "parati", gentePag = 1;
const genteDatos = new Map(); // "pestaña:página" → { t, d }
const GENTE_POR = 12;
const GENTE_TABS = { parati: ["Para ti", "For you"], populares: ["Populares", "Popular"], nuevos: ["Nuevos", "New"], siguiendo: ["Siguiendo", "Following"] };
function genteDemo(tab, pag) {
  const bios = ["coleccionista de CORTIS ✿ cambio duplicados", "lf: martin 3★ · dm abierto", "", "todo por james 🖤", "solo eras viejas, pregunten", "nuevo en el bot :)", "checklist de juhoon casi lista", ""];
  let l = DUENOS.map((u, k) => ({ id: "p" + k, usuario: u, nombre: u, avatar: null, bio: bios[k], bannerV: null, nota: k % 3 === 0 ? ntx("buscando a martin", "looking for martin") : "", color: ["#d8f23c", "#8fd3ff", "#ff9bd2", "#b99bff"][k % 4], seguidores: [320, 210, 180, 150, 96, 60, 41, 12][k], seguidos: 20 + k, cartas: 40 + ((k * 389) % 1900), loSigo: k === 1 }));
  if (tab === "nuevos") l = l.slice().reverse();
  if (tab === "siguiendo") l = l.filter(x => x.loSigo);
  return { total: l.length, pag: 1, paginas: 1, perfiles: l, decorados: l.length, yoDecorado: true };
}
// DESCUBRIR más rápido: cada página que ves queda guardada en este navegador (aparece al instante, también después de recargar)
// y mientras miras una se piden en silencio la siguiente y la 1.ª de las otras pestañas
const claveGente = k => "gente_" + ((sesionDiscord() || {}).id || "anon") + "_" + k;
function genteGuardada(k) { try { const g = JSON.parse(localStorage.getItem(claveGente(k)) || "null"); return g && g.d && Date.now() - g.t < 864e5 ? g.d : null; } catch { return null; } }
function guardarGente(k, d) {
  try { localStorage.setItem(claveGente(k), JSON.stringify({ t: Date.now(), d })); }
  catch { try { for (const x of Object.keys(localStorage)) if (x.startsWith("gente_")) localStorage.removeItem(x); } catch {} }
}
const genteEnCamino = new Map();
function pedirGente(tab, pag) {
  const k = tab + ":" + pag, m = genteDatos.get(k);
  if (m && m.t > 1 && Date.now() - m.t < 15e3) return Promise.resolve(m.d);
  if (genteEnCamino.has(k)) return genteEnCamino.get(k);
  const p = (enPrueba() ? Promise.resolve(genteDemo(tab, pag)) : api(`/api/descubrir?orden=${tab}&pag=${pag}`, true))
    .then(d => { genteDatos.set(k, { t: Date.now(), d }); if (!enPrueba()) guardarGente(k, d); return d; })
    .finally(() => genteEnCamino.delete(k));
  genteEnCamino.set(k, p);
  return p;
}
function precargarGente(tab, pag) {
  if (enPrueba()) return;
  const tabs = [...campo("gente-tabs").children].map(b => b.dataset.gt).filter(t => t && t !== "parati");
  const sigue = () => { if (tab !== "parati" && pag >= 1) pedirGente(tab, pag + 1).catch(() => {}); for (const t of tabs) if (t !== tab && !genteDatos.get(t + ":1")) pedirGente(t, 1).catch(() => {}); };
  setTimeout(() => window.requestIdleCallback ? requestIdleCallback(sigue, { timeout: 1500 }) : sigue(), 300);
}
async function cargarGenteTab() {
  if (genteTab === "parati") { cargarJugadores(); pintarGente(); precargarGente("parati", 0); return; }
  const k = genteTab + ":" + gentePag;
  let m = genteDatos.get(k);
  if (!m && !enPrueba()) { const g = genteGuardada(k); if (g) { m = { t: 1, d: g }; genteDatos.set(k, m); } }
  pintarGente();
  if (m && m.t > 1 && Date.now() - m.t < 60e3) { precargarGente(genteTab, gentePag); return; }
  const tab = genteTab, pag = gentePag;
  try { await pedirGente(tab, pag); }
  catch (e) { console.warn("API /api/descubrir:", e); if (!m) genteDatos.set(k, { t: 0, d: { error: true, perfiles: [] } }); }
  if (genteTab === tab && gentePag === pag) { pintarGente(); const d = (genteDatos.get(k) || {}).d; if (d && !d.error && (d.paginas || 1) > pag) precargarGente(tab, pag); else precargarGente(tab, -1); }
}
function tarjetaGente(x, conX) {
  const c = document.createElement("article");
  c.className = "gn-c";
  const col = /^#[0-9a-f]{3,8}$/i.test(x.color || "") ? x.color : "";
  if (col) c.style.setProperty("--gc", col);
  if (fondoValido(x.fondo)) c.style.setProperty("--gc", x.fondo);
  const ban = x.bannerV && !enPrueba() ? `${API}/api/banner/${x.id}?v=${x.bannerV}` : "";
  const sub = x.comunNombre || x.teSigue ? subJug(x) : x.nombre && x.nombre !== x.usuario ? apEsc(x.nombre) : x.cartas != null || x.seguidores != null ? "" : subJug(x);
  const nums = [x.seguidores != null ? `<span><b>${fmtNum(x.seguidores)}</b> ${x.seguidores === 1 ? ntx("seguidor", "follower") : pt("seguidores")}</span>` : "",
    x.cartas != null ? `<span><b>${fmtNum(x.cartas)}</b> ${x.cartas === 1 ? ntx("carta", "card") : ntx("cartas", "cards")}</span>` : ""].join("");
  c.innerHTML = `<div class="gn-ban"${ban ? ` style="background-image:url('${ban}')"` : ""}></div>` + (conX ? `<button type="button" class="x" aria-label="✕">✕</button>` : "") +
    `<i class="gn-av"${x.avatar ? ` style="background-image:url('${String(fotoHD(x.avatar)).replace(/'/g, "%27")}')"` : ""}></i>` +
    `<b class="gn-u">${apEsc(x.usuario)}</b>` + (sub ? `<small class="gn-s">${sub}</small>` : "") +
    (x.nota ? `<span class="gn-nota">${apEsc(x.nota)}</span>` : "") +
    (x.bio ? `<p class="gn-bio">${apEsc(x.bio)}</p>` : "") +
    (nums ? `<div class="gn-num">${nums}</div>` : "") +
    `<button type="button" class="ver${x.loSigo ? " si" : ""}">${x.loSigo ? pt("siguiendo") : x.teSigue ? pt("seguir_tb") : pt("seguir")}</button>`;
  c.addEventListener("click", e => { if (!e.target.closest("button")) abrirDesdeGente(enPrueba() ? x.usuario : x.id); });
  c.querySelector(".ver").addEventListener("click", () => seguirJug(x));
  const xb = c.querySelector(".x"); if (xb) xb.addEventListener("click", () => ocultarJug(x));
  precargarPerfil(c, x.id);
  // al tocarla, el perfil se abre ya mismo con lo que ya sabemos (nombre, foto, bio…) y se completa solo cuando llega el resto
  if (x.id) perfilPista.set(String(x.id), { usuario: x.usuario, nombre: x.nombre, avatar: x.avatar, bio: x.bio, seguidores: x.seguidores, seguidos: x.seguidos, loSigo: x.loSigo,
    web: { color: x.color || "", acento: x.acento || "", fondo: x.fondo || "", nota: x.nota || "", bannerV: x.bannerV || null } });
  return c;
}
function pintarGente() {
  const caja = campo("gente-lista");
  if (!caja || location.hash !== "#gente") return;
  const q = campo("perfil-quien").value.trim().replace(/^@/, "");
  const err = campo("gente-sub").dataset.err || ""; delete campo("gente-sub").dataset.err;
  const s = sesionDiscord();
  const noYo = x => !(s && (x.id === s.id || x.usuario === s.usuario));
  // pestañas
  for (const b of campo("gente-tabs").children) { b.textContent = ntx(...GENTE_TABS[b.dataset.gt]); b.setAttribute("aria-pressed", !q && b.dataset.gt === genteTab); }
  campo("gente-tabs").classList.toggle("buscando", !!q);
  // tu perfil: si ya aparece o qué falta para aparecer
  const w = (perfilYo && perfilYo.web) || {}, m0 = genteDatos.get(genteTab + ":" + gentePag);
  if (m0 && m0.d && m0.d.yoDecorado) pintarGente.deco = true;
  const deco = !!(w.bannerV || w.fotoV || w.bio || w.color || (w.favs || []).length || pintarGente.deco);
  campo("gente-yo").hidden = !s;
  if (s) {
    campo("gente-yo-f").style.backgroundImage = avatarDiscord(s);
    campo("gente-yo-t").textContent = deco ? ntx("Tu perfil está en Descubrir", "Your profile is in Discover") : ntx("Tu perfil todavía no aparece", "Your profile isn't showing yet");
    campo("gente-yo-p").textContent = deco ? ntx("Otras personas pueden encontrarte aquí y seguirte. Cámbialo cuando quieras.", "Other people can find you here and follow you. Change it anytime.")
      : ntx("Ponle foto, banner, bio o favoritas para que la gente te encuentre.", "Add a photo, banner, bio or favorites so people can find you.");
    campo("gente-yo-b").textContent = deco ? ntx("Mi perfil", "My profile") : ntx("Editar perfil", "Edit profile");
    campo("gente-yo-b").dataset.editar = deco ? "" : "1";
  }
  const sub = campo("gente-sub"), pag = campo("gente-pag"), n = campo("gente-n");
  sub.hidden = !q && !err; sub.textContent = err || ntx("Resultados", "Results");
  let lista, total = 1, txtN = "";
  const vacio = t => { caja.innerHTML = `<p class="vacio">${t}</p>`; };
  if (q) {
    lista = buscarUlt.map(x => (jugadores || []).find(j => j.id === x.id) || x).filter(noYo);
    pag.hidden = true;
    n.textContent = "";
    if (!lista.length) return vacio(ntx("No encontré a nadie con ese nombre. Toca Ver para buscarlo igual (sirve el ID de Discord).", "Nobody found with that name. Tap See to search anyway (a Discord ID works too)."));
    return caja.replaceChildren(...lista.map(x => tarjetaGente(x, false)));
  }
  if (genteTab === "parati") {
    if (!jugadores) { n.textContent = ""; pag.hidden = true; return vacio(pt("cargando")); }
    const fuera = ocultosJug();
    const todos = jugadores.filter(x => !fuera.has(x.id) && noYo(x));
    total = Math.max(1, Math.ceil(todos.length / GENTE_POR)); gentePag = Math.min(gentePag, total);
    lista = todos.slice((gentePag - 1) * GENTE_POR, gentePag * GENTE_POR);
    txtN = todos.length ? ntx(`${fmtNum(todos.length)} sugerencias`, `${fmtNum(todos.length)} suggestions`) : "";
    if (!todos.length) { n.textContent = ""; pag.hidden = true; return vacio(pt("sin_gente")); }
  } else {
    const m = genteDatos.get(genteTab + ":" + gentePag);
    if (!m) { n.textContent = ""; pag.hidden = true; return vacio(pt("cargando")); }
    const d = m.d;
    if (d.error) { n.textContent = ""; pag.hidden = true; return vacio(enPrueba() ? pt("cargando") : ntx("No pude cargar Descubrir. Si el bot está prendido, falta pegarle el webapi.js nuevo.", "Couldn't load Discover. If the bot is on, it needs the new webapi.js.")); }
    lista = (d.perfiles || []).filter(noYo);
    total = d.paginas || 1;
    txtN = genteTab === "siguiendo" ? ntx(`${fmtNum(d.total || 0)} seguidos`, `${fmtNum(d.total || 0)} following`) : ntx(`${fmtNum(d.decorados || 0)} perfiles`, `${fmtNum(d.decorados || 0)} profiles`);
    if (!lista.length) { n.textContent = txtN; pag.hidden = true;
      return vacio(genteTab === "siguiendo" ? (s ? ntx("Todavía no sigues a nadie. Mira Populares o Para ti.", "You don't follow anyone yet. Check Popular or For you.") : ntx("Inicia sesión para ver a quién sigues.", "Log in to see who you follow."))
        : ntx("Todavía no hay perfiles decorados. ¡Decora el tuyo y sé el primero!", "No decorated profiles yet. Decorate yours and be the first!")); }
  }
  n.textContent = txtN;
  caja.replaceChildren(...lista.map(x => tarjetaGente(x, genteTab === "parati")));
  armarPaginas(pag, gentePag, total, p => { gentePag = p; cargarGenteTab(); });
}
for (const b of campo("gente-tabs").children) b.addEventListener("click", () => {
  campo("perfil-quien").value = ""; buscarUlt = [];
  genteTab = b.dataset.gt; gentePag = 1; cargarGenteTab();
});
campo("gente-yo-b").addEventListener("click", () => {
  const editar = campo("gente-yo-b").dataset.editar === "1";
  location.hash = "#perfil";
  if (editar) setTimeout(() => { if (!otroPerfil) abrirEditar(true); }, 150);
});
// desde el menú abre en Populares; desde "Ver todo" de las sugerencias, en Para ti
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href="#gente"]');
  if (!a) return;
  campo("perfil-quien").value = ""; buscarUlt = [];
  genteTab = "parati"; gentePag = 1;
  if (location.hash === "#gente") cargarGenteTab();
}, true);
// abre el perfil y la flecha "atrás" del navegador te devuelve a esta lista
function abrirDesdeGente(q) {
  perfilHashT = Date.now();
  location.hash = "#perfil";
  verOtroPerfil(q);
}
function entrarGente(e) {
  if (location.hash !== "#gente") return;
  genteAtras = !!(e && /#perfil$/.test(e.oldURL || ""));
  cargarGenteTab(); cargarJugadores();
}
addEventListener("hashchange", entrarGente);
if (location.hash === "#gente") setTimeout(entrarGente, 300);
campo("gente-atras").addEventListener("click", () => { if (genteAtras) history.back(); else location.hash = "#perfil"; });
let jugPidiendo = null;
function cargarJugadores() {
  if (!jugadores && !enPrueba()) { try { const g = JSON.parse(localStorage.getItem("jugadores_guardados") || "null"); if (g && Array.isArray(g.d) && (g.u || "") === ((sesionDiscord() || {}).id || "")) { jugadores = g.d; if (Date.now() - g.t < 10 * 60e3) jugPidiendo = Promise.resolve(); } } catch {} }
  if (!campo("perfil-desc").hidden) pintarJugadores();
  pintarGente();
  if (jugPidiendo) return jugPidiendo;
  jugPidiendo = (async () => {
    try {
      if (enPrueba()) jugadores = DUENOS.map((u, k) => ({ id: "p" + k, usuario: u, avatar: null, cartas: 40 + ((k * 389) % 1900), comun: k < 3 ? 5 - k : 0, comunNombre: k < 3 ? DUENOS[(k + 4) % DUENOS.length] : null, teSigue: k === 3 }));
      else {
        // con sesión: primero la gente con más amigos en común (como en IG); sin sesión: jugadores al azar
        const s = sesionDiscord();
        jugadores = s && s.tok ? await api("/api/sugeridos", true).catch(() => api("/api/jugadores")) : await api("/api/jugadores");
        try { localStorage.setItem("jugadores_guardados", JSON.stringify({ t: Date.now(), u: s ? s.id : "", d: jugadores })); } catch {}
      }
    } catch (e) { console.warn("API /api/jugadores:", e); if (!jugadores) jugadores = []; jugPidiendo = null; }
    if (!campo("perfil-desc").hidden) pintarJugadores();
    pintarGente();
  })();
  return jugPidiendo;
}
// se precarga apenas entras al perfil, así "Descubrir personas" abre al toque
addEventListener("hashchange", () => { if (location.hash === "#perfil") setTimeout(cargarJugadores, 300); });
if (location.hash === "#perfil") setTimeout(cargarJugadores, 800);
campo("perfil-buscar-b").addEventListener("click", () => {
  const f = campo("perfil-desc"), abrir = f.hidden;
  f.hidden = !abrir;
  if (abrir) abrirEditar(false);
  campo("perfil-buscar-b").setAttribute("aria-expanded", abrir);
  if (abrir) cargarJugadores();
});
// perfiles de otros: se guardan 2 minutos y se piden una sola vez, así abrirlos es al toque
const perfilMemo = new Map(); // q → { t, p (promesa), d }
// ligero: solo las cartas que se ven primero (abre al toque); el completo llega después y completa el resto
function pedirPerfil(q, ligero) {
  q = String(q || "").trim().replace(/^@/, "");
  if (!q || enPrueba() || !(sesionDiscord() && sesionDiscord().tok)) return null;
  const pre = ligero ? "~" : "", k = pre + q.toLowerCase(), m = perfilMemo.get(k);
  if (m && Date.now() - m.t < 10e3) return m.p; // más de 10 segundos: se vuelve a pedir (lo viejo se muestra al toque mientras llega), así los cambios de la otra persona se ven enseguida
  const p = api("/api/perfil/" + encodeURIComponent(q) + (ligero ? "?ligero=1" : ""), true).then(d => { const e = perfilMemo.get(k); if (e) e.d = d; if (d && d.id) perfilMemo.set(pre + String(d.id), { t: Date.now(), p, d }); guardarPerfilVisto(q, d); if (!ligero && d) precargarLote("perfil", (d.cartas || []).map(c => [imgApi(c.img), c.rareza]), 600); return d; });
  perfilMemo.set(k, { t: Date.now(), p });
  p.catch(() => perfilMemo.delete(k));
  return p;
}
// PERFILES YA VISTOS: se guardan en este navegador (los últimos 40, con hasta 24 cartas), así al volver a abrirlos
// aparecen al instante, incluso después de recargar la página; después se actualizan solos con lo que manda el bot
function perfilesVistos() { try { return JSON.parse(localStorage.getItem("perfiles_vistos") || "{}"); } catch { return {}; } }
function guardarPerfilVisto(q, d) {
  if (!d || !d.id || enPrueba()) return;
  try {
    const todos = perfilesVistos(), copia = { ...d, cartas: (d.cartas || []).slice(0, 24), nCartas: d.ligero ? d.nCartas : (d.cartas || []).length, ligero: true, t: Date.now() };
    todos[String(d.id)] = copia;
    const alias = todos._alias || (todos._alias = {});
    for (const n of [q, d.usuario, d.nombre]) if (n) alias[String(n).replace(/^@/, "").toLowerCase()] = String(d.id);
    const ids = Object.keys(todos).filter(x => x !== "_alias").sort((a, b) => (todos[b].t || 0) - (todos[a].t || 0));
    for (const x of ids.slice(40)) delete todos[x];
    for (const [n, id] of Object.entries(alias)) if (!todos[id]) delete alias[n];
    localStorage.setItem("perfiles_vistos", JSON.stringify(todos));
  } catch {}
}
function perfilVisto(q) {
  const t = perfilesVistos(), k = String(q || "").replace(/^@/, "").toLowerCase();
  const id = t[k] ? k : t._alias && t._alias[k];
  return id && t[id] && Date.now() - (t[id].t || 0) < 7 * 864e5 ? t[id] : null;
}
// al pasar el mouse o apoyar el dedo, ya se empieza a pedir (cuando haces click ya llegó)
function precargarPerfil(el, q) {
  if (!el) return;
  const ir = () => { const v = typeof q === "function" ? q() : q; if (v) { pedirPerfil(v, true); pedirPerfil(v); } };
  el.addEventListener("pointerenter", ir, { passive: true });
  el.addEventListener("touchstart", ir, { passive: true });
  el.addEventListener("focus", ir);
}
async function verOtroPerfil(q, desdeHistoria) {
  q = String(q || "").trim();
  if (!desdeHistoria) verOtroPerfil.t = Date.now();
  const msg = campo("perfil-msg");
  if (!q) return;
  if (!enPrueba() && !(sesionDiscord() && sesionDiscord().tok)) { msg.textContent = tr("idx_login"); return; }
  const qk = q.replace(/^@/, "").toLowerCase(), ya = perfilMemo.get(qk), yaL = perfilMemo.get("~" + qk);
  msg.textContent = (ya && ya.d) || (yaL && yaL.d) ? "" : tr("idx_buscando");
  verOtroPerfil.n = (verOtroPerfil.n || 0) + 1; const turno = verOtroPerfil.n;
  // si todavía no llegó nada pero sabemos su nombre y foto (ej. desde tus seguidores), el perfil se abre ya mismo y se completa solo
  const visto = !enPrueba() && !(ya && ya.d) && !(yaL && yaL.d) && perfilVisto(qk);
  const pista = !visto && !enPrueba() && !(ya && ya.d) && !(yaL && yaL.d) && (perfilPista.get(qk) || { usuario: /^\d+$/.test(qk) ? " " : qk }); // sin nada guardado igual se abre su perfil vacío (no el tuyo) mientras llega
  if (visto) {
    // ya lo abriste antes: aparece al instante con lo guardado y después se actualiza
    const d = visto, cartas = (d.cartas || []).map(c => { const [a, b] = coloresDe(c.id); return [c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]; });
    otroPerfil = { id: d.id, usuario: d.usuario || d.nombre, nombre: d.nombre || d.usuario, avatar: d.avatar, coins: d.coins || 0, tinkets: d.tinkets || 0, racha: d.racha || 0, bio: d.bio || "",
      favorita: d.favorita || null, ccFavorita: d.ccFavorita || null, ccs: new Set((d.ccs || []).map(String)), cartas, web: d.web || {},
      seguidores: d.seguidores || 0, seguidos: d.seguidos || 0, loSigo: !!d.loSigo, meSigue: !!d.meSigue, nCartas: d.nCartas, q };
    msg.textContent = "";
    perfilTab = "cartas"; scrollTo({ top: 0 }); try { pintarRecientes(); } catch {}
  } else if (pista) {
    otroPerfil = { id: qk, usuario: pista.usuario || qk, nombre: pista.nombre || pista.usuario || qk, avatar: pista.avatar, coins: 0, tinkets: 0, racha: 0, bio: pista.bio || "", favorita: null, ccFavorita: null, ccs: new Set(), cartas: [], web: pista.web || {}, seguidores: pista.seguidores || 0, seguidos: pista.seguidos || 0, loSigo: !!pista.loSigo, meSigue: false, nCartas: 0, q, cargando: true }; msg.textContent = "";
    perfilTab = "cartas"; scrollTo({ top: 0 }); try { pintarRecientes(); } catch {}
  }
  try {
    let d;
    if (enPrueba()) { const p = datosPrueba(), sigo = (() => { try { return JSON.parse(localStorage.getItem("sigo_prueba") || "[]"); } catch { return []; } })(), qq = q.replace(/^@/, "");
      const notaP = ["escuchando ateez 🎧", "busco a martin GO! 🙏", "cambio duplicados ✿", "sueño 😴"][qq.length % 4], loSigo = sigo.includes(qq);
      d = { ...p, id: "0", seguidores: 40 + (qq.length * 37) % 400 + (loSigo ? 1 : 0), seguidos: 30 + (qq.length * 53) % 300, loSigo, meSigue: true, notaPrueba: notaP, web: { nota: loSigo ? notaP : "" }, usuario: q.replace(/^@/, ""), nombre: q.replace(/^@/, ""), avatar: null, racha: 9, bio: "", coins: 120500, tinkets: 340,
      cartas: p.cartas.slice(0, 35), ccs: ccsTodas.filter(() => Math.random() < .3).map(c => c.id) }; }
    else {
      // si el completo ya está guardado, ese; si no, se piden los dos y se muestra el que llegue primero
      const completo = pedirPerfil(q);
      // si ya está guardado (aunque sea el rápido), se muestra al toque y lo nuevo se completa cuando llega
      const guardado = (ya && ya.d) || (yaL && yaL.d);
      if (guardado) { d = guardado; completo.then(full => { if (verOtroPerfil.n === turno && otroPerfil && otroPerfil.id === full.id) completarOtroPerfil(full); }).catch(() => {}); }
      else {
        const rapido = pedirPerfil(q, true).catch(() => completo);
        d = await Promise.race([completo, rapido]);
        if (d && d.ligero) completo.then(full => { if (verOtroPerfil.n === turno && otroPerfil && otroPerfil.id === full.id) completarOtroPerfil(full); }).catch(() => {});
      }
    }
    if (turno !== verOtroPerfil.n) return; // mientras tanto abriste otro perfil
    const cartas = (d.cartas || []).map(c => { const [a, b] = coloresDe(c.id); return [c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]; });
    otroPerfil = { id: d.id, usuario: d.usuario || d.nombre, nombre: d.nombre || d.usuario, avatar: d.avatar, coins: d.coins || 0, tinkets: d.tinkets || 0, racha: d.racha || 0, bio: d.bio || "",
      favorita: d.favorita || null, ccFavorita: d.ccFavorita || null, ccs: new Set((d.ccs || []).map(String)), cartas, web: d.web || {},
      seguidores: d.seguidores || 0, seguidos: d.seguidos || 0, loSigo: !!d.loSigo, meSigue: !!d.meSigue, notaPrueba: d.notaPrueba, nCartas: d.ligero ? d.nCartas : null, q };
    if (!desdeHistoria && location.hash === "#perfil" && !(history.state && history.state.perfil === q)) {
      // si recién entraste al perfil para abrir este (ej. desde "Hecha por"), se usa ese mismo paso
      const url = urlPerfil(otroPerfil.usuario && otroPerfil.usuario.trim() ? otroPerfil.usuario : q), st = { perfil: q, aca: 1 }; // aca: lo abriste desde la página (la flecha vuelve a donde estabas)
      if (!(history.state && history.state.perfil) && Date.now() - perfilHashT < 1500) history.replaceState(st, "", url); else history.pushState(st, "", url);
    }
    perfilTab = "cartas";
    setTimeout(precargarSeg, 400);
    campo("perfil-desc").hidden = true; campo("perfil-buscar-b").setAttribute("aria-expanded", "false");
    scrollTo({ top: 0, behavior: "smooth" });
    msg.textContent = "";
    pintarRecientes();
  } catch (e) { msg.textContent = tr("idx_no"); }
}
// llegó el perfil completo: se cambian las cartas sin mover nada más
function completarOtroPerfil(d) {
  otroPerfil.cartas = (d.cartas || []).map(c => { const [a, b] = coloresDe(c.id); return [c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]; });
  otroPerfil.nCartas = null;
  if (location.hash === "#perfil") pintarRecientes();
}
// mientras escribís aparecen las personas (primero las que ya están en la página, después las que manda el bot)
const buscarMemo = new Map(); let buscarT = 0, buscarUlt = [];
function pintarSugBuscar(lista) {
  buscarUlt = lista;
  pintarGente();
}
function pintarSugBuscarViejo(lista) {
  const caja = campo("perfil-sug");
  caja.hidden = !lista.length;
  caja.replaceChildren(...lista.map(x => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "option");
    b.innerHTML = `<i${x.avatar ? ` style="background-image:url('${String(fotoHD(x.avatar)).replace(/'/g, "%27")}')"` : ""}></i><span><b>${apEsc(x.usuario)}</b>${x.nombre && x.nombre !== x.usuario ? `<small>${apEsc(x.nombre)}</small>` : ""}</span>`;
    b.addEventListener("mousedown", e => e.preventDefault());
    b.addEventListener("click", () => { caja.hidden = true; campo("perfil-quien").value = x.usuario; verOtroPerfil(enPrueba() ? x.usuario : x.id); });
    precargarPerfil(b, x.id);
    return b;
  }));
}
function localesBuscar(bajo) {
  const vistos = new Map();
  for (const x of jugadores || []) if (x && x.usuario) vistos.set(x.id, { id: x.id, usuario: x.usuario, nombre: x.nombre || x.usuario, avatar: x.avatar });
  const r = [];
  for (const x of vistos.values()) { const u = x.usuario.toLowerCase(); if (u.startsWith(bajo)) r.unshift(x); else if (u.includes(bajo)) r.push(x); }
  return r.slice(0, 8);
}
campo("perfil-quien").addEventListener("input", () => {
  const bajo = campo("perfil-quien").value.trim().replace(/^@/, "").toLowerCase();
  clearTimeout(buscarT);
  if (!bajo) { pintarSugBuscar([]); return; }
  const loc = localesBuscar(bajo);
  pintarSugBuscar(buscarMemo.get(bajo) || loc);
  if (enPrueba() || buscarMemo.has(bajo) || /^\d{15,21}$/.test(bajo)) return;
  buscarT = setTimeout(async () => {
    try {
      const r = await api("/api/gente?q=" + encodeURIComponent(bajo)).then(r => Array.isArray(r) ? r : []);
      const junt = [...r, ...loc.filter(x => !r.some(y => y.id === x.id))].slice(0, 8);
      buscarMemo.set(bajo, junt);
      if (campo("perfil-quien").value.trim().replace(/^@/, "").toLowerCase() === bajo) pintarSugBuscar(junt);
    } catch {}
  }, 120);
});
campo("perfil-buscar").addEventListener("submit", e => {
  e.preventDefault();
  const q = campo("perfil-quien").value.trim().replace(/^@/, ""), bajo = q.toLowerCase();
  campo("perfil-sug").hidden = true;
  // si ya sabemos su ID (de la lista o de lo que sugirió el bot), se busca por ID, que es al toque
  const j = !enPrueba() && ([...buscarUlt, ...(jugadores || [])].find(x => String(x.usuario || "").toLowerCase() === bajo || String(x.nombre || "").toLowerCase() === bajo) || (buscarUlt.length === 1 ? buscarUlt[0] : null));
  if (!q) return;
  abrirDesdeGente(j ? j.id : q);
});
// un link compartido (…?perfil=usuario#perfil) abre directo ese perfil
// entraste con el link del perfil de alguien (?perfil=usuario): se abre ese perfil ya mismo (no el tuyo)
{ const q = new URLSearchParams(location.search).get("perfil"); if (q && (!location.hash || location.hash === "#perfil")) { if (location.hash !== "#perfil") try { history.replaceState({ perfil: q }, "", urlPerfil(q)); } catch {} else if (!(history.state && history.state.perfil)) try { history.replaceState({ perfil: q }, "", location.href); } catch {} if (!(otroPerfil && otroPerfil.q === q)) { verOtroPerfil.t = Date.now(); setTimeout(() => verOtroPerfil(q, true), 0); } } } // (después de que esté todo listo, ej. la dirección del bot)
// botón seguir (solo maqueta)
const seguir = campo("seguir");
function textoSeguir() { seguir.textContent = tr(seguir.classList.contains("activo") ? "p_siguiendo" : "p_seguir"); }
seguir.addEventListener("click", () => {
  const on = seguir.classList.toggle("activo");
  textoSeguir();
  seguir.setAttribute("aria-pressed", on);
});
textoSeguir();
// ÍNDICE (como el checklist de Garam, con el formato del inventario).
// CAMBIÁ ESTO por todas las cartas del juego: [idol, grupo, era, rareza, evento, color1, color2, imagen opcional]
// Las de evento van con era "" y el nombre del evento; las de era llevan evento "".
// Las que tengas en el inventario (mismo idol, grupo, era, rareza y evento) salen como "Tengo", las otras en gris como "Falta".
const catalogo = [
  ["Martin","CORTIS","Color Outside The Lines",3,"","#d8f23c","#4d7a00",imgMartin],
  ["James","CORTIS","What You Want",2,"","#8fd3ff","#1d4a78"],
  ["Juhoon","CORTIS","What You Want",1,"","#c9d2ff","#3b4a94"],
  ["Seonghyeon","CORTIS","What You Want",1,"","#ffffff","#5a6bb0"],
  ["Keonho","CORTIS","What You Want",1,"","#b6f23a","#1746ff"],
  ["Martin","CORTIS","GO!",2,"","#e4ff5c","#2d5a00"],
  ["James","CORTIS","GO!",1,"","#b8c4ff","#25306e"],
  ["Juhoon","CORTIS","GO!",1,"","#d8f37a","#4b6010"],
  ["Seonghyeon","CORTIS","GO!",2,"","#5c7cff","#0a1a80"],
  ["Keonho","CORTIS","GO!",1,"","#7ef0ff","#0b5c8f"],
  ["Martin","CORTIS","FaSHioN",1,"","#ff7ad1","#4a1a8a"],
  ["James","CORTIS","FaSHioN",3,"","#ffd36e","#a13a00"],
  ["Juhoon","CORTIS","FaSHioN",2,"","#c79bff","#2a1170"],
  ["Seonghyeon","CORTIS","FaSHioN",1,"","#8ff0c2","#0b6b4a"],
  ["Keonho","CORTIS","FaSHioN",1,"","#ffa0a0","#7a1a2a"],
  ["Martin","CORTIS","",3,"Pride","#ff5c5c","#7a1fa2"],
  ["James","CORTIS","",2,"Pride","#ffd34d","#1fa27a"],
  ["Keonho","CORTIS","",2,"Pride","#4dd2ff","#7a2fd0"]
];
// en la vista de prueba (Claude) no se puede hablar con el bot: el catálogo de ejemplo son cartas reales del bot (las que vienen en la página)
if (!SIN_DEMO) {
  catalogo.length = 0;
  MURO_INFO.forEach(([idol, grupo, era, rareza, evento, id], k) => {
    const [a, b] = coloresDe(id);
    catalogo.push([idol, grupo, era, rareza, evento, a, b, MURO_FIJO[k], id, false]);
  });
}
// cómo se reconoce una carta: idol, grupo, era, rareza y evento (el evento del inventario es el 9.º dato, si tiene)
const claveCat = c => [c[0], c[1], c[2], c[3], c[4]].join("|");
const claveInv = c => [c[0], c[1], c[2], c[3], c[8] || ""].join("|");
const PAGINA = POR_PAGINA;
let pagina = 1;
const xFiltros = ["xIdol","xGrupo","xEra","xEvento","xRareza"].map(campo);
const ocultar = campo("xOcultar");
function pintarIdx(irA) {
  const [idol, grupo, era, evento, rareza] = xFiltros.map(f => f.value.trim().toLowerCase());
  const mias = new Map();
  const nfts = new Set(otraIdx ? [] : inventario.filter(c => c[9]).map(claveInv));
  if (otraIdx) { for (const c of catalogo) if (otraIdx.ids.has(String(c[8] ?? claveCat(c)))) mias.set(claveCat(c), 1); }
  else for (const c of inventario) mias.set(claveInv(c), (mias.get(claveInv(c)) || 0) + 1);
  // el catálogo ordenado se arma una sola vez (y otra vez solo si cambia); filtrar mantiene el orden
  if (pintarIdx.n !== catalogo.length || pintarIdx.primero !== catalogo[0]) {
    pintarIdx.n = catalogo.length; pintarIdx.primero = catalogo[0];
    pintarIdx.orden = catalogo.slice().sort((x, y) => ABC(x[1] || "", y[1] || "") || ordenAbc(x, y, 4));
    pintarIdx.pos = new Map(catalogo.map((c, k) => [c, k]));
    pintarIdx.clave = new Map(catalogo.map(c => [c, claveCat(c)]));
  }
  const clave = c => pintarIdx.clave.get(c) || claveCat(c);
  const coinciden = pintarIdx.orden.filter(c => mismoIdol(c[0], idol) && coincide(c[1], grupo) && coincide(c[2], era) &&
    coincide(c[4], evento) && (!rareza || c[3] == rareza));
  // progreso: solo aparece cuando usas algún filtro, y cuenta lo que estás mirando (sin "Ocultar completadas")
  campo("progreso").hidden = !xFiltros.some(f => f.value.trim());
  const tengo = coinciden.filter(c => mias.has(clave(c))).length;
  const falta = coinciden.length - tengo;
  const pct = coinciden.length ? Math.floor(tengo / coinciden.length * 100) : 0;
  campo("prog-num").textContent = `${tengo.toLocaleString("es-AR")} / ${coinciden.length.toLocaleString("es-AR")}`;
  // título: "Progreso en …" con lo que filtraste (grupo, era, evento o idol)
  const enQue = [grupo, era, evento, idol].map((v, k) => v && (xFiltros[[1, 2, 3, 0][k]].value.trim())).filter(Boolean).join(" · ");
  campo("prog-titulo").textContent = tr("prog_en", { q: enQue });
  campo("prog-pct").textContent = `${pct} %`;
  campo("prog-fill").style.transform = `scaleX(${coinciden.length ? tengo / coinciden.length : 0})`;
  campo("prog-barra").setAttribute("aria-valuenow", pct);
  campo("prog-nota").textContent = !coinciden.length ? "" : !falta ? tr("todas") : falta === 1 ? tr("falta1") : tr("faltan", { n: falta });
  // Index: por grupo (A-Z); dentro de cada grupo primero sus eras (A-Z) y después sus eventos (A-Z); y en cada una, por idol
  const lista = ocultar.getAttribute("aria-pressed") === "true" ? coinciden.filter(c => !mias.has(clave(c))) : coinciden;
  const paginas = Math.max(1, Math.ceil(lista.length / PAGINA));
  pagina = Math.min(paginas, Math.max(1, irA ?? pagina));
  const visibles = lista.slice((pagina - 1) * PAGINA, pagina * PAGINA);
  cambiarCuandoCarguen(campo("cartas-idx"), ...visibles.map(c => {
    const [nombre, grupo, , r, evento, a, b, img] = c;
    const n = mias.get(clave(c)) || 0;
    return crearCarta({ nombre, r, a, b, img, evento, falta: !n, nft: nfts.has(clave(c)), ref: "idx:" + (pintarIdx.pos.get(c) ?? catalogo.indexOf(c)),
      lineas: `<small>${apEsc(grupo)}${evento ? " · " + apEsc(evento) : ""}</small>` + // abajo del nombre: el grupo (y el evento si es de evento)
        `<small class="estado${n ? " tengo" : ""}">${n ? tr("tengo") : tr("falta")}</small>` });
  }));
  precargar(lista.slice(Math.max(0, pagina - 2) * PAGINA, (pagina + 3) * PAGINA).map(c => [c[7], c[3]])); // las 3 páginas que siguen y la anterior, así al pasar ya están
  if (!visibles.length) campo("cartas-idx").textContent = coinciden.length ? tr("ninguna") : tr("sin_res");
  campo("idx-cuenta").textContent = tr("x_de_y", { a: lista.length, b: catalogo.length });
  armarPaginas(campo("paginas"), pagina, paginas, pintarIdx);
}
let pedidoIdx = 0;
for (const f of xFiltros) f.addEventListener("input", () => { cancelAnimationFrame(pedidoIdx); pedidoIdx = requestAnimationFrame(() => pintarIdx(1)); });
ocultar.addEventListener("click", () => {
  ocultar.setAttribute("aria-pressed", ocultar.getAttribute("aria-pressed") !== "true");
  pintarIdx(1);
});
campo("xLimpiar").addEventListener("click", () => {
  for (const f of xFiltros) f.value = f.tagName === "SELECT" ? f.options[0].value : "";
  ocultar.setAttribute("aria-pressed", "false");
  pintarIdx(1);
});
pintarIdx(1);
deslizarPaginas(campo("cartas-idx"), campo("paginas"), () => pagina);
// sugerencias: solo muestra lo que combina con los otros dos filtros (sirve para el inventario y para el Index)
function sugerencias(columnas, datos, alElegir) {
  for (const [id, col] of Object.entries(columnas)) {
    const input = campo(id);
    input.autocomplete = "off";
    const caja = document.createElement("div");
    caja.className = "sugerencias";
    input.after(caja);
    // las opciones salen de lo que coincide con los OTROS campos: si pusiste un grupo, aquí aparecen sus miembros, sus eras, etc.
    // (rápido: lee los otros campos una sola vez, corta en 80 opciones y primero van las que empiezan con lo que escribiste)
    const armar = () => {
      if (document.activeElement !== input) return caja.replaceChildren(); // ya te fuiste de este campo
      const partes = input.value.split(",");
      const escrito = partes.pop().trim().toLowerCase();
      const ya = new Set(partes.map(p => p.trim().toLowerCase()).filter(Boolean));
      const otros = Object.entries(columnas).filter(([otro]) => otro !== id)
        .map(([otro, i]) => [i, campo(otro).value.toLowerCase().split(",").map(t => t.trim()).filter(Boolean)]).filter(([, t]) => t.length);
      // si lo que escribiste en otro campo es un nombre completo (ej. "aespa"), se busca exacto; si no, alcanza con que lo contenga
      for (const o of otros) {
        const existe = new Set();
        for (const c of datos) if (c[o[0]]) existe.add(String(c[o[0]]).toLowerCase());
        o[2] = o[1].map(t => existe.has(t));
      }
      const vistos = new Map();
      const esEv = /evento/i.test(id); // en los eventos, todos los años van juntos en una sola opción
      for (const c of datos) {
        const v = esEv ? sinAnio(c[col]) : c[col];
        if (!v) continue;
        const k = String(v).toLowerCase();
        if (vistos.has(k) || ya.has(k) || k === escrito || (escrito && !k.includes(escrito) && !coincide(k, escrito.replace(/^!/, "")))) continue; // también por iniciales ("rv" → Red Velvet)
        if (otros.length && !otros.every(([i, ts, exacto]) => { const x = String(c[i] || "").toLowerCase(); return ts.some((t, j) => exacto[j] ? x === t : coincide(x, t)); })) continue;
        vistos.set(k, v);
      }
      const opciones = [...vistos.values()].sort((a, b) =>
        (b.toLowerCase().startsWith(escrito) - a.toLowerCase().startsWith(escrito)) || ABC(String(a), String(b))).slice(0, 80);
      caja.replaceChildren(...opciones.map(v => {
        const b = document.createElement("button");
        b.type = "button";
        b.addEventListener("pointerdown", e => e.preventDefault());
        b.textContent = v;
        b.addEventListener("click", e => {
          e.preventDefault();
          input.value = [...partes.map(p => p.trim()), v].join(", ");
          caja.replaceChildren();
          alElegir();
        });
        return b;
      }));
      caja.scrollTop = 0;
    };
    let pedido = 0;
    const sugerir = () => { cancelAnimationFrame(pedido); pedido = requestAnimationFrame(armar); };
    input.addEventListener("click", sugerir); // se abre solo al hacer click justo en el campo (o al escribir)
    input.addEventListener("input", sugerir);
    // tocar el título o el espacio gris alrededor del campo no hace nada (antes ponía el cursor en el campo y abría la lista)
    input.closest("label").addEventListener("click", e => { if (e.target !== input && !e.target.closest(".sugerencias")) e.preventDefault(); });
    let tocando = false;
    caja.addEventListener("pointerdown", () => { tocando = true; });
    const soltar = () => setTimeout(() => { tocando = false; }, 350);
    document.addEventListener("pointerup", soltar);
    document.addEventListener("pointercancel", soltar);
    input.parentElement.addEventListener("focusout", e => {
      if (tocando) return; // estás tocando una opción de la lista (en el celu el campo pierde el foco antes del toque)
      if (!input.parentElement.contains(e.relatedTarget)) caja.replaceChildren();
    });
    document.addEventListener("pointerdown", e => { if (caja.firstChild && !input.parentElement.contains(e.target)) caja.replaceChildren(); });
  }
}
sugerencias({ fIdol: 0, fGrupo: 1, fEra: 2, fEvento: 8 }, inventario, pintar);
sugerencias({ xIdol: 0, xGrupo: 1, xEra: 2, xEvento: 4 }, catalogo, () => pintarIdx(1));
if (SIN_DEMO) { catalogo.length = 0; inventario.length = 0; }
sugerencias({ bIdol: 0, bGrupo: 1, bEra: 2, bEvento: 4 }, catalogo, () => pintarBusqueda());

// COPIAS para la búsqueda: { i: índice en el catálogo, n: número de copia, dueno, nft }.
// Las tuyas salen del inventario (dueño "usuario"); las demás son de ejemplo. CAMBIÁ ESTO por las copias reales del bot.
const DUENOS = ["perlita", "wlenn", "sofi.cortis", "juhoonie", "keonhoo_", "marti.lu", "jamesito", "cortiscore"];
const copias = [];
catalogo.forEach((c, i) => {
  const mias = inventario.filter(m => claveInv(m) === claveCat(c));
  const usados = new Set(mias.map(m => m[4]));
  for (const m of mias) copias.push({ i, n: m[4], dueno: "usuario", nft: !!m[9] });
  let n = 0;
  for (let k = 0; k < 1 + (i * 7) % 3; k++) {
    do n += k ? 1 + (i * 5 + k * 11) % 17 : 1; while (usados.has(n));
    copias.push({ i, n, dueno: DUENOS[(i * 3 + k) % DUENOS.length], nft: (i + k) % 5 === 0 });
  }
});
copias.sort((x, y) => x.i - y.i || x.n - y.n);
// color del círculo del avatar, siempre el mismo para cada usuario
const colorDe = u => `hsl(${[...u].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 360} 75% 65%)`;

// BÚSQUEDA: todas las copias de todas las cartas. Filtra por idol, grupo, era, evento, rareza y número de copia.
// Búsqueda con sesión iniciada: el bot busca en TODAS las copias de todos los jugadores y las manda de a 30
var copiasSrv = [];
function busquedaServidor() { return typeof modoReal !== "undefined" && modoReal && !enPrueba(); }
// búsquedas ya hechas (la primera página sin filtros queda guardada en el navegador para la próxima visita)
const cacheBus = new Map(), cacheBusT = new Map(); // cacheBusT: cuándo se trajo cada una
try { const g = JSON.parse(localStorage.getItem("bus_inicio30") || "null"); if (g) cacheBus.set(g.clave, g.r); } catch {}
function guardarBus(clave, r) {
  cacheBus.set(clave, r);
  cacheBusT.set(clave, Date.now());
  if (cacheBus.size > 60) cacheBus.delete(cacheBus.keys().next().value);
  if (/^idol=&grupo=&era=&evento=&rareza=&copia=&orden=[a-z]*&pag=1$/.test(clave)) try { localStorage.setItem("bus_inicio30", JSON.stringify({ clave, r })); } catch {}
}
function mostrarBusSrv(r) {
  const en = idioma === "en";

    copiasSrv = r.items || [];
    const totalPag = Math.max(1, Math.ceil((r.total || 0) / (r.porPagina || POR_PAGINA)));
    campo("cartas-bus").replaceChildren(...copiasSrv.map((x, k) => {
      const [a, b] = coloresDe(x.id);
      const dueno = x.dueno || "?";
      const t = crearCarta({ nombre: x.idol, r: x.rareza, a, b, img: imgApi(x.img), evento: x.evento, nft: x.nft, ref: "srv:" + k,
        lineas: `<small>${x.evento || x.era}</small>` +
          `<span class="dueno" role="link" tabindex="0" data-quien="${x.duenoId || ""}" title="${tr("s_dueno", { u: dueno })}">${iconoDueno(dueno, x.duenoAvatar)}<span>${dueno}</span>${x.nft ? `<b title="${tr("d_nft_t")}">NFT</b>` : ""}</span>` });
      t.insertAdjacentHTML("afterbegin", `<span class="copia-n">#${x.copia}</span>`);
      t.setAttribute("aria-label", `${tr("d_ver", { n: x.idol })}, #${x.copia}, ${tr("s_dueno", { u: dueno })}`);
      return t;
    }));
    if (!copiasSrv.length) campo("cartas-bus").textContent = tr("sin_res");
    campo("s-cuenta").textContent = (r.total || 0).toLocaleString(en ? "en" : "es-AR") + (en ? " copies" : " copias");
    armarPaginas(campo("pag-bus"), Math.min(totalPag, pintarBusqueda.pag), totalPag, pintarBusqueda);
}
function pintarBusquedaSrv() {
  const [idol, grupo, era, evento, rareza, copia, orden] = bFiltros.map(f => f.value.trim());
  const q = new URLSearchParams({ idol, grupo, era, evento, rareza, copia, orden, pag: pintarBusqueda.pag });
  const n = (pintarBusquedaSrv.n || 0) + 1;
  pintarBusquedaSrv.n = n;
  const en = idioma === "en";
  campo("s-cuenta").textContent = en ? "Searching…" : "Buscando…";
  clearTimeout(pintarBusquedaSrv.t);
  // la página siguiente se pide de antes (datos y fotos), así al pasar sale al toque
  const preparar = r => {
    const total = Math.ceil((r.total || 0) / (r.porPagina || POR_PAGINA)), sig = new URLSearchParams(q);
    sig.set("pag", +q.get("pag") + 1);
    if (+q.get("pag") >= total) return;
    if (cacheBus.has(sig.toString())) return precargar((cacheBus.get(sig.toString()).items || []).map(x => [imgApi(x.img), x.rareza]));
    api("/api/buscar?" + sig, true).then(r2 => { guardarBus(sig.toString(), r2); precargar((r2.items || []).map(x => [imgApi(x.img), x.rareza])); }).catch(() => {});
  };
  // si ya lo buscaste hace poco (o se pidió de antes al estar en la página anterior), se muestra al toque y NO se vuelve a pedir:
  // antes se pintaba dos veces (lo guardado y enseguida lo nuevo) y por eso parecía que cargaba doble
  const clave = q.toString(), guardado = cacheBus.get(clave);
  if (guardado) {
    mostrarBusSrv(guardado);
    if (Date.now() - (cacheBusT.get(clave) || 0) < 3 * 60e3) return preparar(guardado);
  }
  pintarBusquedaSrv.t = setTimeout(() => api("/api/buscar?" + q, true).then(r => {
    if (n !== pintarBusquedaSrv.n) return; // llegó tarde: ya cambiaste el filtro
    guardarBus(clave, r);
    if (!guardado || JSON.stringify(r) !== JSON.stringify(guardado)) mostrarBusSrv(r); // si no cambió nada, no se vuelve a pintar
    preparar(r);
  }).catch(e => {
    if (n !== pintarBusquedaSrv.n) return;
    console.warn("API /api/buscar:", e);
    if (!guardado) campo("s-cuenta").textContent = en ? "The bot didn't answer. Try again." : "El bot no respondió. Prueba de nuevo.";
  }), guardado ? 0 : 250);
}
// como /search en Discord: las eras en el orden en que salieron (el del catálogo) y después los eventos
function puestoSubida(c) {
  if (puestoSubida.de !== catalogo || puestoSubida.n !== catalogo.length) {
    const m = new Map(), k = x => x[4] ? "ev|" + String(x[4]).toLowerCase() : String(x[1]).toLowerCase() + "|" + String(x[2]).toLowerCase();
    catalogo.forEach((x, i) => { const kk = k(x); if (!m.has(kk)) m.set(kk, (x[4] ? 1e6 : 0) + i); });
    puestoSubida.m = m; puestoSubida.k = k; puestoSubida.de = catalogo; puestoSubida.n = catalogo.length;
  }
  return puestoSubida.m.get(puestoSubida.k(c)) ?? 2e6;
}
function pintarBusqueda(irA) {
  pintarBusqueda.pag = typeof irA === "number" ? irA : 1; // al cambiar un filtro vuelve a la página 1
  if (busquedaServidor()) return pintarBusquedaSrv();
  if (SIN_DEMO && !enPrueba()) {
    const en = idioma === "en";
    if (!modoReal) { campo("cartas-bus").textContent = ""; campo("s-cuenta").textContent = en ? "Loading…" : "Cargando…"; return; }
  }
  pedirCopias();
  const posCop = new Map(copias.map((x, k) => [x, k]));
  const [idol, grupo, era, evento, rareza, copia, orden] = bFiltros.map(f => f.value.trim().toLowerCase());
  const lista = copias.filter(({ i, n }) => {
    const c = catalogo[i];
    return mismoIdol(c[0], idol) && coincide(c[1], grupo) && coincide(c[2], era) && coincide(c[4], evento) &&
      (!rareza || c[3] == rareza) && (!copia || n == copia);
  });
  // ordenar: la fecha sale de "Obtenida" del detalle; si empatan, por número de copia
  const fechas = new Map();
  const fecha = cp => {
    if (!fechas.has(cp)) fechas.set(cp, +datosCopia(datosCarta("cop:" + posCop.get(cp))).obtenida.split("/").reverse().join("") || 0);
    return fechas.get(cp);
  };
  const texto = (cp, k) => catalogo[cp.i][k] || catalogo[cp.i][4] || "";
  const cmp = {
    abc: (x, y) => ordenAbc(catalogo[x.i], catalogo[y.i], 4),
    subida: (x, y) => puestoSubida(catalogo[x.i]) - puestoSubida(catalogo[y.i]),
    new: (x, y) => fecha(y) - fecha(x), old: (x, y) => fecha(x) - fecha(y),
    rareza: (x, y) => catalogo[y.i][3] - catalogo[x.i][3], era: (x, y) => texto(x, 2).localeCompare(texto(y, 2)),
    idol: (x, y) => texto(x, 0).localeCompare(texto(y, 0)), grupo: (x, y) => texto(x, 1).localeCompare(texto(y, 1))
  }[orden];
  lista.sort((x, y) => (cmp ? cmp(x, y) : 0) || x.n - y.n || ordenAbc(catalogo[x.i], catalogo[y.i], 4));
  const totalPag = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  pintarBusqueda.pag = Math.min(totalPag, pintarBusqueda.pag);
  cambiarCuandoCarguen(campo("cartas-bus"), ...lista.slice((pintarBusqueda.pag - 1) * POR_PAGINA, pintarBusqueda.pag * POR_PAGINA).map(cp => {
    const { i, n, dueno, nft } = cp;
    const [nombre, , era, r, evento, a, b, img] = catalogo[i];
    const t = crearCarta({ nombre, r, a, b, img, nft, evento, ref: "cop:" + posCop.get(cp),
      lineas: `<small>${evento || era}</small>` +
        `<span class="dueno" role="link" tabindex="0" data-quien="${(cp.meta && cp.meta.duenoId) || (enPrueba() ? dueno : "")}" title="${tr("s_dueno", { u: dueno })}">${iconoDueno(dueno, cp.meta && cp.meta.duenoAvatar)}<span>${dueno}</span>${nft ? `<b title="${tr("d_nft_t")}">NFT</b>` : ""}</span>` });
    t.insertAdjacentHTML("afterbegin", `<span class="copia-n">#${n}</span>`);
    t.setAttribute("aria-label", `${tr("d_ver", { n: nombre })}, #${n}, ${tr("s_dueno", { u: dueno })}`);
    return t;
  }));
  armarPaginas(campo("pag-bus"), pintarBusqueda.pag, totalPag, pintarBusqueda);
  precargar(lista.slice(Math.max(0, pintarBusqueda.pag - 2) * POR_PAGINA, (pintarBusqueda.pag + 3) * POR_PAGINA).map(cp => [catalogo[cp.i][7], catalogo[cp.i][3]]));
  if (!lista.length) campo("cartas-bus").textContent = tr("sin_res");
  campo("s-cuenta").textContent = tr("x_de_y", { a: lista.length, b: copias.length });
}
const bFiltros = ["bIdol","bGrupo","bEra","bEvento","bRareza","bCopia","bOrden"].map(campo);
for (const f of bFiltros) f.addEventListener("input", pintarBusqueda);
campo("bLimpiar").addEventListener("click", () => {
  for (const f of bFiltros) f.value = f.tagName === "SELECT" ? f.options[0].value : "";
  pintarBusqueda();
});
pintarBusqueda();

// DETALLE DE LA CARTA: se abre al tocar una carta (inventario, Index o últimas cartas del perfil).
// CAMBIÁ ESTO: son datos de maqueta, después salen del bot.
const DEMO = { dueno: "usuario", obtenida: "01/01/2026", nivel: 1, monedas: 0, tickets: 0 };
const detalle = campo("detalle");
const visor = campo("det-visor");
const cajaCarta = campo("det-carta-box");
let vista = [];   // las cartas de la lista donde tocaste (para las flechas anterior / siguiente)
let pos = 0;
// la foto en calidad completa: las cartas que vienen adentro de la página son chicas, así que la grande se pide al bot
// la foto del detalle: del bot se pide en 800 de ancho (webp liviano), así llega mucho más rápido que el archivo original
const grandeApi = u => typeof API === "string" && u && u.startsWith(API + "/img/") && !u.includes("?") ? u + "?w=800" : u;
function fotoGrande(img) {
  if (img && esLocal(img)) { const k = MURO_FIJO.indexOf(img); return k >= 0 ? grandeApi(API + "/img/" + MURO_INFO[k][5]) : ""; }
  return grandeApi(img);
}
// apenas pasas el mouse (o apoyas el dedo) sobre una carta ya se empieza a bajar su foto grande: cuando la abres, ya está
const grandesPedidas = new Map();
function pedirGrande(u) {
  if (!u || esLocal(u)) return null;
  if (!grandesPedidas.has(u)) {
    const im = new Image(); im.decoding = "async"; im.src = u;
    grandesPedidas.set(u, im);
    if (grandesPedidas.size > 150) grandesPedidas.delete(grandesPedidas.keys().next().value);
  }
  return grandesPedidas.get(u);
}
for (const ev of ["pointerover", "pointerdown", "focusin"]) document.addEventListener(ev, e => {
  const t = e.target.closest && e.target.closest(".tile[data-ref]");
  if (!t || t.dataset.hdPedida) return;
  t.dataset.hdPedida = "1";
  try { const d = datosCarta(t.dataset.ref); pedirGrande(d && fotoGrande(d.img)); } catch {}
}, { passive: true });
function datosCarta(ref) {
  const [origen, n] = ref.split(":");
  if (origen === "mk") { // una carta en venta en el Mercado
    const x = mkLista[+n] || {};
    return { nombre: x.idol, grupo: x.grupo, era: x.era, rareza: x.rareza, copia: x.copia, a: x.a, b: x.b, img: x.img, evento: x.evento || "", nft: false, tuya: !!x.mia, dueno: x.vendedor || "?",
      clave: x.codigo, meta: { codigo: x.codigo, credito: x.credito, creditoId: x.creditoId }, base: x.id, mk: x };
  }
  if (origen === "srv") { // una copia de la Búsqueda que mandó el bot
    const x = copiasSrv[+n], [a, b] = coloresDe(x.id);
    return { nombre: x.idol, grupo: x.grupo, era: x.era, rareza: x.rareza, copia: x.copia, a, b, img: imgApi(x.img), evento: x.evento, nft: x.nft, tuya: !!x.tuya, dueno: x.dueno || "?", clave: x.codigo, meta: x, base: x.id };
  }
  if (origen === "cop") { // una copia de la Búsqueda: muestra su número, su dueño y si es NFT
    const cp = copias[+n], c = catalogo[cp.i];
    return { nombre: c[0], grupo: c[1], era: c[2], rareza: c[3], copia: cp.n, a: c[5], b: c[6], img: c[7], evento: c[4], nft: cp.nft, tuya: cp.dueno === "usuario" || !!cp.tuya, dueno: cp.dueno, clave: claveCat(c) + "|" + cp.n, meta: cp.meta, base: c[8] };
  }
  if (origen === "operf") { // una carta del perfil de otra persona
    const c = otroPerfil.cartas[+n];
    return { nombre: c[0], grupo: c[1], era: c[2], rareza: c[3], copia: c[4], a: c[5], b: c[6], img: c[7], evento: c[8] || "", nft: !!c[9], tuya: false, dueno: otroPerfil.nombre, clave: claveInv(c), meta: c[10], base: c[10] && c[10].id };
  }
  if (origen === "oinv") { // una carta del inventario de otra persona
    const c = otroInv.cartas[+n];
    return { nombre: c[0], grupo: c[1], era: c[2], rareza: c[3], copia: c[4], a: c[5], b: c[6], img: c[7], evento: c[8] || "", nft: !!c[9], tuya: false, dueno: otroInv.nombre, clave: claveInv(c), meta: c[10], base: c[10] && c[10].id };
  }
  if (origen === "inv") {
    const c = inventario[+n];
    return { nombre: c[0], grupo: c[1], era: c[2], rareza: c[3], copia: c[4], a: c[5], b: c[6], img: c[7], evento: c[8] || "", nft: !!c[9], tuya: true, clave: claveInv(c), meta: c[10], base: c[10] && c[10].id };
  }
  const c = catalogo[+n];
  const mia = inventario.find(x => claveInv(x) === claveCat(c));
  return { index: true, nombre: c[0], grupo: c[1], era: c[2], rareza: c[3], copia: mia && mia[4], a: c[5], b: c[6], img: c[7], evento: c[4], tuya: !!mia, nft: !!(mia && mia[9]), clave: claveCat(c), meta: mia && mia[10], base: c[8] };
}
// ID de maqueta, siempre el mismo para la misma carta (ej. COM3.4f2a)
function idCarta(d) {
  if (d.meta && d.meta.codigo) return d.meta.codigo; // código real del bot
  if (d.base) return d.base + ".";
  let h = 0;
  for (const ch of d.clave) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const sigla = (d.grupo.replace(/[^a-z0-9]/gi, "").slice(0, 2) + d.nombre[0] + d.rareza).toUpperCase();
  return `${sigla}.${h.toString(16).padStart(4, "0").slice(-4)}`;
}
// datos de cada copia (de ejemplo, siempre los mismos para la misma copia). CAMBIÁ ESTO por los datos reales del bot.
// el circulito del dueño: su foto de Discord si la hay, si no la inicial con un color
function iconoDueno(nombre, foto, id) {
  const yo = sesionDiscord();
  if (yo && id && String(id) === String(yo.id) && !enPrueba()) { const m = miFotoPropia(); if (m) return `<i style="--c:${colorDe(nombre)};background:url('${m}') center/cover, url('${fotoDiscordDe(yo)}') center/cover, var(--c);color:transparent" aria-hidden="true">${(nombre || "?")[0].toUpperCase()}</i>`; }
  foto = fotoHD(foto);
  // con id: primero la foto que la persona se puso en su perfil de la página; si no tiene, la de Discord abajo
  if (foto) anotarFoto(foto);
  const conocida = id && fotosVistas.get(String(id));
  const propia = id && /^\d{15,21}$/.test(String(id)) && !enPrueba() ? `url('${fotoChica(conocida || `${API}/api/foto/${id}?v=${Math.floor(Date.now() / 36e5)}`)}') center/cover, ` : "";
  const disc = foto && /^https:\/\/cdn\.discordapp\.com\//.test(foto) ? `url('${foto}') center/cover, ` : "";
  const f = propia || disc ? `;background:${propia}${disc}var(--c);color:transparent` : "";
  return `<i style="--c:${colorDe(nombre)}${f}" aria-hidden="true">${(nombre || "?")[0].toUpperCase()}</i>`;
}
function datosCopia(d) {
  if (d.meta) return { dueno: d.dueno || DEMO.dueno, nivel: 1, venta: !!d.meta.enVenta, bloq: false, // datos reales del bot
    obtenida: d.meta.obtenida ? new Date(d.meta.obtenida).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "—" };
  let h = 7;
  for (const ch of d.clave + "#" + d.copia) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const dia = String(1 + h % 28).padStart(2, "0"), mes = String(1 + (h >>> 5) % 12).padStart(2, "0"), anio = 2023 + (h >>> 9) % 4;
  return { dueno: d.dueno || DEMO.dueno, obtenida: `${dia}/${mes}/${anio}`, nivel: 1 + (h >>> 12) % 5,
    venta: !d.nft && (h >>> 15) % 4 === 0, bloq: (h >>> 18) % 5 === 0 };
}
function pintarDetalle() {
  const d = datosCarta(vista[pos].dataset.ref);
  campo("det-grupo").textContent = d.grupo;
  campo("det-nombre").textContent = d.nombre;
  campo("det-era").textContent = d.evento ? tr("d_evento", { x: d.evento }) : tr("d_era", { x: d.era });
  campo("det-chips").innerHTML = (d.tuya || d.dueno ? `<span class="chip">${tr("d_copia", { n: d.copia })}</span>` : `<span class="chip">${tr("d_te_falta")}</span>`) +
    `<span class="chip">${tr("d_rareza", { r: d.rareza })}</span>` +
    (d.nft && /^(cop|srv):/.test(vista[pos].dataset.ref) ? `<span class="chip nft-chip" aria-label="${tr("d_nft")}">NFT</span>` : "");
  const filas = [[tr("d_id"), idCarta(d)]];
  const desdePerfil = !!vista[pos].closest("#perfil"); // abierta desde un perfil: sin botones, sin "en venta" ni dueño
  const esMk = !!d.mk, en_ = idioma === "en";
  if (esMk) {
    filas.push([en_ ? "Price" : "Precio", mkCoin(d.mk.precio)]);
    filas.push([en_ ? "Seller" : "Vendedor", d.mk.mia ? (en_ ? "You" : "Tú") : `<a href="#perfil" class="dueno" data-quien="${apEsc(d.mk.vendedorId || (enPrueba() ? d.mk.vendedor : ""))}">${iconoDueno(d.mk.vendedor, d.mk.vendedorAvatar)}<span>${apEsc(d.mk.vendedor)}</span></a>`]);
    if (d.mk.desde) filas.push([en_ ? "Listed" : "Publicada", new Date(d.mk.desde).toLocaleDateString(en_ ? "en-GB" : "es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })]);
  }
  else if ((d.tuya || d.dueno) && desdePerfil) filas.push([tr("d_obt"), datosCopia(d).obtenida]);
  else if (d.tuya || d.dueno) {
    const x = datosCopia(d);
    filas.push([tr("d_obt"), x.obtenida],
      [tr("d_dueno"), `<a ${!d.tuya && idDueno(d, vista[pos].dataset.ref) ? `href="#inventario" data-quien="${idDueno(d, vista[pos].dataset.ref)}"` : `href="#perfil"`} class="dueno">${d.tuya && sesionDiscord() ? `<i style="--c:${colorDe(x.dueno)};background:${avatarDiscord(sesionDiscord()).replace(/"/g, "'")};background-size:cover;color:transparent" aria-hidden="true">${x.dueno[0].toUpperCase()}</i>` : iconoDueno(x.dueno, (d.meta && d.meta.duenoAvatar) || (vista[pos].dataset.ref.startsWith("oinv:") && otroInv && otroInv.avatar))}<span>${x.dueno}</span></a>`],
      [tr("d_venta"), tr(x.venta ? "d_si" : "d_no")]);
  }
  // quién hizo la carta: igual que el dueño (foto + nombre) y con click se abre su perfil
  const prueba = !SIN_DEMO && enPrueba() ? DUENOS[[...String(d.nombre)].reduce((h, ch) => h + ch.charCodeAt(0), 0) % DUENOS.length] : "";
  const idHecha = (d.meta && d.meta.creditoId) || HECHA.get(String(d.base || "").replace(/\.$/, "")) || "";
  const quien = idHecha && DISENADORES[idHecha];
  const credito = String((quien && quien.nombre) || (d.meta && d.meta.credito) || prueba).replace(/^@/, "");
  const creditoId = idHecha || prueba;
  if (credito && !enPrueba()) { const s0 = sesionDiscord(), qc = creditoId || credito; if (!(s0 && String(s0.id) === String(qc))) try { const pp = pedirPerfil(qc, true); if (pp) pp.catch(() => {}); } catch {} } // su perfil se pide ya, así al tocarlo abre al instante
  if (credito) filas.push([tr("d_hecha"), `<a href="${apEsc(urlPerfil(creditoId || credito))}" class="dueno creador" data-perfil="${apEsc(creditoId || credito)}">${iconoDueno(credito, (quien && quien.avatar) || (d.meta && d.meta.creditoAvatar), idHecha)}<span>${apEsc(credito)}</span></a>`]);
  campo("det-datos").innerHTML = filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  // en la Búsqueda no se vende; a las copias de otros (si no son NFT) se les puede enviar una oferta
  const ajena = !!d.dueno && !d.tuya, oferta = ajena && !d.nft;
  for (const b of detalle.querySelectorAll(".det-acciones button"))
    b.hidden = b.id === "det-oferta" ? !oferta : ajena || (!!d.dueno && b.dataset.i18n === "d_vender");
  campo("det-pie").hidden = desdePerfil || (!d.tuya && !oferta);
  // en el Mercado: solo "Agregar al carrito" (o "Quitar del mercado" si es tuya)
  campo("det-carrito").hidden = !esMk;
  if (esMk) {
    for (const b of detalle.querySelectorAll(".det-acciones button")) if (b.id !== "det-carrito") b.hidden = true;
    campo("det-pie").hidden = false;
    campo("det-carrito").textContent = d.mk.mia ? (en_ ? "Remove from market" : "Quitar del mercado") : mkEnCarro(d.mk.codigo) ? (en_ ? "✓ In your cart" : "✓ En tu carrito") : (en_ ? "Add to cart" : "Agregar al carrito");
  }
  // ★ agregar / sacar de tus favoritas: solo desde tu propio perfil (en el resto de la página no aparece)
  const fb = campo("det-fav");
  const enMiPerfil = location.hash === "#perfil" && !otroPerfil;
  fb.hidden = true; // las favoritas ahora se eligen en Editar perfil → Favoritas
  campo("det-aviso").textContent = "";
  if (d.index) { // Index: si la tienes + rareza o evento; abajo ID, cuándo conseguiste la primera y quién la hizo (sin botones)
    const laTengo = typeof otraIdx !== "undefined" && otraIdx ? !!(otraIdx.ids && otraIdx.ids.has(String(d.base))) : d.tuya;
    campo("det-chips").innerHTML = `<span class="chip">${laTengo ? tr("d_la_tenes") : tr("d_te_falta")}</span>` +
      `<span class="chip">${d.evento ? tr("d_evento", { x: d.evento }) : tr("d_rareza", { r: d.rareza })}</span>`;
    const filas = [[tr("d_id"), d.base ? d.base + "." : idCarta({ ...d, meta: null })]];
    if (laTengo && !(typeof otraIdx !== "undefined" && otraIdx)) {
      const k = d.clave, fechas = inventario.filter(x => claveInv(x) === k).map(x => x[10] && Number(x[10].obtenida)).filter(Boolean);
      if (fechas.length) filas.push([tr("d_primera"), new Date(Math.min(...fechas)).toLocaleDateString(idioma === "en" ? "en-GB" : "es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })]);
    }
    if (credito) filas.push([tr("d_hecha"), `<a href="${apEsc(urlPerfil(creditoId || credito))}" class="dueno creador" data-perfil="${apEsc(creditoId || credito)}">${iconoDueno(credito, (quien && quien.avatar) || (d.meta && d.meta.creditoAvatar), idHecha)}<span>${apEsc(credito)}</span></a>`]);
    campo("det-datos").innerHTML = filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    campo("det-pie").hidden = true; campo("det-fav").hidden = true;
    detalle.classList.add("mas"); pintarMas(); // los datos ya abiertos
  }
  // primero la foto chica (ya está bajada de la lista, aparece al toque) y cuando llega la grande, se cambia sola
  const arte = arteCarta(d.rareza, d.a, d.b, mini(d.img));
  cajaCarta.replaceChildren(arte);
  const hd = fotoGrande(d.img);
  if (hd && hd !== mini(d.img)) {
    // se carga aparte y recién ahí se cambia, así no traba la animación de apertura.
    // si la de 800 falla, se prueba de nuevo y después con la original: nunca queda la chica (borrosa)
    const poner = u => { if (arte.isConnected) { arte.style.setProperty("--img", `url("${rutaEntera(u)}")`); arte.style.backgroundImage = "var(--img)"; } };
    const cargar = (u, fresca) => new Promise((ok, mal) => {
      const im = (!fresca && pedirGrande(u)) || new Image();
      const listo = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im.src || u));
      if (im.complete && im.naturalWidth) return listo();
      im.addEventListener("load", listo, { once: true }); im.addEventListener("error", mal, { once: true });
      if (fresca || !im.src) im.src = u + (fresca ? (u.includes("?") ? "&" : "?") + "r=" + Date.now() % 1e6 : "");
      if (im.complete && !im.naturalWidth && im.src) mal();
    });
    const original = hd.replace(/[?&]w=800$/, "");
    cargar(hd).catch(() => cargar(hd, true)).catch(() => original !== hd ? cargar(original) : Promise.reject()).then(poner, () => {});
  }
  // de paso, adelanta las fotos grandes de la carta anterior y la siguiente
  for (const k of [pos - 1, pos + 1]) {
    const o = vista[k] && datosCarta(vista[k].dataset.ref);
    const f = o && fotoGrande(o.img);
    if (f) pedirGrande(f);
  }
  visor.classList.toggle("falta", !d.tuya && !d.dueno);
  campo("det-prev").disabled = pos === 0;
  campo("det-next").disabled = pos === vista.length - 1;
}
// celu: en el detalle se ven la copia y la rareza; "Mostrar más" abre el resto de los datos
function pintarMas() {
  const abierto = detalle.classList.contains("mas"), en = idioma === "en";
  campo("det-mas").setAttribute("aria-expanded", abierto);
  campo("det-mas").firstChild.textContent = abierto ? (en ? "Show less" : "Mostrar menos") : (en ? "Show more" : "Mostrar más");
}
campo("det-mas").addEventListener("click", () => { detalle.classList.toggle("mas"); pintarMas(); });
function abrirDetalle(tile) {
  const lista = tile.closest(".lista-cartas"); // una carta suelta (ej. tu favorita de la vitrina) se abre sola
  vista = lista ? [...lista.querySelectorAll(".tile[data-ref]")] : [tile];
  pos = vista.indexOf(tile);
  pintarDetalle();
  if (!detalle.open) { detalle.classList.toggle("mas", /^(idx:)?\d+$/.test(tile.dataset.ref || "")); pintarMas(); detalle.showModal(); } // en la Index los datos salen abiertos
}
function moverDetalle(paso) {
  const nuevo = pos + paso;
  if (nuevo < 0 || nuevo >= vista.length) return;
  pos = nuevo;
  pintarDetalle();
}
addEventListener("click", e => {
  const tile = e.target.closest(".tile[data-ref]");
  if (tile) abrirDetalle(tile);
});
addEventListener("keydown", e => {
  const tile = e.target.closest && e.target.closest(".tile[data-ref]");
  if (tile && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirDetalle(tile); }
  if (detalle.open && e.key === "ArrowLeft") moverDetalle(-1);
  if (detalle.open && e.key === "ArrowRight") moverDetalle(1);
});
campo("det-prev").addEventListener("click", () => moverDetalle(-1));
campo("det-next").addEventListener("click", () => moverDetalle(1));
campo("det-cerrar").addEventListener("click", () => detalle.close());
// el ID de Discord del dueño de una carta (para ir a su inventario)
function idDueno(d, ref) {
  if (d.meta && /^\d{15,21}$/.test(String(d.meta.duenoId || ""))) return String(d.meta.duenoId);
  if (ref && ref.startsWith("oinv:") && otroInv && /^\d{15,21}$/.test(String(otroInv.id))) return String(otroInv.id);
  return enPrueba() && d.dueno ? d.dueno : "";
}
// tocar a alguien (en el detalle o en la carta de la Búsqueda) te lleva a su inventario
// tocar al dueño de una carta (en la Búsqueda, el detalle…) te lleva a su PERFIL, con su nombre al instante
function irAlDueno(quien, el) {
  if (!quien) return;
  const s = sesionDiscord();
  if (detalle.open) detalle.close();
  if (s && String(s.id) === String(quien)) { if (location.hash !== "#perfil") location.hash = "#perfil"; if (otroPerfil) volverAMiPerfil(); return; }
  const nom = el ? String(el.textContent || "").replace(/NFT/g, "").trim().replace(/^@/, "") : "";
  if (nom && !perfilPista.has(String(quien))) perfilPista.set(String(quien), { usuario: nom });
  verOtroPerfil.t = Date.now(); perfilHashT = Date.now();
  if (location.hash !== "#perfil") location.hash = "#perfil";
  verOtroPerfil(quien);
}
// pasando el mouse (o apoyando el dedo) por alguien, su perfil ya se empieza a pedir
for (const ev of ["pointerover", "touchstart"]) document.addEventListener(ev, e => { const a = e.target.closest && e.target.closest('.dueno[data-quien]:not([data-quien=""])'); if (a && /^\d{15,21}$/.test(a.dataset.quien)) try { pedirPerfil(a.dataset.quien); } catch {} }, { passive: true });
document.addEventListener("click", e => {
  const a = e.target.closest('.dueno[data-quien]:not([data-quien=""])');
  if (!a) return;
  e.preventDefault(); e.stopPropagation();
  irAlDueno(a.dataset.quien, a);
}, true);
// "Hecha por": tocando al creador vas a su perfil
for (const ev of ["pointerover", "touchstart"]) document.addEventListener(ev, e => { const a = e.target.closest && e.target.closest("a.creador[data-perfil]"); if (a) pedirPerfil(a.dataset.perfil); }, { passive: true });
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a.creador[data-perfil]");
  if (!a) return;
  e.preventDefault(); e.stopPropagation();
  // si no sabemos su ID, se busca por su nombre
  const q = a.dataset.perfil || String(a.textContent || "").trim().replace(/^@/, ""), s = sesionDiscord();
  const mio = !q || (s && String(s.id) === String(q));
  // el perfil de quien hizo la carta se abre ya mismo con su nombre y su foto (nunca aparece el tuyo un segundo antes)
  if (!mio) {
    const dz = (typeof DISENADORES === "object" && DISENADORES[q]) || {};
    if (!perfilPista.has(String(q))) perfilPista.set(String(q), { usuario: String(dz.nombre || (/^\d+$/.test(q) ? "" : q)).trim().replace(/^@/, "") || " ", avatar: dz.avatar || null });
    verOtroPerfil.t = Date.now(); perfilHashT = Date.now();
  }
  const ir = () => {
    a.classList.remove("abriendo");
    if (!mio) { verOtroPerfil.t = Date.now(); perfilHashT = Date.now(); }
    if (detalle.open) detalle.close();
    if (location.hash !== "#perfil") location.hash = "#perfil";
    if (!mio) verOtroPerfil(q);
  };
  // si su perfil todavía no llegó, se espera un toque acá (con una ruedita en el link) y recién después se cambia de página:
  // así no hay pantallazo de un perfil vacío
  const k = String(q).replace(/^@/, "").toLowerCase(), m1 = perfilMemo.get(k), m2 = perfilMemo.get("~" + k);
  if (mio || enPrueba() || (m1 && m1.d) || (m2 && m2.d)) return ir();
  if (a.classList.contains("abriendo")) return;
  a.classList.add("abriendo");
  const p = pedirPerfil(q, true);
  Promise.race([p || Promise.resolve(), new Promise(res => setTimeout(res, 2500))]).catch(() => {}).then(ir);
}, true);
document.addEventListener("keydown", e => {
  const a = e.target.closest && e.target.closest('span.dueno[data-quien]:not([data-quien=""])');
  if (a && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); irAlDueno(a.dataset.quien, a); }
}, true);
detalle.addEventListener("click", e => { if (e.target.matches("#detalle, .det-cuerpo, .det-visor, .det-info") || e.target.closest("a")) detalle.close(); }); // tocar afuera (o el link del dueño) cierra
// ===== MERCADO: cartas que otras personas pusieron en venta; se pagan con Cowons =====
// con sesión: el bot manda las publicaciones (GET /api/mercado), compra (POST /api/mercado/comprar), publica (…/vender) y saca (…/quitar)
// en el modo prueba: publicaciones inventadas con el catálogo, y nada se guarda
const MK_TX = {
  titulo: ["Mercado", "Market"], sub: ["Compra cartas que otras personas pusieron en venta y paga con Cowons.", "Buy cards other people put up for sale and pay with Cowons."],
  v_t: ["¿Quieres vender tus cartas?", "Want to sell your cards?"], v_p: ["Elige cartas de tu inventario, ponles precio y publícalas.", "Pick cards from your inventory, set a price and list them."],
  v_t_pk: ["¿Quieres vender tus packs?", "Want to sell your packs?"], v_p_pk: ["Elige packs de tus ítems, ponles precio y publícalos.", "Pick packs from your items, set a price and list them."], vender_pk: ["Vender packs", "Sell packs"],
  v_elige_pk: ["Elige los packs que quieres vender", "Pick the packs you want to sell"],
  mias: ["Mis publicaciones", "My listings"], vender: ["Vender cartas", "Sell cards"], max: ["Precio máximo", "Max price"], max_ph: ["Sin límite", "No limit"],
  vend: ["Vendedor", "Seller"], vend_ph: ["Usuario o ID", "Username or ID"], orden: ["Ordenar por", "Sort by"],
  t_cat: ["Categoría", "Category"], t_todo: ["Todo", "Everything"], t_buscar: ["Buscar", "Search"], t_buscar_ph: ["Summer, TWICE…", "Summer, TWICE…"], t_moneda: ["Se paga con", "Paid with"], t_cualq: ["Cualquiera", "Any"], t_normal: ["Como en la tienda", "Shop order"], t_nombre: ["Nombre", "Name"],
  v_codigo: ["Código", "Code"], v_cat_ev: ["Pack de evento", "Event pack"], v_cat_al: ["Álbum", "Album"], v_buscar_pk: ["Nombre o código", "Name or code"],
  v_grupos: ["Grupos", "Groups"], v_eventos: ["Eventos", "Events"], v_rareza: ["Rareza", "Rarity"], v_old: ["Más antiguas", "Oldest"], v_rz: ["Rareza", "Rarity"], v_pagina: ["Seleccionar esta página", "Select this page"], v_quitar: ["Quitar selección", "Clear selection"],
  p_cat: ["Categoría de pack", "Pack category"], p_todos: ["Todos los packs", "All packs"], p_evento: ["Packs de evento", "Event packs"], p_album: ["Álbumes", "Albums"], p_pack: ["Pack", "Pack"], p_cualq: ["Cualquier pack", "Any pack"],
  o_barato: ["Precio más bajo", "Lowest price"], o_caro: ["Precio más alto", "Highest price"], o_new: ["Más recientes", "Newest"], o_copia: ["Número de copia", "Copy number"], o_idol: ["Idol", "Idol"],
  faltan: ["Solo las que me faltan", "Only cards I'm missing"], carro: ["Carrito", "Cart"], total: ["Total", "Total"], tienes: ["Tienes", "You have"],
  comprar: ["Comprar", "Buy"], vaciar: ["Vaciar carrito", "Empty cart"], nota: ["Antes de comprar se revisa que cada carta siga en venta y al mismo precio.", "Before buying we check every card is still for sale at the same price."],
  v_elige: ["Elige las cartas que quieres vender", "Pick the cards you want to sell"], v_buscar: ["Buscar idol, grupo o era", "Search idol, group or era"],
  v_precio: ["Precio para todas", "Price for all"], atras: ["Atrás", "Back"], v_precios: ["Pon tus precios", "Set your prices"], v_aplicar: ["Aplicar", "Apply"],
  t_cartas: ["Cartas", "Cards"], t_customs: ["Customs", "Customs"], t_packs: ["Packs", "Packs"], t_tienda: ["Tienda", "Shop"],
  albumes: ["Álbumes", "Albums"], albumes_p: ["Packs de era exclusivos. Se pagan con Tinkets.", "Exclusive era packs. Paid with Tinkets."], packs_t: ["Packs", "Packs"]
};
const mkTx = k => (MK_TX[k] || ["", ""])[idioma === "en" ? 1 : 0];
function textosMk() {
  for (const el of document.querySelectorAll("[data-mk]")) el.textContent = mkTx(el.dataset.mk);
  for (const el of document.querySelectorAll("[data-mk-ph]")) el.placeholder = mkTx(el.dataset.mkPh);
  campo("mk-carro-b").setAttribute("aria-label", mkTx("carro"));
  campo("mk-saldo-i").src = ICO_COWONS; campo("mk-saldo-ti").src = ICO_TINKETS;
  if (typeof mkLlenarPacks === "function") try { mkLlenarPacks(); } catch {}
}
// pestañas: cartas, customs, packs (que vende la gente) y la tienda (packs y álbumes del bot)
var mkTipo = "cartas";
campo("mk-tabs").addEventListener("click", e => {
  const b = e.target.closest("[data-mkt]"); if (!b || b.dataset.mkt === mkTipo) return;
  mkTipo = b.dataset.mkt;
  for (const x of campo("mk-tabs").children) x.setAttribute("aria-selected", x === b);
  campo("mercado").classList.toggle("mk-t-packs", mkTipo === "packs");
  campo("mercado").classList.toggle("mk-t-tienda", mkTipo === "tienda");
  for (const o of campo("mOrden").querySelectorAll(".mk-no-pack-op")) o.hidden = mkTipo === "packs";
  { const pk = mkTipo === "packs" ? "_pk" : ""; campo("mk-vende-t").dataset.mk = "v_t" + pk; campo("mk-vende-p").dataset.mk = "v_p" + pk; campo("mk-vender-b").dataset.mk = "vender" + pk;
    for (const id of ["mk-vende-t", "mk-vende-p", "mk-vender-b"]) campo(id).textContent = mkTx(campo(id).dataset.mk); }
  if (mkTipo === "packs" && campo("mOrden").selectedOptions[0] && campo("mOrden").selectedOptions[0].hidden) campo("mOrden").value = "barato";
  if (mkTipo === "packs") mkLlenarPacks();
  campo("mk-tienda").hidden = mkTipo !== "tienda"; campo("mk-inv").hidden = mkTipo === "tienda";
  // lo que había (cartas o packs) se saca enseguida, así no queda a la vista mientras llega lo nuevo
  { const c = campo("cartas-mk"); c._tok = (c._tok || 0) + 1; c.classList.remove("esperando-fotos"); c.replaceChildren(); campo("pag-mk").hidden = true; }
  if (mkTipo === "tienda") pintarTienda(); else pintarMercado(1);
});
var mkLista = [], mkDemo = null, mkSoloMias = false;
const mkReal = () => typeof modoReal !== "undefined" && modoReal && !enPrueba();
const mkHash = s => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const mkCoin = n => `<span class="mk-precio"><img src="${ICO_COWONS}" alt="Cowons">${fmtNum(n)}</span>`;
function mkMiasPrueba() { try { return JSON.parse(localStorage.getItem("mk_mias_prueba") || "[]"); } catch { return []; } }
function mkGuardarMiasPrueba(l) { try { localStorage.setItem("mk_mias_prueba", JSON.stringify(l.slice(-200))); } catch {} }
// publicaciones de prueba (siempre las mismas): cartas del catálogo con precio según la rareza
function mkPrueba() {
  if (mkDemo) return mkDemo;
  const base = [0, 250, 700, 1800], hoy = Date.now(), lista = [];
  const n = Math.min(160, catalogo.length * 3);
  for (let k = 0; k < n; k++) {
    const h = mkHash("mk" + k), i = h % catalogo.length, c = catalogo[i];
    if (!c || !c[3]) continue;
    const precio = Math.max(10, Math.round(base[c[3]] * (0.6 + (h % 97) / 60) / 10) * 10);
    lista.push({ codigo: (c[8] || "DEMO" + i) + "." + (h % 65536).toString(16), id: c[8] || "", idol: c[0], grupo: c[1], era: c[2], evento: c[4] || "", rareza: c[3],
      copia: 1 + (h >>> 7) % 60, img: c[7], a: c[5], b: c[6], precio, vendedor: DUENOS[(h >>> 3) % DUENOS.length], vendedorId: "", desde: hoy - (h % 2592000) * 1000, clave: claveCat(c) });
  }
  mkDemo = lista;
  return lista;
}
function mkPacksPrueba() { return [...mkPacksPrueba0(), ...mkPacksMiosPrueba().map(x => ({ codigo: x.codigo, pack: true, tipo: x.tipo, nombre: mkNombrePack(x.tipo), idol: mkNombrePack(x.tipo), img: mkFotoPack(x.tipo), precio: x.precio, vendedor: (sesionDiscord() && sesionDiscord().usuario) || "tú", mia: true, desde: x.desde }))]; }
function mkPacksPrueba0() {
  const l = [["easter", "Easter Pack", "1488385813724008548"], ["summer", "Summer Pack", "1538267633374462042"], ["birthday", "Birthday Pack", "1483604472726028532"], ["plushie", "Plushie Pack", "1501042869853749520"]];
  return l.map(([tipo, nombre, emo], k) => ({ codigo: "PK" + k + ".demo", pack: true, tipo, nombre, idol: nombre, img: `https://cdn.discordapp.com/emojis/${emo}.webp?size=128&quality=lossless`, precio: 400 + k * 150, vendedor: DUENOS[k % DUENOS.length], vendedorId: "", desde: Date.now() - k * 864e5, copia: "" }));
}
function mkTodasPrueba() { const yo = (sesionDiscord() && sesionDiscord().usuario) || "usuario"; return [...mkMiasPrueba().map(x => ({ ...x, mia: true, vendedor: yo })), ...mkPrueba()]; }
// los packs que se pueden vender (los mismos nombres que usa el bot)
const MK_PACKS = [
  ["birthday", "Birthday Pack", "evento"], ["easter", "Easter Pack", "evento"], ["booster", "Booster Pack", "evento"], ["plushie", "Plushie Pack", "evento"],
  ["pride", "Pride Pack", "evento"], ["worldcup", "World Cup Pack", "evento"], ["summer", "Summer Pack", "evento"],
  ["ive_wave", "IVE — WAVE", "album"], ["aespa_lemonade", "aespa — LEMONADE", "album"], ["lesserafim_hot", "LE SSERAFIM — HOT", "album"], ["katseye_wild", "KATSEYE — WILD", "album"],
  ["h2h_lemontang", "Hearts2Hearts — Lemon Tang", "album"], ["bts_arirang", "BTS — ARIRANG", "album"], ["nct127_2baddies", "NCT127 — 2 Baddies", "album"], ["txt_bluehour", "TXT — Blue Hour", "album"],
  ["enhypen_tsv", "ENHYPEN — THE SIN : VANISH", "album"], ["seventeen_fml", "SEVENTEEN — FML", "album"],
  ["lngshot_sc", "LNGSHOT — SHOT CALLERS", "album"], ["team_wof", "&TEAM — We On Fire", "album"], ["p1h_unique", "P1Harmony — UNIQUE", "album"], ["ateez_ghp5", "ATEEZ — Golden Hour Part.5", "album"],
  ["adp_adp", "ALLDAY PROJECT — ALLDAY PROJECT", "album"], ["kard_re", "KARD — RE:", "album"], ["stayc_2love", "STAYC — 2:LOVE", "album"], ["rv_queendom", "Red Velvet — Queendom", "album"],
  ["twice_tif", "TWICE — THIS IS FOR", "album"], ["itzy_motto", "ITZY — MOTTO", "album"],
];
const mkCatPack = k => { const p = MK_PACKS.find(x => x[0] === k); return p ? p[2] : "evento"; };
function mkLlenarPacks() {
  const sel = campo("mPack"), cat = campo("mPCat").value, antes = sel.value;
  sel.innerHTML = `<option value="">${apEsc(mkTx("p_cualq"))}</option>` + MK_PACKS.filter(p => !cat || p[2] === cat).map(p => `<option value="${p[0]}">${apEsc(p[1])}</option>`).join("");
  sel.value = [...sel.options].some(o => o.value === antes) ? antes : "";
}
const mkF = ["mIdol", "mGrupo", "mEra", "mEvento", "mRareza", "mMax", "mVend", "mOrden"].map(campo);
function pintarMercado(irA) {
  pintarMercado.pag = typeof irA === "number" ? irA : 1;
  mkSaldo();
  campo("mk-mias").setAttribute("aria-pressed", mkSoloMias);
  if (mkReal()) return pintarMercadoSrv();
  const en = idioma === "en";
  if (SIN_DEMO && !enPrueba()) {
    campo("cartas-mk").textContent = ""; campo("pag-mk").hidden = true;
    campo("mk-cuenta").textContent = sesionDiscord() ? (en ? "Loading…" : "Cargando…") : (en ? "Log in with Discord to see the market." : "Inicia sesión con Discord para ver el mercado.");
    return;
  }
  const [idol, grupo, era, evento, rareza, max, vend, orden] = mkF.map(f => f.value.trim().toLowerCase());
  const faltan = campo("mFaltan").checked, tengo = faltan ? new Set(inventario.map(claveInv)) : null;
  const lista = (mkTipo === "packs" ? mkPacksPrueba() : mkTipo === "customs" ? [] : mkTodasPrueba()).filter(x => x.pack ? (!campo("mPCat").value || mkCatPack(x.tipo) === campo("mPCat").value) && (!campo("mPack").value || x.tipo === campo("mPack").value) && (!max || x.precio <= +max) && (!vend || String(x.vendedor).toLowerCase().includes(vend.replace(/^@/, ""))) && (!mkSoloMias || x.mia) : mismoIdol(x.idol, idol) && coincide(x.grupo, grupo) && coincide(x.era, era) && coincide(x.evento, evento) &&
    (!rareza || x.rareza == rareza) && (!max || x.precio <= +max) && (!vend || String(x.vendedor).toLowerCase().includes(vend.replace(/^@/, ""))) &&
    (!mkSoloMias || x.mia) && (!tengo || !tengo.has(x.clave)));
  const cmp = { barato: (a, b) => a.precio - b.precio, caro: (a, b) => b.precio - a.precio, new: (a, b) => b.desde - a.desde, copia: (a, b) => a.copia - b.copia, idol: (a, b) => a.idol.localeCompare(b.idol) }[orden] || ((a, b) => a.precio - b.precio);
  lista.sort((a, b) => cmp(a, b) || a.copia - b.copia);
  const totalPag = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  pintarMercado.pag = Math.min(totalPag, pintarMercado.pag);
  mostrarMk({ items: lista.slice((pintarMercado.pag - 1) * POR_PAGINA, pintarMercado.pag * POR_PAGINA), total: lista.length, porPagina: POR_PAGINA });
}
const cacheMk = new Map();
// la última página que viste queda guardada: al volver al market aparece al toque y se actualiza de fondo
try { const g = JSON.parse(localStorage.getItem("mk_cache") || "null"); if (g && Array.isArray(g) && !enPrueba()) for (const [k, v] of g) if (v && v.r && Date.now() - v.t < 864e5) cacheMk.set(k, { r: v.r, t: 0 }); } catch {}
function mkGuardarCache() { clearTimeout(mkGuardarCache.t); mkGuardarCache.t = setTimeout(() => { try { localStorage.setItem("mk_cache", JSON.stringify([...cacheMk].slice(-6).map(([k, v]) => [k, { r: { ...v.r, coins: undefined }, t: v.t }]))); } catch {} }, 500); }
function mkPregunta() {
  const [idol, grupo, era, evento, rareza, max, vend, orden] = mkF.map(f => f.value.trim());
  return new URLSearchParams({ idol, grupo, era, evento, rareza, max, vendedor: vend, orden, faltan: campo("mFaltan").checked ? 1 : "", mias: mkSoloMias ? 1 : "", tipo: mkTipo, cat: mkTipo === "packs" ? campo("mPCat").value : "", pack: mkTipo === "packs" ? campo("mPack").value : "", pag: pintarMercado.pag || 1 });
}
// apenas entras a la página (con sesión) el market se baja de fondo, con sus fotos, así cuando vas ya está
function mkPrecargar() {
  if (!mkReal() || mkPrecargar.hecho || location.hash === "#mercado") return;
  mkPrecargar.hecho = true;
  const q = mkPregunta(), clave = q.toString();
  if (cacheMk.has(clave) && cacheMk.get(clave).t) return;
  api("/api/mercado?" + q, true).then(r => {
    if (cacheMk.has(clave) && cacheMk.get(clave).t) return;
    cacheMk.set(clave, { r, t: Date.now() }); mkGuardarCache();
    precargar((r.items || []).filter(x => !x.pack && x.img).map(x => [imgApi(x.img) || x.img, x.rareza]));
  }).catch(() => { mkPrecargar.hecho = false; });
}
function pintarMercadoSrv() {
  const q = mkPregunta();
  const clave = q.toString(), n = (pintarMercadoSrv.n || 0) + 1, en = idioma === "en";
  pintarMercadoSrv.n = n;
  const g = cacheMk.get(clave);
  if (g) { mostrarMk(g.r); if (Date.now() - g.t < 30e3) return; }
  else campo("mk-cuenta").textContent = en ? "Searching…" : "Buscando…";
  clearTimeout(pintarMercadoSrv.t);
  pintarMercadoSrv.t = setTimeout(() => api("/api/mercado?" + q, true).then(r => {
    if (n !== pintarMercadoSrv.n) return;
    cacheMk.delete(clave); cacheMk.set(clave, { r, t: Date.now() }); if (cacheMk.size > 40) cacheMk.delete(cacheMk.keys().next().value); mkGuardarCache();
    if (typeof r.coins === "number") { DEMO.monedas = r.coins; mkSaldo(); }
    mostrarMk(r);
  }).catch(e => {
    if (n !== pintarMercadoSrv.n) return;
    if (g) return;
    campo("cartas-mk").textContent = ""; campo("pag-mk").hidden = true;
    campo("mk-cuenta").textContent = /404/.test(String(e && e.message))
      ? (en ? "The market isn't connected to the bot yet. Coming very soon 👀" : "El mercado todavía no está conectado con el bot. ¡Muy pronto! 👀")
      : (en ? "The bot didn't answer. Try again." : "El bot no respondió. Prueba de nuevo.");
  }), g || !pintarMercadoSrv.escribiendo ? 0 : 200);
  pintarMercadoSrv.escribiendo = false;
}
function mostrarMk(r) {
  const en = idioma === "en";
  mkLista = (r.items || []).map(x => {
    if (x.a) return x;
    const [a, b] = coloresDe(x.id || x.codigo);
    return { ...x, a, b, img: x.pack ? x.img : (imgApi(x.img) || x.img) };
  });
  const carro = new Set(mkCarro().map(x => x.codigo));
  cambiarCuandoCarguen(campo("cartas-mk"), ...mkLista.map((x, k) => {
    if (x.pack) { // un pack que vende alguien: su foto, el nombre, el precio y quién lo vende
      const t = document.createElement("div");
      t.className = "mk-pack" + (x.mia ? " mk-mia" : "");
      const alb = esAlbumTipo(x.tipo), partes = String(x.nombre || "").replace(/\s+Album$/i, "").split(/\s+[—–-]\s+/);
      t.className += alb && fotoAlbum(x.tipo) ? " tc-alb" : "";
      t.style.setProperty("--tc", colorPack(x.tipo, x.nombre));
      t.innerHTML = `<div class="tc-foto"><img class="mk-t-f" onerror="this.style.visibility='hidden'" src="${apEsc(fotoAlbum(x.tipo) || x.img || "")}" alt="" loading="lazy"></div>` +
        `<div class="tc-info"><small>${apEsc(partes.length > 1 ? partes[0] : (alb ? (en ? "Album" : "Álbum") : "Pack"))}</small><b>${apEsc(partes.length > 1 ? partes.slice(1).join(" — ") : x.nombre)}</b></div>` +
        `<div class="mk-pf">${mkCoin(x.precio)}<span class="mk-cp">${apEsc(x.codigo)}</span><button type="button" class="mk-mas${carro.has(x.codigo) ? " en" : ""}" data-mk-k="${k}" aria-label="${en ? "Add to cart" : "Agregar al carrito"}"${x.mia ? " hidden" : ""}>${carro.has(x.codigo) ? MK_ICO_OK : MK_ICO_MAS}</button></div>` +
        (x.mia ? `<button type="button" class="mk-sec" data-mk-quitar-p="${k}" style="height:34px">${en ? "Remove" : "Quitar"}</button>` : `<span class="dueno" role="link" tabindex="0" data-quien="${apEsc(x.vendedorId || "")}">${iconoDueno(x.vendedor, x.vendedorAvatar)}<span>${apEsc(x.vendedor)}</span></span>`) +
        "";
      return t;
    }
    // abajo de la carta: nombre y precio en la primera fila; grupo · era y quién la vende en la segunda
    const ge = [x.grupo, x.evento || x.era].filter(Boolean).map(apEsc).join(" · ");
    const t = crearCarta({ nombre: x.idol, r: x.rareza, a: x.a, b: x.b, img: x.img, evento: x.evento, ref: "mk:" + k,
      lineas: `${mkCoin(x.precio)}<small class="mk-ge" title="${ge}">${ge}</small>` + (x.mia ? `<span class="mk-tuya">${en ? "Yours" : "Tuya"}</span>`
        : `<span class="dueno" role="link" tabindex="0" data-quien="${apEsc(x.vendedorId || (enPrueba() ? x.vendedor : ""))}" title="${apEsc(x.vendedor)}">${iconoDueno(x.vendedor, x.vendedorAvatar)}<span>${apEsc(x.vendedor)}</span></span>`) });
    t.classList.add("mk-c2");
    { const pie = t.querySelector(".pie"); if (pie) { const r1 = document.createElement("div"), r2 = document.createElement("div"); r1.className = "mk-r1"; r2.className = "mk-r2";
      r1.append(...[pie.querySelector(":scope>.fila"), pie.querySelector(":scope>.mk-precio")].filter(Boolean));
      r2.append(...[pie.querySelector(":scope>.mk-ge"), pie.querySelector(":scope>.dueno, :scope>.mk-tuya")].filter(Boolean));
      pie.prepend(r1, r2); } }
    // el número de copia y el botón + van arriba de la foto, en las esquinas
    const art = t.querySelector(".carta");
    if (art) {
      if (x.copia != null && x.copia !== "") art.insertAdjacentHTML("beforeend", `<span class="mk-cp2">#${apEsc(x.copia)}</span>`);
      if (!x.mia) art.insertAdjacentHTML("beforeend", `<button type="button" class="mk-mas mk-mas2${carro.has(x.codigo) ? " en" : ""}" data-mk-k="${k}" aria-label="${carro.has(x.codigo) ? (en ? "Remove from cart" : "Quitar del carrito") : (en ? "Add to cart" : "Agregar al carrito")}">${carro.has(x.codigo) ? MK_ICO_OK : MK_ICO_MAS}</button>`);
    }
    t.classList.toggle("mk-mia", !!x.mia);
    t.setAttribute("aria-label", `${x.idol}, #${x.copia}, ${fmtNum(x.precio)} Cowons`);
    return t;
  }));
  if (!mkLista.length) campo("cartas-mk").textContent = mkSoloMias ? (en ? "You have nothing for sale right now." : "No tienes nada en venta por ahora.") : tr("sin_res");
  const uno = (r.total || 0) === 1;
  campo("mk-cuenta").textContent = fmtNum(r.total || 0) + (mkTipo === "packs" ? (en ? (uno ? " pack for sale" : " packs for sale") : (uno ? " pack en venta" : " packs en venta")) : mkTipo === "customs" ? (en ? " customs for sale" : " customs en venta") : (en ? (uno ? " card for sale" : " cards for sale") : (uno ? " carta en venta" : " cartas en venta")));
  const totalPag = Math.max(1, Math.ceil((r.total || 0) / (r.porPagina || POR_PAGINA)));
  armarPaginas(campo("pag-mk"), Math.min(totalPag, pintarMercado.pag || 1), totalPag, pintarMercado);
}
const MK_ICO_MAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const MK_ICO_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function mkSaldo() { campo("mk-saldo-n").textContent = fmtNum(rgMonedas()); campo("mk-saldo-t").textContent = fmtNum(DEMO.tickets || 0); }
// CARRITO (queda guardado en este dispositivo)
function mkCarro() { try { return JSON.parse(localStorage.getItem("mk_carro") || "[]"); } catch { return []; } }
function mkGuardarCarro(l) { try { localStorage.setItem("mk_carro", JSON.stringify(l.slice(0, 50))); } catch {} pintarCarroN(); }
function mkEnCarro(cod) { return mkCarro().some(x => x.codigo === cod); }
function mkAlternar(x) {
  if (!x || x.mia) return;
  const l = mkCarro(), i = l.findIndex(y => y.codigo === x.codigo);
  if (i >= 0) l.splice(i, 1); else l.push({ pack: !!x.pack, nombre: x.nombre, codigo: x.codigo, id: x.id, idol: x.idol, grupo: x.grupo, era: x.era, evento: x.evento, rareza: x.rareza, copia: x.copia, img: x.img, precio: x.precio, vendedor: x.vendedor, vendedorId: x.vendedorId || "" });
  mkGuardarCarro(l);
}
function pintarCarroN() {
  const l = mkCarro(), set = new Set(l.map(x => x.codigo)), en = idioma === "en";
  const b = campo("mk-carro-n"); b.textContent = l.length; b.dataset.n = l.length;
  for (const bt of document.querySelectorAll("#cartas-mk .mk-mas")) {
    if (bt.hidden) continue;
    const x = mkLista[+bt.dataset.mkK], si = !!x && set.has(x.codigo);
    bt.classList.toggle("en", si); bt.innerHTML = si ? MK_ICO_OK : MK_ICO_MAS;
    bt.setAttribute("aria-label", si ? (en ? "Remove from cart" : "Quitar del carrito") : (en ? "Add to cart" : "Agregar al carrito"));
  }
  if (campo("mk-carro").open) pintarCarro();
}
function pintarCarro() {
  const l = mkCarro(), en = idioma === "en", total = l.reduce((s, x) => s + (+x.precio || 0), 0), tengo = rgMonedas();
  campo("mk-carro-lista").innerHTML = l.length ? l.map((x, k) => `<div class="mk-item"><i style="background-image:url('${String(mini(x.img) || "").replace(/'/g, "%27")}')"></i><div><b>${apEsc(x.idol || x.nombre || "")}${x.copia ? " #" + x.copia : ""}</b><small>${apEsc(x.evento || x.era || x.grupo || "")} · ${apEsc(x.vendedor || "")}</small></div>${mkCoin(x.precio)}<button type="button" data-mk-quitar="${k}" aria-label="${en ? "Remove" : "Quitar"}">✕</button></div>`).join("")
    : `<p class="mk-vacio">${en ? "Your cart is empty. Tap + on a card to add it." : "Tu carrito está vacío. Toca + en una carta para agregarla."}</p>`;
  campo("mk-total").innerHTML = `<img src="${ICO_COWONS}" alt="Cowons">${fmtNum(total)}`;
  campo("mk-tienes").innerHTML = `<img src="${ICO_COWONS}" alt="Cowons" width="15" height="17">${fmtNum(tengo)}`;
  campo("mk-tienes").parentNode.classList.toggle("falta", total > tengo);
  const b = campo("mk-comprar");
  b.disabled = !l.length || total > tengo || !!pintarCarro.comprando;
  b.textContent = pintarCarro.comprando ? (en ? "Buying…" : "Comprando…") : total > tengo ? (en ? "Not enough Cowons" : "No te alcanzan los Cowons") : l.length ? `${mkTx("comprar")} (${l.length})` : mkTx("comprar");
  campo("mk-vaciar").hidden = !l.length;
}
function abrirCarro() { campo("mk-carro-msg").textContent = ""; campo("mk-carro-msg").className = "mk-msg"; pintarCarro(); campo("mk-carro").showModal(); }
async function mkComprar() {
  const l = mkCarro(), en = idioma === "en", msg = campo("mk-carro-msg");
  const total = l.reduce((s, x) => s + (+x.precio || 0), 0);
  if (!l.length || total > rgMonedas()) return;
  msg.className = "mk-msg"; msg.textContent = "";
  if (!mkReal()) {
    if (SIN_DEMO && !enPrueba()) { msg.className = "mk-msg mal"; msg.textContent = en ? "Log in with Discord to buy." : "Inicia sesión con Discord para comprar."; return; }
    DEMO.monedas = rgMonedas() - total;
    const fuera = new Set(l.map(x => x.codigo));
    mkDemo = mkPrueba().filter(x => !fuera.has(x.codigo));
    mkGuardarCarro([]);
    msg.className = "mk-msg ok"; msg.textContent = en ? `Done! You bought ${l.length} card(s). (This is a test: nothing was saved.)` : `¡Listo! Compraste ${l.length} carta(s). (Es una prueba: no se guardó nada).`;
    pintarCarro(); pintarMercado(pintarMercado.pag); try { pintarRecientes(); } catch {}
    return;
  }
  pintarCarro.comprando = true; pintarCarro();
  try {
    const r = await apPost("/api/mercado/comprar", { cartas: l.map(x => ({ codigo: x.codigo, precio: x.precio })), total });
    const ok = new Set((r.compradas || []).map(String)), mal = r.fallaron || [];
    if (typeof r.coins === "number") DEMO.monedas = r.coins;
    mkGuardarCarro(mkCarro().filter(x => !ok.has(x.codigo) && !mal.some(m => m.codigo === x.codigo && m.sacar)));
    cacheMk.clear(); try { localStorage.removeItem("mk_cache"); } catch {}
    msg.className = "mk-msg " + (ok.size ? "ok" : "mal");
    msg.textContent = (ok.size ? (en ? `Done! You bought ${ok.size} card(s). They're in your inventory now.` : `¡Listo! Compraste ${ok.size} carta(s). Ya están en tu inventario.`) : "") +
      (mal.length ? (ok.size ? " " : "") + (en ? `${mal.length} couldn't be bought: ` : `${mal.length} no se pudo comprar: `) + mal.map(m => m.motivo || m.codigo).slice(0, 3).join(" · ") : "");
    try { cargarYo(true); } catch {}
    pintarMercado(pintarMercado.pag);
  } catch (e) {
    msg.className = "mk-msg mal";
    msg.textContent = e && e.status === 404 ? (en ? "The market isn't connected to the bot yet." : "El mercado todavía no está conectado con el bot.") : (e && e.message) || (en ? "Something went wrong. Try again." : "Algo salió mal. Prueba de nuevo.");
  } finally { pintarCarro.comprando = false; pintarCarro(); mkSaldo(); }
}
// VENDER: eliges cartas de tu inventario y les pones precio
const mkSel = new Map(); // codigo → { c, precio }
var mkPaso = 1; // 1: elegir cartas · 2: ponerles precio (una por una, con el valor de mercado de cada una)
const mkValores = new Map(); // id de la carta → { min, n } (la más barata en venta y cuántas hay)
async function mkTraerValores(ids) {
  const faltan = [...new Set(ids)].filter(id => id && !mkValores.has(id));
  if (!faltan.length) return;
  if (!mkReal()) {
    for (const id of faltan) { const l = id.startsWith("pack:") ? mkPacksPrueba().filter(x => !x.mia && "pack:" + x.tipo === id) : mkTodasPrueba().filter(x => !x.mia && (x.id === id || x.clave === id)); mkValores.set(id, l.length ? { min: Math.min(...l.map(x => x.precio)), n: l.length } : { min: 0, n: 0 }); }
    return;
  }
  try { const r = await api("/api/mercado/precios?ids=" + encodeURIComponent(faltan.slice(0, 100).join(",")), true); for (const id of faltan) mkValores.set(id, (r.precios || {})[id] || { min: 0, n: 0 }); }
  catch { for (const id of faltan) mkValores.set(id, { min: 0, n: 0, error: true }); }
}
const mkIdDe = c => c && c.pk ? "pack:" + c.pk.tipo : (c[10] && c[10].id) || claveInv(c);
// VENDER PACKS: en la pestaña Packs, el botón vende tus packs en vez de cartas
var mkVPacks = false;
const MK_PACKS_DEMO = [["easter", "a1B2"], ["easter", "c3D4"], ["summer", "e5F6"], ["plushie", "g7H8"], ["birthday", "i9J0"]].map(([tipo, k]) => ({ codigo: tipo + "." + k, tipo }));
function mkMisPacks() { const l = rgPacks(); return l.length || mkReal() ? l : MK_PACKS_DEMO; }
const mkNombrePack = t => { const p = MK_PACKS.find(x => x[0] === t); return p ? p[1] : infoPack(t).nombre; };
const mkFotoPack = t => infoPack(t).foto || "";
function mkPacksMiosPrueba() { try { return JSON.parse(localStorage.getItem("mk_packs_prueba") || "[]"); } catch { return []; } }
async function irPaso(n, dejarMsg) {
  mkPaso = n;
  const dos = n === 2;
  for (const id of ["mk-v-grid"]) campo(id).hidden = dos;
  document.querySelector("#mk-vender .mk-v-barra").hidden = dos; campo("mk-v-pie1").hidden = dos;
  campo("mk-v-sel").hidden = !dos; campo("mk-v-precio").hidden = !dos; campo("mk-v-atras").hidden = !dos;
  campo("mk-vender-t").textContent = mkTx(dos ? "v_precios" : mkVPacks ? "v_elige_pk" : "v_elige");
  if (!dejarMsg) campo("mk-v-msg").textContent = "";
  if (dos) {
    campo("mk-v-sel").innerHTML = `<p class="mk-vacio">${idioma === "en" ? "Checking market prices…" : "Mirando los precios del mercado…"}</p>`;
    await mkTraerValores([...mkSel.values()].map(s => mkIdDe(s.c)));
    for (const s of mkSel.values()) { const v = mkValores.get(mkIdDe(s.c)); if (!s.precio && v && v.min) s.precio = String(v.min); }
  } else pintarVender();
  pintarSelVender();
}
const mkCodigo = c => (c[10] && c[10].codigo) || claveInv(c) + "|" + c[4];
function mkPuedeVender(c) { return !(c[10] && c[10].custom) && !(c[10] && c[10].enVenta) && !mkMiasPrueba().some(x => x.codigo === mkCodigo(c)); }
function abrirVender(pre) {
  const en = idioma === "en";
  if (SIN_DEMO && !enPrueba() && !mkReal()) { campo("mk-cuenta").textContent = en ? "Log in with Discord to sell." : "Inicia sesión con Discord para vender."; return; }
  mkSel.clear(); mkPaso = 1;
  mkVPacks = !pre && mkTipo === "packs";
  campo("mk-vender").classList.toggle("v-pk", mkVPacks); pintarVender.pag = 1;
  campo("mk-v-pcat").value = ""; campo("mk-v-porden").value = "pack"; mkVLlenarPacks("");
  for (const id of ["mk-v-idol", "mk-v-grupo", "mk-v-era", "mk-v-evento"]) campo(id).value = "";
  campo("mk-v-orden").value = "new";
  document.querySelector("#mk-v-precio [data-mk='v_precio']").textContent = mkVPacks ? (idioma === "en" ? "Price for all" : "Precio para todos") : mkTx("v_precio");
  campo("mk-v-buscar").placeholder = mkTx("v_buscar_pk");
  if (pre && mkPuedeVender(pre)) mkSel.set(mkCodigo(pre), { c: pre, precio: "" });
  campo("mk-v-buscar").value = ""; campo("mk-v-rareza").value = ""; campo("mk-v-todas").value = "";
  campo("mk-v-msg").textContent = ""; campo("mk-v-msg").className = "mk-msg";
  campo("mk-vender").showModal(); irPaso(1);
}
function pintarVender(irA) {
  if (typeof irA === "number") pintarVender.pag = irA;
  const en = idioma === "en", q = campo("mk-v-buscar").value.trim().toLowerCase(), r = campo("mk-v-rareza").value;
  const POR = matchMedia("(max-width:700px)").matches ? 18 : 24;
  let lista, tile;
  if (mkVPacks) {
    const enVenta = new Set(mkPacksMiosPrueba().map(x => x.codigo));
    const pc = campo("mk-v-pcat").value, pp = campo("mk-v-pack").value, po = campo("mk-v-porden").value;
    lista = mkMisPacks().filter(p => (!pc || mkCatPack(p.tipo) === pc) && (!pp || p.tipo === pp) && (!q || mkNombrePack(p.tipo).toLowerCase().includes(q) || String(p.codigo).toLowerCase().includes(q)));
    lista.sort((a, b) => po === "new" ? (Number(b.obtenida) || 0) - (Number(a.obtenida) || 0) : po === "codigo" ? String(a.codigo).localeCompare(String(b.codigo)) : mkNombrePack(a.tipo).localeCompare(mkNombrePack(b.tipo)) || String(a.codigo).localeCompare(String(b.codigo)));
    tile = p => {
      const cod = "pk:" + p.codigo, ya = enVenta.has(p.codigo), f = mkFotoPack(p.tipo);
      return `<button type="button" class="fv-it rg-pack" data-cod="${apEsc(cod)}" aria-pressed="${mkSel.has(cod)}"${ya ? ` disabled title="${en ? "Already for sale" : "Ya está en venta"}"` : ""}><i${f ? ` style="background-image:url('${f}')"` : ""}></i><span class="fv-o">✓</span><b>${apEsc(mkNombrePack(p.tipo))}</b><small>${mkTx(mkCatPack(p.tipo) === "album" ? "v_cat_al" : "v_cat_ev")} · ${apEsc(p.codigo)}</small></button>`;
    };
  } else {
    const [fi, fg, fe, fv] = ["mk-v-idol", "mk-v-grupo", "mk-v-era", "mk-v-evento"].map(id => campo(id).value.trim().toLowerCase());
    const orden = campo("mk-v-orden").value, fecha = c => Number(c[10] && c[10].obtenida) || 0;
    const tiene = (v, f) => !f || f.split(",").map(x => x.trim()).filter(Boolean).some(x => String(v || "").toLowerCase().includes(x));
    lista = inventario.filter(c => c[3] && (!r || c[3] == r) && tiene(c[0], fi) && tiene(c[1], fg) && tiene(c[2], fe) && tiene(c[8], fv));
    lista.sort((x, y) => orden === "old" ? fecha(x) - fecha(y) : orden === "rareza" ? (y[3] - x[3]) || (fecha(y) - fecha(x)) : orden === "idol" ? String(x[0]).localeCompare(String(y[0])) : orden === "copia" ? (Number(x[4]) || 0) - (Number(y[4]) || 0) : fecha(y) - fecha(x));
    tile = c => {
      const cod = mkCodigo(c), puede = mkPuedeVender(c), u = mini(c[7]);
      const porque = c[10] && c[10].custom ? (en ? "Customs can't be sold" : "Las customs no se venden") : (en ? "Already for sale" : "Ya está en venta");
      return `<button type="button" class="fv-it" data-cod="${apEsc(cod)}" aria-pressed="${mkSel.has(cod)}" style="--a:${c[5]};--b:${c[6]}"${puede ? "" : ` disabled title="${porque}"`}><i${u ? ` style="background-image:url('${String(u).replace(/'/g, "%27")}')"` : ""}></i><span class="fv-n">#${apEsc(c[4])}</span><span class="fv-o">✓</span><b>${apEsc(c[0])}</b><small>${apEsc([c[1], c[8] || c[2]].filter(Boolean).join(" · "))}</small></button>`;
    };
  }
  const paginas = Math.max(1, Math.ceil(lista.length / POR));
  pintarVender.pag = Math.min(paginas, Math.max(1, pintarVender.pag || 1));
  const vis = lista.slice((pintarVender.pag - 1) * POR, pintarVender.pag * POR);
  pintarVender.vis = vis.map(x => mkVPacks ? "pk:" + x.codigo : mkCodigo(x));
  pintarVender.total = lista.length;
  campo("mk-v-grid").innerHTML = vis.map(tile).join("") || `<p class="mk-vacio" style="grid-column:1/-1">${mkVPacks ? (en ? "You don't have packs to sell." : "No tienes packs para vender.") : inventario.length ? (en ? "No cards match those filters." : "No encontré cartas con esos filtros.") : (en ? "You don't have cards to sell." : "No tienes cartas para vender.")}</p>`;
  campo("mk-v-grid").scrollTop = 0;
  armarPaginas(campo("mk-v-pag"), pintarVender.pag, paginas, pintarVender);
  mkVCuenta();
  pintarSelVender();
}
function mkVLlenarPacks(antes) {
  const sel = campo("mk-v-pack"), cat = campo("mk-v-pcat").value, mios = new Set(mkMisPacks().map(p => p.tipo));
  const l = MK_PACKS.filter(p => (!cat || p[2] === cat) && mios.has(p[0]));
  for (const t of mios) if (!MK_PACKS.some(p => p[0] === t) && (!cat || mkCatPack(t) === cat)) l.push([t, mkNombrePack(t), mkCatPack(t)]);
  sel.innerHTML = `<option value="">${apEsc(mkTx("p_cualq"))}</option>` + l.map(p => `<option value="${apEsc(p[0])}">${apEsc(p[1])}</option>`).join("");
  sel.value = l.some(p => p[0] === antes) ? antes : "";
}
function mkVCuenta() {
  const en = idioma === "en", n = pintarVender.total || 0, k = mkSel.size;
  campo("mk-v-cuenta").textContent = mkVPacks ? (en ? `${fmtNum(n)} packs you can sell` : `${fmtNum(n)} packs que puedes vender`) : (en ? `${fmtNum(n)} cards you can sell` : `${fmtNum(n)} cartas que puedes vender`);
  if (k) campo("mk-v-cuenta").textContent += en ? ` · ${k} picked` : ` · ${k} elegid${mkVPacks ? "os" : "as"}`;
  campo("mk-v-quitar").disabled = !k;
  const libres = [...campo("mk-v-grid").querySelectorAll(".fv-it:not(:disabled)")];
  campo("mk-v-pagina").disabled = !libres.length || libres.every(b => mkSel.has(b.dataset.cod));
}
function pintarSelVender() {
  const en = idioma === "en";
  if (mkPaso === 2) {
    campo("mk-v-sel").innerHTML = [...mkSel.entries()].map(([cod, s]) => {
      const c = s.c, v = mkValores.get(mkIdDe(c)) || {};
      const val = v.n ? `<small class="mk-v-val">${en ? "Market value" : "Valor de mercado"} ${fmtNum(v.min)} <img src="${ICO_COWONS}" alt="Cowons"></small><small>${v.n === 1 ? (en ? "1 other for sale" : "Hay 1 más en venta") : (en ? `${v.n} others for sale` : `Hay ${v.n} más en venta`)}</small>`
        : `<small>${v.error ? (en ? "Couldn't check the market price" : "No se pudo ver el valor de mercado") : (en ? "No other copy for sale" : "No hay otra en el mercado")}</small>`;
      const cabeza = c.pk ? `<div class="mk-v-fila2 mk-v-pk"><i${mkFotoPack(c.pk.tipo) ? ` style="background-image:url('${mkFotoPack(c.pk.tipo)}')"` : ""}></i><div><b>${apEsc(mkNombrePack(c.pk.tipo))}</b><small>${apEsc(c.pk.codigo)}</small>${val}</div>`
        : `<div class="mk-v-fila2"><i style="background-image:url('${String(mini(c[7]) || "").replace(/'/g, "%27")}')"></i><div><b>${apEsc(c[0])} #${c[4]}</b><small>${apEsc([c[1], c[8] || c[2], (c[10] && c[10].codigo) || ""].filter(Boolean).join(" · "))}</small>${val}</div>`;
      return cabeza +
        `<label>${en ? "Your price" : "Tu precio"}<span class="mk-in"><input type="number" min="1" inputmode="numeric" data-precio="${apEsc(cod)}" value="${apEsc(s.precio)}" placeholder="${v.min ? fmtNum(v.min) : (en ? "Price" : "Precio")}"><img src="${ICO_COWONS}" alt=""></span></label>` +
        `<button type="button" data-sacar="${apEsc(cod)}" aria-label="${en ? "Remove" : "Quitar"}">✕</button></div>`;
    }).join("");
  } else campo("mk-v-sel").innerHTML = "";
  mkBotonPublicar();
}
function mkBotonPublicar() {
  const en = idioma === "en", n = mkSel.size, sinPrecio = [...mkSel.values()].some(s => !(+s.precio >= 1));
  const b = campo("mk-publicar"), tot = [...mkSel.values()].reduce((a, s) => a + (Math.floor(+s.precio) || 0), 0);
  const coin = `<img src="${ICO_COWONS}" alt="Cowons">`;
  if (mkPaso === 1) {
    b.disabled = !n;
    b.textContent = !n ? (mkVPacks ? (en ? "Pick at least one pack" : "Elige al menos un pack") : (en ? "Pick at least one card" : "Elige al menos una carta")) : (en ? `Next: set prices (${n})` : `Siguiente: poner precios (${n})`);
    campo("mk-v-tot").innerHTML = n ? `<span>${en ? "Selected" : mkVPacks ? "Elegidos" : "Elegidas"} <b>${n}</b></span>` : "";
    return;
  }
  b.disabled = !n || sinPrecio || !!mkBotonPublicar.enviando;
  b.textContent = mkBotonPublicar.enviando ? (en ? "Listing…" : "Publicando…") : sinPrecio ? (mkVPacks ? (en ? "Set a price for every pack" : "Ponle precio a cada pack") : (en ? "Set a price for every card" : "Ponle precio a cada carta")) : mkVPacks ? (en ? `Sell ${n} pack${n === 1 ? "" : "s"}` : `Vender ${n} pack${n === 1 ? "" : "s"}`) : (en ? `Sell ${n} card${n === 1 ? "" : "s"}` : `Vender ${n} carta${n === 1 ? "" : "s"}`);
  campo("mk-v-tot").innerHTML = `<span>${en ? "Total listed" : "Total publicado"} <b>${fmtNum(tot)}</b> ${coin}</span><span>${en ? "Your balance" : "Tu saldo"} <b>${fmtNum(rgMonedas())}</b> ${coin}</span>`;
}
async function mkPublicar() {
  const en = idioma === "en", msg = campo("mk-v-msg");
  const cartas = [...mkSel.entries()].map(([codigo, s]) => ({ codigo: codigo.replace(/^pk:/, ""), precio: Math.floor(+s.precio) }));
  if (!cartas.length || cartas.some(x => !(x.precio >= 1))) return;
  const qu = (n) => mkVPacks ? (en ? `${n} pack(s)` : `${n} pack(s)`) : (en ? `${n} card(s)` : `${n} carta(s)`);
  if (!mkReal() && mkVPacks) {
    const yo = mkPacksMiosPrueba();
    for (const s of mkSel.values()) yo.push({ codigo: s.c.pk.codigo, tipo: s.c.pk.tipo, precio: Math.floor(+s.precio), desde: Date.now() });
    try { localStorage.setItem("mk_packs_prueba", JSON.stringify(yo)); } catch {}
    msg.className = "mk-msg ok"; msg.textContent = en ? `Listed ${qu(cartas.length)}! (Test mode: nothing was saved in the bot.)` : `¡Publicaste ${qu(cartas.length)}! (Modo prueba: no se guardó nada en el bot).`;
    mkSel.clear(); irPaso(1, true); pintarMercado(pintarMercado.pag);
    return;
  }
  if (!mkReal()) {
    const yo = mkMiasPrueba();
    for (const [codigo, s] of mkSel) { const c = s.c; yo.push({ codigo, id: (c[10] && c[10].id) || "", idol: c[0], grupo: c[1], era: c[2], evento: c[8] || "", rareza: c[3], copia: c[4], img: c[7], a: c[5], b: c[6], precio: Math.floor(+s.precio), desde: Date.now(), clave: claveInv(c) }); }
    mkGuardarMiasPrueba(yo);
    msg.className = "mk-msg ok"; msg.textContent = en ? `Listed ${cartas.length} card(s)! (Test mode: nothing was saved in the bot.)` : `¡Publicaste ${cartas.length} carta(s)! (Modo prueba: no se guardó nada en el bot).`;
    mkSel.clear(); irPaso(1, true); pintarMercado(pintarMercado.pag);
    return;
  }
  mkBotonPublicar.enviando = true; mkBotonPublicar();
  try {
    const r = await apPost("/api/mercado/vender", mkVPacks ? { packs: cartas } : { cartas });
    const ok = (r.publicadas || []).length, mal = r.fallaron || [];
    msg.className = "mk-msg " + (ok ? "ok" : "mal");
    msg.textContent = (ok ? (en ? `Listed ${qu(ok)}!` : `¡Publicaste ${qu(ok)}!`) : "") + (mal.length ? " " + mal.map(m => m.motivo || m.codigo).slice(0, 3).join(" · ") : "");
    for (const c of r.publicadas || []) { mkSel.delete(String(c)); mkSel.delete("pk:" + c); }
    cacheMk.clear(); try { localStorage.removeItem("mk_cache"); } catch {} mkValores.clear();
    try { cargarYo(true); } catch {}
    if (!mkSel.size) irPaso(1, true); else pintarSelVender();
    pintarMercado(pintarMercado.pag);
  } catch (e) {
    msg.className = "mk-msg mal";
    msg.textContent = e && e.status === 404 ? (en ? "The market isn't connected to the bot yet." : "El mercado todavía no está conectado con el bot.") : (e && e.message) || (en ? "Something went wrong." : "Algo salió mal.");
  } finally { mkBotonPublicar.enviando = false; mkBotonPublicar(); }
}
async function mkQuitar(x) {
  const en = idioma === "en";
  if (!mkReal()) { mkGuardarMiasPrueba(mkMiasPrueba().filter(y => y.codigo !== x.codigo)); try { localStorage.setItem("mk_packs_prueba", JSON.stringify(mkPacksMiosPrueba().filter(y => y.codigo !== x.codigo))); } catch {} if (detalle.open) detalle.close(); pintarMercado(pintarMercado.pag); return; }
  try { await apPost("/api/mercado/quitar", { codigo: x.codigo }); cacheMk.clear(); try { localStorage.removeItem("mk_cache"); } catch {} if (detalle.open) detalle.close(); try { cargarYo(true); } catch {} pintarMercado(pintarMercado.pag); }
  catch (e) { campo(detalle.open ? "det-aviso" : "mk-cuenta").textContent = e && e.status === 404 ? (en ? "The market isn't connected to the bot yet." : "El mercado todavía no está conectado con el bot.") : (e && e.message) || ""; }
}
// lo que compraste en la tienda aparece en tu inventario (Ítems) al toque; después el bot lo confirma
function sumarAlInv(p) {
  if (!window.misItems) window.misItems = { packs: [], otros: [] };
  if (!misItems.packs.some(y => y.codigo === p.codigo)) misItems.packs.push({ codigo: p.codigo, tipo: p.tipo, nombre: p.nombre, img: p.img });
  try { anotarPacks([p]); } catch {}
  try { if (perfilYo && perfilYo.items) perfilYo.items.packs = misItems.packs; } catch {}
  try { pintar(); } catch {}
}
// TIENDA: los packs de la shop y los álbumes del bot
var tiendaDatos = null;
const TIENDA_PRUEBA = { packs: [{ id: "NORMAL", nombre: "Pack normal", img: "", precio: 1000, moneda: "coins" }, { id: "EVENTO", nombre: "Pack de evento", img: "", precio: 40, moneda: "tinkets" }],
  albumes: [["lngshot_sc", "LNGSHOT — SHOT CALLERS", "1554554727499309206"], ["ateez_ghp5", "ATEEZ — Golden Hour Part.5", "1554554735867203644"], ["twice_tif", "TWICE — THIS IS FOR", "1554554744444559360"], ["itzy_motto", "ITZY — MOTTO", "1554554746101047296"]]
    .map(([key, nombre, e]) => ({ key, nombre, img: `https://cdn.discordapp.com/emojis/${e}.webp?size=128&quality=lossless`, precio: 100, moneda: "tinkets" })) };
// la tienda se guarda en el navegador: al entrar se muestra al toque y después se actualiza sola
function tiendaGuardada() { try { const t = JSON.parse(localStorage.getItem("tienda_cache") || "null"); return t && Array.isArray(t.albumes) ? t : null; } catch { return null; } }
function cargarTienda() {
  if (cargarTienda.p) return cargarTienda.p;
  cargarTienda.p = api("/api/tienda", true).then(t => {
    try { anotarPacks(t.albumes); } catch {}
    try { localStorage.setItem("tienda_cache", JSON.stringify({ packs: t.packs, albumes: t.albumes })); } catch {}
    if (typeof t.coins === "number") { DEMO.monedas = t.coins; DEMO.tickets = t.tinkets; try { mkSaldo(); } catch {} }
    return t;
  }).finally(() => { setTimeout(() => { cargarTienda.p = null; }, 20000); });
  return cargarTienda.p;
}
// se pide la tienda apenas entras al mercado (o un ratito después de abrir la página), así ya está lista
function precargarTienda() { if (mkReal() && !cargarTienda.p && !precargarTienda.ya) { precargarTienda.ya = true; cargarTienda().then(t => { tiendaDatos = t; }).catch(() => {}); } }
setTimeout(() => { try { if (location.hash === "#mercado") precargarTienda(); } catch {} }, 600);
addEventListener("hashchange", () => { try { if (location.hash === "#mercado") precargarTienda(); } catch {} });
async function pintarTienda(soloFiltro) {
  const en = idioma === "en";
  mkSaldo();
  if (soloFiltro === true && tiendaDatos) {}
  else if (mkReal()) {
    if (!tiendaDatos) tiendaDatos = tiendaGuardada();
    if (tiendaDatos) { const antes = JSON.stringify([tiendaDatos.packs, tiendaDatos.albumes]); cargarTienda().then(t => { tiendaDatos = t; if (JSON.stringify([t.packs, t.albumes]) !== antes && !campo("mk-tienda").hidden) pintarTienda(true); }).catch(() => {}); }
    else try { campo("mk-t-albumes").innerHTML = `<p class="mk-t-vacio">${en ? "Loading…" : "Cargando…"}</p>`; campo("mk-t-packs").innerHTML = ""; tiendaDatos = await cargarTienda(); }
    catch (e) { if (!tiendaDatos) { campo("mk-t-albumes").innerHTML = `<p class="mk-t-vacio">${/404/.test(String(e && e.message)) ? (en ? "The shop isn't connected to the bot yet. Coming very soon 👀" : "La tienda todavía no está conectada con el bot. ¡Muy pronto! 👀") : (en ? "The bot didn't answer. Try again." : "El bot no respondió. Prueba de nuevo.")}</p>`; return; } }
  } else tiendaDatos = TIENDA_PRUEBA;
  const precio = x => `<span class="mk-precio"><img src="${x.moneda === "tinkets" ? ICO_TINKETS : ICO_COWONS}" alt="${x.moneda === "tinkets" ? "Tinkets" : "Cowons"}">${fmtNum(x.precio)}</span>`;
  const foto = x => `<img class="mk-t-f" onerror="this.style.visibility='hidden'" src="${apEsc(fotoAlbum(x.key) || fotoAlbum(x.tipo) || x.img || infoPack(x.id).foto || "")}" alt="" decoding="async">`;
  // cada producto: la foto sobre un fondo del color del álbum, el grupo arriba del nombre, y abajo el precio con el botón
  const tarjeta = (x, esAlb) => {
    const k = esAlb ? x.key : x.id, partes = String(x.nombre || "").split(/\s+[—–-]\s+/);
    const grupo = partes.length > 1 ? partes[0] : (esAlb ? (en ? "Album" : "Álbum") : "Pack"), titulo = partes.length > 1 ? partes.slice(1).join(" — ") : x.nombre;
    const c = esAlb ? (COLOR_ALBUM[k] || coloresDe("item-" + k)[0]) : colorPack(k, x.nombre);
    return `<div class="mk-t-c${esAlb && fotoAlbum(k) ? " tc-alb" : ""}" style="--tc:${c}"><div class="tc-foto">${foto(x)}</div><div class="tc-info"><small>${apEsc(grupo)}</small><b>${apEsc(titulo)}</b></div><div class="tc-pie">${precio(x)}<button type="button" class="mk-pri" data-${esAlb ? "album" : "pack"}="${apEsc(k)}">${en ? "Buy" : "Comprar"}</button></div></div>`;
  };
  const tc = campo("tCat").value, tq = campo("tBuscar").value.trim().toLowerCase(), tm = campo("tMoneda").value, to = campo("tOrden").value;
  const filtra = l => { const v = (l || []).filter(x => (!tq || String(x.nombre).toLowerCase().includes(tq)) && (!tm || (x.moneda === "tinkets" ? "tinkets" : "coins") === tm));
    if (to === "barato") v.sort((a, b) => a.precio - b.precio); else if (to === "caro") v.sort((a, b) => b.precio - a.precio); else if (to === "nombre") v.sort((a, b) => String(a.nombre).localeCompare(String(b.nombre))); return v; };
  const verP = tc !== "albumes", verA = tc !== "packs";
  for (const id of ["mk-t-packs-h", "mk-t-packs"]) campo(id).hidden = !verP;
  for (const id of ["mk-t-alb-h", "mk-t-albumes"]) campo(id).hidden = !verA;
  campo("mk-t-div").hidden = !(verP && verA);
  campo("mk-t-albumes").innerHTML = filtra(tiendaDatos.albumes).map(x => tarjeta(x, true)).join("") || `<p class="mk-t-vacio">${en ? "No albums right now." : "No hay álbumes por ahora."}</p>`;
  campo("mk-t-packs").innerHTML = filtra(tiendaDatos.packs).map(x => tarjeta(x, false)).join("") || `<p class="mk-t-vacio">${en ? "No packs right now." : "No hay packs por ahora."}</p>`;
}
campo("mk-tienda").addEventListener("click", async e => {
  const b = e.target.closest("[data-album],[data-pack]"); if (!b || b.disabled || !tiendaDatos) return;
  const en = idioma === "en", msg = campo("mk-tienda-msg"), esAlbum = !!b.dataset.album;
  const x = (esAlbum ? tiendaDatos.albumes : tiendaDatos.packs).find(y => (esAlbum ? y.key : y.id) === (b.dataset.album || b.dataset.pack));
  if (!x) return;
  const tengo = x.moneda === "tinkets" ? (DEMO.tickets || 0) : rgMonedas();
  msg.className = "mk-msg";
  if (x.precio > tengo) { msg.className = "mk-msg mal"; msg.textContent = x.moneda === "tinkets" ? (en ? "You don't have enough Tinkets." : "No te alcanzan los Tinkets.") : (en ? "You don't have enough Cowons." : "No te alcanzan los Cowons."); return; }
  if (!mkReal()) {
    if (SIN_DEMO && !enPrueba()) { msg.className = "mk-msg mal"; msg.textContent = en ? "Log in with Discord to buy." : "Inicia sesión con Discord para comprar."; return; }
    if (x.moneda === "tinkets") DEMO.tickets = (DEMO.tickets || 0) - x.precio; else DEMO.monedas = rgMonedas() - x.precio;
    sumarAlInv({ codigo: "PRUEBA." + Math.random().toString(36).slice(2, 6).toUpperCase(), tipo: esAlbum ? x.key : x.tipo || x.id, nombre: x.nombre, img: x.img });
    mkSaldo(); msg.className = "mk-msg ok"; msg.textContent = en ? `You bought ${x.nombre}! (Test mode: nothing was saved.)` : `¡Compraste ${x.nombre}! (Modo prueba: no se guardó nada).`;
    return;
  }
  b.disabled = true; const antes = b.textContent; b.textContent = en ? "Buying…" : "Comprando…";
  try {
    const r = await apPost(esAlbum ? "/api/tienda/album" : "/api/tienda/pack", esAlbum ? { key: x.key } : { id: x.id });
    if (typeof r.coins === "number") DEMO.monedas = r.coins;
    if (typeof r.tinkets === "number") DEMO.tickets = r.tinkets;
    if (r.codigo) sumarAlInv({ codigo: r.codigo, tipo: r.tipo || (esAlbum ? x.key : x.tipo || x.id), nombre: r.nombre || x.nombre, img: r.img || x.img });
    mkSaldo(); setTimeout(() => { try { cargarYo(true); } catch {} }, 1500);
    msg.className = "mk-msg ok"; msg.textContent = en ? `You bought ${x.nombre}! It's in your inventory (Items). Code: ${r.codigo || ""}` : `¡Compraste ${x.nombre}! Ya está en tu inventario (Ítems). Código: ${r.codigo || ""}`;
  } catch (err) {
    msg.className = "mk-msg mal";
    msg.textContent = err && err.status === 404 ? (en ? "Buying packs from the page is coming very soon. For now use the shop in Discord." : "Comprar packs desde la página llega muy pronto. Por ahora usa la tienda en Discord.") : (err && err.message) || (en ? "Something went wrong." : "Algo salió mal.");
  } finally { b.disabled = false; b.textContent = antes; }
});
// eventos
for (const f of [...mkF, campo("mFaltan"), campo("mPack")]) f.addEventListener("input", () => { pintarMercadoSrv.escribiendo = f.tagName === "INPUT" && f.type !== "checkbox"; pintarMercado(); });
campo("mPCat").addEventListener("input", () => { mkLlenarPacks(); pintarMercado(); });
for (const id of ["tCat", "tBuscar", "tMoneda", "tOrden"]) campo(id).addEventListener("input", () => pintarTienda(true));
campo("tLimpiar").addEventListener("click", () => { for (const id of ["tCat", "tBuscar", "tMoneda", "tOrden"]) campo(id).value = ""; pintarTienda(true); });
campo("mLimpiar").addEventListener("click", () => { for (const f of mkF) f.value = f.tagName === "SELECT" ? f.options[0].value : ""; campo("mFaltan").checked = false; campo("mPCat").value = ""; campo("mPack").value = ""; mkLlenarPacks(); pintarMercado(); });
campo("mk-mias").addEventListener("click", () => { mkSoloMias = !mkSoloMias; pintarMercado(); });
campo("mk-vender-b").addEventListener("click", () => abrirVender());
campo("mk-carro-b").addEventListener("click", abrirCarro);
campo("mk-comprar").addEventListener("click", mkComprar);
campo("mk-vaciar").addEventListener("click", () => mkGuardarCarro([]));
campo("mk-carro-lista").addEventListener("click", e => { const b = e.target.closest("[data-mk-quitar]"); if (b) { const l = mkCarro(); l.splice(+b.dataset.mkQuitar, 1); mkGuardarCarro(l); } });
campo("mk-publicar").addEventListener("click", () => mkPaso === 1 ? irPaso(2) : mkPublicar());
campo("mk-v-atras").addEventListener("click", () => irPaso(1));
campo("cartas-mk").addEventListener("click", e => { const b = e.target.closest("[data-mk-quitar-p]"); if (b) { const x = mkLista[+b.dataset.mkQuitarP]; if (x) mkQuitar(x); } });
campo("mk-v-buscar").addEventListener("input", () => pintarVender(1));
campo("mk-v-rareza").addEventListener("input", () => pintarVender(1));
campo("mk-v-grid").addEventListener("click", e => {
  const b = e.target.closest(".fv-it,.mk-v-c"); if (!b || b.disabled) return;
  const cod = b.dataset.cod;
  if (mkSel.has(cod)) mkSel.delete(cod);
  else if (cod.startsWith("pk:")) { const p = mkMisPacks().find(p => "pk:" + p.codigo === cod); if (p) mkSel.set(cod, { c: { pk: p }, precio: campo("mk-v-todas").value || "" }); }
  else { const c = inventario.find(c => mkCodigo(c) === cod); if (c) mkSel.set(cod, { c, precio: campo("mk-v-todas").value || "" }); }
  b.setAttribute("aria-pressed", mkSel.has(cod)); mkVCuenta(); pintarSelVender();
});
function mkVTomar(b) {
  const cod = b.dataset.cod; if (mkSel.has(cod)) return;
  if (cod.startsWith("pk:")) { const p = mkMisPacks().find(p => "pk:" + p.codigo === cod); if (p) mkSel.set(cod, { c: { pk: p }, precio: "" }); }
  else { const c = inventario.find(c => mkCodigo(c) === cod); if (c) mkSel.set(cod, { c, precio: "" }); }
}
campo("mk-v-pagina").addEventListener("click", () => { for (const b of campo("mk-v-grid").querySelectorAll(".fv-it:not(:disabled)")) { mkVTomar(b); b.setAttribute("aria-pressed", "true"); } mkVCuenta(); pintarSelVender(); });
campo("mk-v-quitar").addEventListener("click", () => { mkSel.clear(); for (const b of campo("mk-v-grid").querySelectorAll(".fv-it")) b.setAttribute("aria-pressed", "false"); mkVCuenta(); pintarSelVender(); });
for (const id of ["mk-v-idol", "mk-v-grupo", "mk-v-era", "mk-v-evento", "mk-v-orden", "mk-v-pack", "mk-v-porden"]) campo(id).addEventListener("input", () => pintarVender(1));
campo("mk-v-pcat").addEventListener("input", () => { mkVLlenarPacks(campo("mk-v-pack").value); pintarVender(1); });
campo("mk-v-sel").addEventListener("input", e => { const i = e.target.closest("[data-precio]"); if (i && mkSel.has(i.dataset.precio)) { mkSel.get(i.dataset.precio).precio = i.value; mkBotonPublicar(); } });
campo("mk-v-sel").addEventListener("click", e => { const b = e.target.closest("[data-sacar]"); if (b) { mkSel.delete(b.dataset.sacar); if (!mkSel.size) return irPaso(1); pintarSelVender(); } });
campo("mk-v-aplicar").addEventListener("click", () => { const v = campo("mk-v-todas").value; if (!(+v >= 1)) return; for (const s of mkSel.values()) s.precio = v; pintarSelVender(); });
for (const d of [campo("mk-carro"), campo("mk-vender")]) {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cerrar]")) d.close(); });
}
// el + de cada carta: al carrito (sin abrir el detalle)
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("#cartas-mk .mk-mas");
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  mkAlternar(mkLista[+b.dataset.mkK]);
}, true);
// en el detalle: "Agregar al carrito" / "Quitar del mercado" (y "Vender" en tus cartas abre el Mercado para venderla)
campo("det-carrito").addEventListener("click", e => {
  e.stopImmediatePropagation();
  const ref = vista[pos] && vista[pos].dataset.ref || "";
  if (!/^mk:/.test(ref)) return;
  const x = mkLista[+ref.split(":")[1]];
  if (!x) return;
  if (x.mia) return mkQuitar(x);
  mkAlternar(x); pintarDetalle();
});
{
  const bVender = detalle.querySelector('.det-acciones button[data-i18n="d_vender"]');
  if (bVender) bVender.addEventListener("click", e => {
    const ref = vista[pos] && vista[pos].dataset.ref || "";
    if (!/^inv:/.test(ref)) return;
    e.stopImmediatePropagation();
    const c = inventario[+ref.split(":")[1]];
    detalle.close();
    location.hash = "mercado";
    setTimeout(() => abrirVender(c), 50);
  });
}
// MENÚS DESPLEGABLES lindos (en compu): en vez de la lista del navegador, una propia con el tilde en la opción elegida.
// En el celu queda la del teléfono, que es más cómoda para el dedo.
(() => {
  const fino = matchMedia("(pointer:fine)");
  let menu = null, sel = null, foco = -1;
  const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function cerrar(volverFoco) {
    if (!menu) return;
    menu.remove(); menu = null;
    if (sel) { sel.classList.remove("sel-abierto"); sel.removeAttribute("aria-expanded"); if (volverFoco) sel.focus(); }
    sel = null; foco = -1;
  }
  function elegir(i) {
    const s = sel, op = s && s.options[i];
    if (!op || op.disabled) return;
    const cambio = s.selectedIndex !== i;
    cerrar(true);
    if (cambio) { s.selectedIndex = i; s.dispatchEvent(new Event("input", { bubbles: true })); s.dispatchEvent(new Event("change", { bubbles: true })); }
  }
  function marcar(i) {
    if (!menu) return;
    const items = [...menu.querySelectorAll(".sel-op")];
    items.forEach(b => b.classList.toggle("foco", +b.dataset.i === i));
    const b = items.find(b => +b.dataset.i === i);
    if (b) { b.scrollIntoView({ block: "nearest" }); foco = i; }
  }
  function abrir(s) {
    cerrar();
    sel = s;
    menu = document.createElement("div");
    menu.className = "sel-menu"; menu.setAttribute("role", "listbox");
    let html = "";
    [...s.options].forEach((op, i) => {
      if (op.hidden) return;
      const g = op.parentElement && op.parentElement.tagName === "OPTGROUP" ? op.parentElement : null;
      if (g && op === g.querySelector("option")) html += `<div class="sel-grupo">${apEsc(g.label)}</div>`;
      html += `<button type="button" role="option" class="sel-op${i === s.selectedIndex ? " si" : ""}" data-i="${i}" aria-selected="${i === s.selectedIndex}"${op.disabled ? " disabled" : ""}><span>${apEsc(op.textContent.trim())}</span>${i === s.selectedIndex ? CHECK : ""}</button>`;
    });
    menu.innerHTML = html;
    (s.closest("dialog[open]") || document.body).appendChild(menu);
    const r = s.getBoundingClientRect(), alto = Math.min(menu.scrollHeight, 330), ancho = Math.max(r.width, 190);
    const abajo = innerHeight - r.bottom - 10, arriba = r.top - 10;
    menu.style.width = ancho + "px";
    menu.style.left = Math.max(8, Math.min(r.left, innerWidth - ancho - 8)) + "px";
    if (abajo >= Math.min(alto, 200) || abajo >= arriba) { menu.style.top = (r.bottom + 6) + "px"; menu.style.maxHeight = Math.max(120, abajo - 6) + "px"; }
    else { menu.style.bottom = (innerHeight - r.top + 6) + "px"; menu.style.maxHeight = Math.max(120, arriba - 6) + "px"; menu.classList.add("arriba"); }
    s.classList.add("sel-abierto"); s.setAttribute("aria-expanded", "true");
    menu.addEventListener("mousedown", e => e.preventDefault());
    menu.addEventListener("click", e => { const b = e.target.closest(".sel-op"); if (b && !b.disabled) elegir(+b.dataset.i); });
    menu.addEventListener("mousemove", e => { const b = e.target.closest(".sel-op"); if (b && +b.dataset.i !== foco) marcar(+b.dataset.i); });
    marcar(s.selectedIndex);
  }
  const sirve = s => s && s.tagName === "SELECT" && !s.multiple && !(s.size > 1) && !s.disabled && fino.matches;
  document.addEventListener("mousedown", e => {
    const s = e.target.closest && e.target.closest("select");
    if (menu && !(e.target.closest && e.target.closest(".sel-menu"))) { const era = sel; cerrar(); if (s === era) { e.preventDefault(); return; } }
    if (!sirve(s) || e.button !== 0) return;
    e.preventDefault(); s.focus(); abrir(s);
  }, true);
  document.addEventListener("keydown", e => {
    if (menu) {
      const ops = [...menu.querySelectorAll(".sel-op:not([disabled])")].map(b => +b.dataset.i), k = ops.indexOf(foco);
      if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); e.stopPropagation(); cerrar(true); }
      else if (e.key === "ArrowDown") { e.preventDefault(); marcar(ops[Math.min(ops.length - 1, k + 1)]); }
      else if (e.key === "ArrowUp") { e.preventDefault(); marcar(ops[Math.max(0, k - 1)]); }
      else if (e.key === "Home") { e.preventDefault(); marcar(ops[0]); }
      else if (e.key === "End") { e.preventDefault(); marcar(ops[ops.length - 1]); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (foco >= 0) elegir(foco); }
      return;
    }
    const s = e.target;
    if (sirve(s) && (e.key === "Enter" || e.key === " " || (e.altKey && e.key === "ArrowDown"))) { e.preventDefault(); abrir(s); }
  }, true);
  addEventListener("resize", () => cerrar());
  addEventListener("scroll", e => { if (menu && !(e.target && e.target.closest && e.target.closest(".sel-menu"))) cerrar(); }, true);
  addEventListener("hashchange", () => cerrar());
  document.addEventListener("close", () => cerrar(), true); // se cerró un diálogo
})();
addEventListener("hashchange", () => { if (location.hash === "#mercado") { if (mkTipo === "tienda") pintarTienda(); else pintarMercado(pintarMercado.pag || 1); } });
textosMk();
pintarCarroN();
if (location.hash === "#mercado") setTimeout(() => pintarMercado(), 0);

sugerencias({ mIdol: 0, mGrupo: 1, mEra: 2, mEvento: 4 }, catalogo, () => pintarMercado());
for (const b of detalle.querySelectorAll(".det-acciones button")) {
  b.addEventListener("click", () => {
    campo("det-aviso").textContent = b.id === "det-oferta" ? tr("d_oferta_ok", { u: datosCarta(vista[pos].dataset.ref).dueno }) : tr("d_maqueta", { x: b.textContent });
  });
}
// la carta se inclina un poco siguiendo el mouse
// (suave: el mouse marca adónde ir y la carta lo sigue de a poquito en cada cuadro)
const giro = { x: 0, y: 0, ax: 0, ay: 0, andando: false };
function moverGiro() {
  giro.x += (giro.ax - giro.x) * .14;
  giro.y += (giro.ay - giro.y) * .14;
  cajaCarta.style.transform = `perspective(900px) rotateX(${giro.x.toFixed(2)}deg) rotateY(${giro.y.toFixed(2)}deg)`;
  if (Math.abs(giro.ax - giro.x) + Math.abs(giro.ay - giro.y) > .02) requestAnimationFrame(moverGiro);
  else giro.andando = false;
}
function apuntarGiro(ax, ay) {
  giro.ax = ax; giro.ay = ay;
  if (!giro.andando) { giro.andando = true; requestAnimationFrame(moverGiro); }
}
visor.addEventListener("pointermove", e => {
  const r = visor.getBoundingClientRect();
  apuntarGiro(-((e.clientY - r.top) / r.height - .5) * 14, ((e.clientX - r.left) / r.width - .5) * 14);
});
visor.addEventListener("pointerleave", () => apuntarGiro(0, 0));
// celu: los filtros se abren al tocar el título
document.querySelectorAll(".filtros h3").forEach(h => h.addEventListener("click", () => h.parentElement.classList.toggle("abierta")));
// celu: botón ☰ que abre el menú
const hamb = document.getElementById("hamb");
const cajon = campo("cajon"), cajonFondo = campo("cajon-fondo");
function menuCel(abrirlo) {
  document.querySelector("nav").classList.remove("desplegado");
  if (abrirlo) construirCajon();
  cajon.classList.toggle("abierto", abrirlo);
  cajon.setAttribute("aria-hidden", !abrirlo);
  cajonFondo.hidden = !abrirlo;
  document.body.classList.toggle("sin-scroll", abrirlo);
  hamb.setAttribute("aria-expanded", abrirlo);
  if (abrirlo) setTimeout(() => campo("cj-x").focus(), 60);
}
// arma el menú del costado con las mismas secciones de la barra (y la sección donde estás, abierta)
function construirCajon() {
  const s = sesionDiscord();
  campo("cj-nombre").textContent = s ? (s.nombre || s.usuario) : tr("u_entrar") || "Iniciar sesión";
  campo("cj-sub").textContent = s ? tr("u_perfil") : "Discord";
  const av = campo("cj-av"), f = s ? avatarDiscord(s) : "";
  av.style.backgroundImage = f; av.style.backgroundSize = f ? "cover" : "";
  campo("cj-yo").href = s ? "#perfil" : "#";
  const aqui = location.hash || "#inicio";
  const partes = [];
  for (const [titulo, grupos] of MENUS) {
    const links = grupos.flatMap(([g, ops]) => ops.map(([ico, o, href]) => [g, o, href]));
    if (!links.length) continue;
    const abierto = links.some(l => l[2] === aqui);
    const ico = ICO[(grupos[0][1][0] || [])[0]] || "";
    let sub = "", gPrev = null;
    for (const [g, o, href] of links) {
      if (grupos.length > 1 && g !== gPrev) sub += `<small>${tr(g)}</small>`;
      gPrev = g;
      sub += `<a href="${href}"${href === aqui ? ' class="activo"' : ""}>${tr(o)}</a>`;
    }
    partes.push(`<button type="button" class="cj-sec" aria-expanded="${abierto}">${ico}<span>${tr(titulo)}</span><i class="cj-fl" aria-hidden="true"></i></button><div class="cj-sub"${abierto ? "" : " hidden"}>${sub}</div>`);
  }
  partes.push(`<a class="cj-sec" href="#buscar"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><span>${tr("aria_busq")}</span></a>`);
  campo("cj-menus").innerHTML = partes.join("");
  for (const b of campo("cj-menus").querySelectorAll("button.cj-sec")) b.addEventListener("click", () => {
    const abrir = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", abrir);
    b.nextElementSibling.hidden = !abrir;
  });
}
hamb.addEventListener("click", () => menuCel(!cajon.classList.contains("abierto")));
cajonFondo.addEventListener("click", () => menuCel(false));
campo("cj-x").addEventListener("click", () => menuCel(false));
cajon.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a) return;
  if (a.id === "cj-yo" && !sesionDiscord()) { e.preventDefault(); menuCel(false); campo("nav-entrar").click(); return; }
  menuCel(false);
});
addEventListener("keydown", e => { if (e.key === "Escape" && cajon.classList.contains("abierto")) menuCel(false); });
addEventListener("hashchange", () => menuCel(false));
// campanita (notificaciones) y menú del perfil (los datos son de ejemplo, los reales salen del bot)
const notis = document.getElementById("notis");
const menuCuenta = document.getElementById("menu-cuenta");
const yo = document.querySelector("nav a.yo");
const navEl = document.querySelector("nav");
function pintarCuenta() {
  const f = n => n.toLocaleString(idioma);
  campo("cu-saldo-num").textContent = f(DEMO.monedas);
  campo("cu-monedas").textContent = f(DEMO.monedas);
  campo("cu-tickets").textContent = f(DEMO.tickets);
  campo("idioma").value = idioma;
}
function abrirCuenta(si) {
  menuCuenta.hidden = !si;
  yo.setAttribute("aria-expanded", si);
  if (!si) { // al cerrarlo vuelve al principio: Ajustes, Tema y el saldo quedan cerrados para la próxima vez
    for (const [btn, det] of [["cu-saldo", "cu-saldo-det"], ["cu-ajustes", "cu-ajustes-det"], ["aj-tema", "aj-tema-det"]]) { const b = campo(btn), d = campo(det); if (b) b.setAttribute("aria-expanded", "false"); if (d) d.hidden = true; }
    menuCuenta.classList.remove("en-ajustes");
    return;
  }
  notis.hidden = true;
  menuCel(false);
  campo("cu-aviso").textContent = "";
  pintarCuenta();
  // se pone justo debajo de la foto
  const r = yo.getBoundingClientRect();
  const ancho = menuCuenta.offsetWidth;
  menuCuenta.style.top = Math.round(r.bottom + 10) + "px";
  if (movil.matches) { menuCuenta.style.right = Math.max(10, Math.round(innerWidth - navEl.getBoundingClientRect().right)) + "px"; menuCuenta.style.top = Math.round(navEl.getBoundingClientRect().bottom + 10) + "px"; return; }
  menuCuenta.style.right = Math.min(Math.max(12, Math.round(innerWidth - r.right)), Math.max(12, innerWidth - 12 - ancho)) + "px";
}
addEventListener("click", e => {
  if (e.target.closest(".campana")) {
    e.preventDefault();
    notis.hidden = !notis.hidden;
    if (!notis.hidden) { menuCel(false); abrirCuenta(false); pintarNotis(); notisVistas(); cargarNotis().then(() => { if (!notis.hidden) notisVistas(); }); }
  } else if (e.target.closest("a.yo")) {
    e.preventDefault();
    abrirCuenta(menuCuenta.hidden);
  } else {
    if (!e.target.closest("#notis")) notis.hidden = true;
    if (!e.target.closest("#menu-cuenta") || e.target.closest("#menu-cuenta a:not(#cu-entrar)")) abrirCuenta(false);
  }
});
addEventListener("keydown", e => {
  const bt = e.target.closest && e.target.closest("a.yo, a.campana");
  if (bt && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); bt.click(); }
  if (e.key === "Escape") { notis.hidden = true; if (!menuCuenta.hidden) { abrirCuenta(false); yo.focus(); } }
});
addEventListener("hashchange", () => { notis.hidden = true; abrirCuenta(false); navEl.classList.remove("compacta"); });
for (const [btn, det] of [["cu-saldo", "cu-saldo-det"], ["cu-ajustes", "cu-ajustes-det"], ["aj-tema", "aj-tema-det"]]) {
  campo(btn).addEventListener("click", () => {
    const abierto = campo(btn).getAttribute("aria-expanded") !== "true";
    campo(btn).setAttribute("aria-expanded", abierto);
    campo(det).hidden = !abierto;
    // Ajustes sube arriba de todo y el resto del menú se esconde mientras está abierto
    if (btn === "cu-ajustes") campo("menu-cuenta").classList.toggle("en-ajustes", abierto);
  });
}
// TEMA: modo claro u oscuro y el color de la página (el que antes era verde neón)
const COLORES = ["#ef4444", "#f97316", "#fbbf24", "#d8f23c", "#4ade80", "#2dd4bf", "#38bdf8", "#3b82f6", "#8b5cf6", "#d946ef", "#f472b6"];
const COLOR_BASE = "#38bdf8";
// pareja de cada color: elegida a mano para que combinen (como el verde con el azul de siempre)
const COMBINA = { "#ef4444": "#1e3a8a", "#f97316": "#6b21a8", "#fbbf24": "#6d28d9", "#d8f23c": "#1c3fb8", "#4ade80": "#1d4ed8", "#2dd4bf": "#6d28d9",
  "#38bdf8": "#16a34a", "#3b82f6": "#9d174d", "#8b5cf6": "#be185d", "#d946ef": "#4338ca", "#f472b6": "#6d28d9" };
function leerTema() { try { return JSON.parse(localStorage.getItem("tema") || "{}"); } catch { return {}; } }
// tus ajustes (modo claro/oscuro, color e idioma) se guardan en el bot, así son iguales en la compu y en el celu
function subirAjustes() {
  clearTimeout(subirAjustes.t);
  subirAjustes.t = setTimeout(() => {
    const s = sesionDiscord(); if (!s || !s.tok || enPrueba()) return;
    const t = leerTema(); let iT = 0; try { iT = Number(localStorage.getItem("idioma_t")) || 0; } catch {}
    apPost("/api/perfil", { tema: { oscuro: t.oscuro !== false, color: t.color || "" }, temaT: t.t || Date.now(), idioma, idiomaT: iT || Date.now(), modo: t.oscuro === false ? "claro" : "oscuro" }).catch(() => {});
  }, 700);
}
function bajarAjustes(w) {
  if (!w || enPrueba()) return;
  const t = leerTema(); let subir = false;
  if (w.tema && (Number(w.temaT) || 0) > (Number(t.t) || 0)) {
    const n = { ...t, oscuro: w.tema.oscuro !== false, color: w.tema.color || "", t: Number(w.temaT) };
    if (!n.color) delete n.color;
    try { localStorage.setItem("tema", JSON.stringify(n)); } catch {} aplicarTema(n);
  } else if ((Number(t.t) || 0) > (Number(w.temaT) || 0) || (!w.tema && Object.keys(t).length)) subir = true;
  let iT = 0; try { iT = Number(localStorage.getItem("idioma_t")) || 0; } catch {}
  if ((w.idioma === "es" || w.idioma === "en") && (Number(w.idiomaT) || 0) > iT) {
    if (w.idioma !== idioma) { idioma = w.idioma; try { localStorage.setItem("idioma", idioma); } catch {} aplicarIdioma(); }
    try { localStorage.setItem("idioma_t", String(w.idiomaT)); } catch {}
  } else if (iT > (Number(w.idiomaT) || 0) || (!w.idioma && (() => { try { return !!localStorage.getItem("idioma"); } catch { return false; } })())) subir = true;
  if (subir) subirAjustes();
}
function guardarTema(cambio) { const t = { ...leerTema(), ...cambio, t: Date.now() }; subirAjustes(); try { localStorage.setItem("tema", JSON.stringify(t)); } catch {} aplicarTema(t); if ("oscuro" in cambio) { aplicarModoPerfil.mandado = false; try { aplicarModoPerfil(); } catch {} } }
function aplicarTema(t = leerTema()) {
  const raiz = document.documentElement;
  const tuyo = /^#[0-9a-f]{6}$/i.test(t.color || "") ? t.color.toLowerCase() : COLOR_BASE;
  let color = acentoVista && location.hash === "#perfil" ? acentoVista : tuyo; // en un perfil: el color de ese perfil
  // texto arriba del color: oscuro si el color es clarito, blanco si es oscuro
  // si el color es muy claro o muy oscuro, las letras pasan a blanco o negro para que se lean
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const luz = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contraste = (x, y) => { const a = luz(x), b = luz(y); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
  const hex = arr => "#" + arr.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
  const claro = t.oscuro === false;
  // si el color es negro o casi negro en modo oscuro, lo aclaramos a un gris oscuro para que se note sobre el fondo
  if (!claro) { const base = rgb(color); let k = 0; while (contraste(color, "#000000") < 1.9 && k < 1) { k += .04; color = hex(base.map(v => v + (255 - v) * k)); } }
  raiz.style.setProperty("--lima", color);
  raiz.style.setProperty("--sobre", contraste(color, "#111214") >= contraste(color, "#ffffff") ? "#111214" : "#ffffff");
  // el "azul" de contraste (sombra de los nombres, fondo de la carta, números): un color que combina con el tuyo
  // tu color propio: se usa solo ese color, sin pareja
  const azul = COMBINA[color] || color;
  raiz.style.setProperty("--azul", azul);
  // números de las cajitas blancas (en modo claro son oscuras)
  const caja = claro ? "#15161a" : "#f7f9ff";
  raiz.style.setProperty("--azul-txt", contraste(azul, caja) >= 3 ? azul : (claro ? "#ffffff" : "#111214"));
  // títulos y letras con tu color sobre el fondo de la página
  const fondo = claro ? "#f1f2f6" : "#000000";
  const txt = claro ? hex(rgb(color).map(v => v * .55)) : color;
  raiz.style.setProperty("--lima-txt", contraste(txt, fondo) >= 3 ? txt : (claro ? "#000000" : "#ffffff"));
  // si tu color es blanco o casi blanco, "MARTIN BOT" va en negro
  if (contraste(color, "#ffffff") < 1.15) raiz.style.setProperty("--titulo", "#111214"); else raiz.style.removeProperty("--titulo");
  raiz.classList.toggle("claro", claro);
  campo("aj-oscuro").setAttribute("aria-pressed", t.oscuro !== false);
  for (const bt of campo("aj-colores").querySelectorAll("button")) bt.setAttribute("aria-pressed", bt.dataset.c === tuyo);
  const propio = campo("aj-colores").querySelector(".aj-propio");
  if (propio) { propio.classList.toggle("activo", !COLORES.includes(tuyo)); propio.querySelector("input").value = tuyo; }
}
campo("aj-colores").replaceChildren(...COLORES.map(c => {
  const bt = document.createElement("button");
  bt.type = "button";
  bt.dataset.c = c;
  bt.style.setProperty("--c", c);
  bt.setAttribute("aria-label", c);
  bt.addEventListener("click", () => sinTransiciones(() => guardarTema({ color: c }))); // al toque, sin rebote ni fundido (no traba la página)
  return bt;
}));
campo("aj-colores").insertAdjacentHTML("beforeend", `<label class="aj-propio" title="${tr("aj_propio")}"><input type="color" aria-label="${tr("aj_propio")}"></label>`);
campo("aj-colores").querySelector(".aj-propio input").addEventListener("input", e => { sinTransiciones(() => guardarTema({ color: e.target.value })); });
// animación: el círculo late y la página cambia de color suave
function latido(el) { el.classList.remove("late"); void el.offsetWidth; el.classList.add("late"); }
let suaveT;
// cambio de tema sin lag: en vez de animar cada elemento (miles de cartas), el navegador hace un fundido de toda la pantalla de una
function sinTransiciones(fn) {
  const r = document.documentElement;
  r.classList.add("sin-trans"); fn(); void r.offsetWidth;
  clearTimeout(suaveT); suaveT = setTimeout(() => r.classList.remove("sin-trans"), 50);
}
function suave(fn) {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !quieto) { try { document.startViewTransition(() => sinTransiciones(fn)); return; } catch {} }
  sinTransiciones(fn);
}
campo("aj-oscuro").addEventListener("click", () => { const osc = campo("aj-oscuro").getAttribute("aria-pressed") !== "true"; suave(() => guardarTema({ oscuro: osc })); });
aplicarTema();
addEventListener("hashchange", () => aplicarTema()); // al salir del perfil vuelve tu color (y al entrar, el del perfil)
campo("cu-notif").addEventListener("click", () => {
  const b = campo("cu-notif");
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  // apagadas: la campanita no muestra el numerito rojo (las notificaciones se siguen guardando)
  try { localStorage.setItem("notis_off", b.getAttribute("aria-pressed") === "true" ? "0" : "1"); } catch {}
  try { pintarNotis(); } catch {}
});
try { if (localStorage.getItem("notis_off") === "1") campo("cu-notif").setAttribute("aria-pressed", "false"); } catch {}
// ===== CAMPANITA: notificaciones de verdad (te siguieron, te regalaron algo, te compraron algo del mercado) =====
var notisDatos = null;
const NOTIS_PRUEBA = () => { const a = Date.now(); return { nuevas: 2, lista: [
  { t: "venta", de: "1", usuario: "wienn", que: "Karina", precio: 2790, f: a - 5 * 60e3, nueva: true },
  { t: "sigue", de: "2", usuario: "keo", f: a - 60 * 60e3, nueva: true },
  { t: "regalo", de: "3", usuario: "perla", cartas: 2, packs: 1, coins: 0, f: a - 3 * 3600e3 } ] }; };
function haceCorto(f) {
  const s = Math.max(0, (Date.now() - f) / 1000), en = idioma === "en";
  return s < 60 ? (en ? "now" : "ahora") : s < 3600 ? Math.floor(s / 60) + " min" : s < 86400 ? Math.floor(s / 3600) + " h" : s < 604800 ? Math.floor(s / 86400) + " d" : Math.floor(s / 604800) + (en ? " w" : " sem");
}
function haceCuanto(f) {
  const en = idioma === "en", s = Math.max(0, (Date.now() - f) / 1000);
  const p = (n, u1, u2, e1, e2) => en ? `${n} ${n === 1 ? e1 : e2} ago` : `hace ${n} ${n === 1 ? u1 : u2}`;
  if (s < 60) return en ? "just now" : "recién";
  if (s < 3600) return p(Math.floor(s / 60), "minuto", "minutos", "minute", "minutes");
  if (s < 86400) return p(Math.floor(s / 3600), "hora", "horas", "hour", "hours");
  return p(Math.floor(s / 86400), "día", "días", "day", "days");
}
function textoNoti(n) {
  const en = idioma === "en", partes = [];
  if (n.t === "sigue") return en ? "started following you" : "empezó a seguirte";
  if (n.t === "hola") return en ? "Hi! Here you'll see when someone follows you, sends you a gift or buys something from you." : "¡Hola! Aquí vas a ver cuando alguien te siga, te mande un regalo o te compre algo.";
  if (n.t === "venta") return en ? `bought your ${n.pack ? "pack" : "card"} ${n.que || ""} for ${fmtNum(n.precio || 0)} Cowons` : `te compró ${n.pack ? "el pack" : "la carta"} ${n.que || ""} por ${fmtNum(n.precio || 0)} Cowons`;
  if (n.cartas) partes.push(en ? `${n.cartas} card${n.cartas === 1 ? "" : "s"}` : `${n.cartas} carta${n.cartas === 1 ? "" : "s"}`);
  if (n.packs) partes.push(en ? `${n.packs} pack${n.packs === 1 ? "" : "s"}` : `${n.packs} pack${n.packs === 1 ? "" : "s"}`);
  if (n.coins) partes.push(`${fmtNum(n.coins)} Cowons`);
  return (en ? "sent you a gift" : "te mandó un regalo") + (partes.length ? `: ${partes.join(", ")}` : "");
}
function pintarNotis() {
  const d = notisDatos || { nuevas: 0, lista: [] }, en = idioma === "en";
  const n = campo("campana-n");
  const apagadas = (() => { try { return localStorage.getItem("notis_off") === "1"; } catch { return false; } })();
  n.hidden = !d.nuevas || apagadas; n.textContent = d.nuevas > 9 ? "9+" : d.nuevas;
  const ul = campo("notis-lista");
  if (!d.lista.length) { ul.innerHTML = `<li class="notis-vacio">${en ? "No notifications yet. When someone follows you, sends you a gift or buys something from you, it shows up here." : "Todavía no tienes notificaciones. Cuando alguien te siga, te mande un regalo o te compre algo, aparece aquí."}</li>`; }
  else {
    // cada noti: un cuadradito de color según el tipo, la foto de la persona chiquita encima, el texto y cuándo fue
    const f = pintarNotis.filtro || "";
    for (const x of d.lista) if (x.nueva) x.reciente = true;
    const item = (x, i) => {
      const tipo = x.t === "venta" ? "venta" : x.t === "regalo" ? "regalo" : x.t === "hola" ? "hola" : "sigue";
      const foto = x.avatar ? ` style="background-image:url('${String(fotoHD(x.avatar, 64)).replace(/'/g, "%27")}')"` : "";
      return `<li class="nt-${tipo}${x.reciente ? " nueva" : ""}" data-i="${i}"><span class="nt-ico" aria-hidden="true"></span><i class="av"${foto}>${apEsc((x.usuario || "?")[0])}</i><p><b>@${apEsc(x.usuario || "")}</b> <span>${apEsc(textoNoti(x))}</span></p><small title="${apEsc(haceCuanto(x.f))}">${haceCorto(x.f)}</small></li>`;
    };
    const todas = d.lista.slice(0, 30).map((x, i) => [x, i]).filter(([x]) => !f || (f === "sigue" ? !["venta", "regalo", "hola"].includes(x.t) : x.t === f));
    const nuevas = todas.filter(([x]) => x.reciente), antes = todas.filter(([x]) => !x.reciente);
    ul.innerHTML = !todas.length ? `<li class="notis-vacio">${en ? "Nothing here yet." : "Todavía no hay nada acá."}</li>`
      : (nuevas.length ? `<li class="nt-sec">${en ? "New" : "Nuevas"}</li>` + nuevas.map(([x, i]) => item(x, i)).join("") : "") +
        (antes.length ? (nuevas.length ? `<li class="nt-sec">${en ? "Earlier" : "Antes"}</li>` : "") + antes.map(([x, i]) => item(x, i)).join("") : "");
  }
  const cu = campo("nt-cuenta"), nn = d.lista.filter(x => x.reciente || x.nueva).length;
  cu.hidden = !nn; cu.textContent = nn + (en ? (nn === 1 ? " new" : " new") : (nn === 1 ? " nueva" : " nuevas"));
  campo("notis-nota").textContent = enPrueba() ? (en ? "Test mode: these are examples ✿" : "Modo prueba: son de ejemplo ✿") : "";
}
async function cargarNotis() {
  const s = sesionDiscord();
  if (enPrueba()) { if (!notisDatos) notisDatos = NOTIS_PRUEBA(); return pintarNotis(); }
  if (!(s && s.tok) || document.hidden) return;
  try { notisDatos = await api("/api/notis", true); pintarNotis(); } catch { /* si el bot no tiene esto todavía, la campanita queda vacía */ if (!notisDatos) { notisDatos = { nuevas: 0, lista: [] }; pintarNotis(); } }
}
// al abrir la campanita: se pintan y dejan de ser nuevas
function notisVistas() {
  if (!notisDatos || !notisDatos.nuevas) return;
  notisDatos.nuevas = 0;
  campo("campana-n").hidden = true;
  setTimeout(() => { for (const x of notisDatos.lista) x.nueva = false; }, 0);
  if (!enPrueba()) apPost("/api/notis/vistas", {}).catch(() => {});
}
campo("nt-chips").addEventListener("click", e => {
  const b = e.target.closest("button[data-f]"); if (!b) return;
  pintarNotis.filtro = b.dataset.f;
  for (const x of campo("nt-chips").children) x.setAttribute("aria-selected", x === b);
  pintarNotis();
});
campo("notis-lista").addEventListener("click", e => {
  const li = e.target.closest("li[data-i]"); if (!li || !notisDatos) return;
  const x = notisDatos.lista[+li.dataset.i]; if (!x) return;
  notis.hidden = true;
  if (x.t === "venta") location.hash = "#mercado";
  else if (x.t === "regalo") location.hash = "#inventario";
  else if (x.t === "hola") return;
  else if (/^\d{15,21}$/.test(String(x.de))) { if (!perfilPista.has(String(x.de))) perfilPista.set(String(x.de), { usuario: x.usuario, avatar: x.avatar }); irAlDueno(String(x.de)); }
});
cargarNotis(); setTimeout(cargarNotis, 2500); // al entrar (y de nuevo cuando ya cargó tu sesión)
setInterval(cargarNotis, 60e3); // cada minuto se fija si hay nuevas
document.addEventListener("visibilitychange", () => { if (!document.hidden) cargarNotis(); });
// ===== LOGIN CON DISCORD (OAuth2, implicit grant: no necesita servidor ni Client Secret) =====
// Rome: pega aquí el CLIENT ID de tu app (Developer Portal > OAuth2). Es público. NUNCA pongas aquí el Client Secret ni el token del bot.
const DISCORD_CLIENT_ID = "1470110318721237153";
// La dirección exacta de tu página (tiene que estar igual en Developer Portal > OAuth2 > Redirects). Vacío = esta misma página.
const DISCORD_REDIRECT_URI = "https://seooling.github.io/martinbot/";
const redirectDiscord = () => DISCORD_REDIRECT_URI || location.origin + location.pathname;
// Modo prueba: simula tener la sesión iniciada con datos de ejemplo, para ver y editar la página sin Discord
var pruebaMem = false;
// el modo prueba solo existe en la vista de Claude: en la página real (GitHub) nunca se activa ni se ve el botón
var PRUEBA_PERMITIDA = !/github\.io$/.test(location.hostname);
function enPrueba() { if (!PRUEBA_PERMITIDA) return false; try { return localStorage.getItem("modo_prueba") === "1"; } catch { return !!pruebaMem; } }
function ponerPrueba(si) { pruebaMem = si; try { si ? localStorage.setItem("modo_prueba", "1") : localStorage.removeItem("modo_prueba"); } catch {} }
// las fotos de Discord vienen chiquitas (64px): se piden más grandes para que se vean nítidas
function fotoHD(u, tam = 256) {
  u = u == null ? "" : String(u);
  if (esFotoMia(u) && typeof perfilYo !== "undefined") { const m = miFotoPropia(); if (m) return tam > 256 ? m : fotoChica(m); }
  if (/\/api\/foto\//.test(u)) { anotarFoto(u); return tam > 256 ? u : fotoChica(u); }
  return /^https:\/\/(cdn|media)\.discordapp\.(com|net)\//.test(u) ? (/[?&]size=\d+/.test(u) ? u.replace(/([?&])size=\d+/, "$1size=" + tam) : u + (u.includes("?") ? "&" : "?") + "size=" + tam) : u;
}
function sesionDiscord() {
  if (enPrueba()) return { id: "100000000000000000", usuario: "modo_prueba", nombre: "Modo prueba", avatar: null, vence: Infinity };
  try {
    const s = JSON.parse(localStorage.getItem("discord") || "null");
    if (s && s.vence > Date.now() && /^\d+$/.test(s.id)) return s;
    localStorage.removeItem("discord");
  } catch {}
  return null;
}
var fotoRecienSubida = ""; // la foto que acabas de guardar: se ve al toque, sin esperar al bot
function miFotoPropia() {
  if (fotoRecienSubida && !enPrueba()) return fotoRecienSubida;
  if (enPrueba()) { try { return localStorage.getItem("perfil_foto_prueba") || ""; } catch { return ""; } }
  const s = sesionDiscord(), w = perfilYo && perfilYo.web;
  if (!s) return "";
  const clave = "mi_foto:" + s.id;
  if (w && "fotoV" in w) { // el bot ya contestó: manda lo suyo y queda guardado para la próxima
    const u = w.fotoV ? `${API}/api/foto/${s.id}?v=${w.fotoV}` : "";
    try { if (u) localStorage.setItem(clave, u); else localStorage.removeItem(clave); } catch {}
    return u;
  }
  try { return localStorage.getItem(clave) || ""; } catch { return ""; }
}
try { const s0 = sesionDiscord(), u0 = s0 && localStorage.getItem("mi_foto:" + s0.id); if (u0) { new Image().src = fotoChica(u0); setTimeout(() => { new Image().src = u0; }, 300); } } catch {}
// la foto de Discord de alguien (sin la de la página)
function fotoDiscordDe(s) {
  return s.avatar && /^(a_)?[0-9a-f]+$/.test(s.avatar)
    ? `https://cdn.discordapp.com/avatars/${s.id}/${s.avatar}.webp?size=512`
    : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(s.id) >> 22n) % 6n)}.png`;
}
// ¿esta foto es tuya? (la de Discord o la de la página): así en todos lados sale la misma, la de tu perfil
function esFotoMia(u) {
  const s = sesionDiscord();
  if (!s || !u) return false;
  u = String(u);
  return u.includes(`/avatars/${s.id}/`) || u.includes(`/api/foto/${s.id}`);
}
// las fotos de perfil de la página (sobre todo los GIF) en chiquito: para la barra, listas, "creador", etc.
// la grande queda solo para el perfil de arriba
function fotoChica(u) {
  u = String(u || "");
  return /\/api\/foto\/\d+/.test(u) && !/[?&]t=/.test(u) ? u + (u.includes("?") ? "&" : "?") + "t=96" : u;
}
// la última foto de la página que vimos de cada persona (id → dirección), así "creador" y las listas usan la misma
var fotosVistas = new Map();
function anotarFoto(u) {
  const m = /\/api\/foto\/(\d{15,21})\?v=(\d+)/.exec(String(u || ""));
  if (m) fotosVistas.set(m[1], `${API}/api/foto/${m[1]}?v=${m[2]}`);
}
function avatarDiscord(s, soloDiscord, grande) {
  let propia = !soloDiscord && typeof perfilYo !== "undefined" && miFotoPropia();
  if (propia && !grande) propia = fotoChica(propia);
  const url = fotoDiscordDe(s);
  // si tu foto de la página no carga, abajo queda la de Discord (y abajo de todo el degradé)
  if (propia) return `url("${propia}"), url("${url}"), linear-gradient(140deg,var(--lima),var(--azul))`;
  return `url("${url}"), linear-gradient(140deg,var(--lima),var(--azul))`; // si la foto no carga queda el degradé
}
// Index de otra persona: buscas por usuario o ID de Discord y se pinta su Index (lo que le falta queda gris)
var otraIdx = null; // { id, nombre, avatar, ids: Set }
function tituloIdx() {
  const s = sesionDiscord();
  const en = idioma === "en";
  const quien = otraIdx ? otraIdx.nombre : (s ? (s.nombre || s.usuario) : "");
  const t = campo("idx-titulo");
  if (t) t.textContent = quien ? tr("idx_de", { q: quien }) : tr("idx_title");
  const av = campo("idx-avatar");
  if (av) {
    av.hidden = !quien;
    const f = otraIdx ? (otraIdx.avatar ? `url("${otraIdx.avatar}"), linear-gradient(140deg,var(--lima),var(--azul))` : "") : (s ? avatarDiscord(s) : "");
    av.style.backgroundImage = f; av.style.backgroundSize = f ? "cover" : "";
  }
  campo("idx-mia").hidden = !otraIdx;
  if (otraIdx) campo("idx-msg").textContent = tr("idx_viendo", { q: otraIdx.nombre });
}
async function verOtraIdx(q) {
  q = q.trim();
  const msg = campo("idx-msg");
  if (!q) return;
  if (!enPrueba() && !(sesionDiscord() && sesionDiscord().tok)) { msg.textContent = tr("idx_login"); return; }
  msg.textContent = tr("idx_buscando");
  try {
    let d;
    if (enPrueba()) d = { id: "0", nombre: q.replace(/^@/, ""), avatar: null, ids: catalogo.filter(() => Math.random() < .4).map(c => String(c[8] ?? claveCat(c))) };
    else d = await api("/api/index/" + encodeURIComponent(q), true);
    otraIdx = { id: d.id, nombre: d.nombre || d.usuario, avatar: d.avatar, ids: new Set((d.ids || []).map(String)) };
    tituloIdx(); pintarIdx(1);
  } catch (e) { msg.textContent = tr("idx_no"); }
}
campo("idx-otro").addEventListener("submit", e => { e.preventDefault(); verOtraIdx(campo("idx-quien").value); });
campo("idx-mia").addEventListener("click", () => { otraIdx = null; campo("idx-quien").value = ""; campo("idx-msg").textContent = ""; tituloIdx(); pintarIdx(1); });
// "Ver a otra persona" (inventario, Index y NFT list): un botón (o tocar la foto) abre un cuadrito para escribir el usuario
const CB = { inventario: ["inv", "cb_inv"], index: ["idx", "cb_idx"], nft: ["nft", "cb_nft"] };
let cbSec = null;
function abrirCambiar(sec) {
  cbSec = sec;
  const [pre, k] = CB[sec];
  campo("cb-t").textContent = tr("cb_t"); campo("cb-p").textContent = tr(k + "_p"); campo("cb-l").textContent = tr("cb_l");
  campo("cb-cerrar-t").textContent = tr("cb_cerrar"); campo("cb-mio").textContent = tr(k + "_mio"); campo("cb-ir").textContent = tr("cb_ir");
  campo("cb-quien").placeholder = tr("idx_ph");
  campo("cb-mio").hidden = campo(pre + "-mia").hidden; // "Mi inventario" solo si estás mirando el de otra persona
  campo("cb-quien").value = ""; campo("cb-ir").disabled = true;
  campo("cambiar").hidden = false;
  setTimeout(() => campo("cb-quien").focus(), 30);
}
function cerrarCambiar() { campo("cambiar").hidden = true; }
campo("cb-quien").addEventListener("input", () => { campo("cb-ir").disabled = !campo("cb-quien").value.trim(); });
campo("cb-form").addEventListener("submit", e => {
  e.preventDefault();
  const q = campo("cb-quien").value.trim();
  if (!q || !cbSec) return;
  const pre = CB[cbSec][0];
  campo(pre + "-quien").value = q;
  cerrarCambiar();
  campo(pre + "-otro").requestSubmit();
});
campo("cb-mio").addEventListener("click", () => { const pre = CB[cbSec][0]; cerrarCambiar(); campo(pre + "-mia").click(); });
campo("cb-cerrar").addEventListener("click", cerrarCambiar);
campo("cambiar").addEventListener("click", e => { if (e.target === campo("cambiar")) cerrarCambiar(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !campo("cambiar").hidden) cerrarCambiar(); });
for (const [sec, [pre]] of Object.entries(CB)) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "otro-b"; b.dataset.k = "cb_b_" + pre;
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="8" r="3.6"/><path d="M3.5 20c.6-3.6 3.3-5.6 6.5-5.6 1.2 0 2.3.3 3.2.8"/><circle cx="17.5" cy="16.5" r="2.6"/><path d="M19.4 18.4l2 2"/></svg><span></span>';
  // al lado de "Limpiar filtros" (en NFT queda donde estaba)
  const lim = { inv: "limpiar", idx: "xLimpiar" }[pre];
  if (lim && campo(lim)) { b.classList.add("en-filtros"); campo(lim).after(b); } else campo(pre + "-otro").prepend(b);
  b.addEventListener("click", () => abrirCambiar(sec));
}
function textosOtroB() { for (const b of document.querySelectorAll(".otro-b span")) { const k = b.closest(".otro-b").dataset.k; b.textContent = tr(k) || tr("cb_b"); } }
textosOtroB();
// inventario de otra persona
var otroInv = null; // { id, nombre, avatar, cartas, items }
function tituloInv() {
  const s = sesionDiscord();
  const en = idioma === "en";
  const quien = otroInv ? otroInv.nombre : (s ? (s.nombre || s.usuario) : (en ? "user" : "usuario"));
  campo("inv-titulo").textContent = en ? `${quien}'s inventory` : `Inventario de ${quien}`;
  if (otroInv) {
    const f = otroInv.avatar ? `url("${otroInv.avatar}"), linear-gradient(140deg,var(--lima),var(--azul))` : "linear-gradient(140deg,var(--lima),var(--azul))";
    campo("inv-avatar").style.backgroundImage = f; campo("inv-avatar").style.backgroundSize = "cover";
    campo("inv-msg").textContent = tr("inv_viendo", { q: otroInv.nombre });
  }
  campo("inv-mia").hidden = !otroInv;
}
async function verOtroInv(q, callado) {
  q = q.trim();
  const msg = campo("inv-msg");
  if (!q) return;
  if (!enPrueba() && !(sesionDiscord() && sesionDiscord().tok)) { msg.textContent = tr("idx_login"); return; }
  if (!callado) msg.textContent = tr("idx_buscando");
  try {
    let d;
    if (enPrueba()) d = { id: "0", nombre: q.replace(/^@/, ""), avatar: null, cartas: inventario.filter(() => Math.random() < .6).map(c => c[10] || null).filter(Boolean), items: { packs: [], otros: [] }, prueba: inventario.filter(() => Math.random() < .6) };
    else d = await api("/api/inv/" + encodeURIComponent(q), true);
    const cartas = d.prueba ? d.prueba : (d.cartas || []).map(c => { const [a, b] = coloresDe(c.id); return [c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]; });
    if (callado && (!otroInv || (String(otroInv.id) !== String(d.id) && otroInv.q !== q))) return; // ya te fuiste a otro lado
    otroInv = { id: d.id, nombre: d.nombre || d.usuario, avatar: d.avatar, cartas, items: d.items || { packs: [], otros: [] } };
    tituloInv(); pintar(callado ? (pintar.pag || 1) : 1);
  } catch (e) { if (!callado || (otroInv && otroInv.cargando)) msg.textContent = tr("idx_no"); }
}
campo("inv-otro").addEventListener("submit", e => { e.preventDefault(); verOtroInv(campo("inv-quien").value); });
campo("inv-mia").addEventListener("click", () => { otroInv = null; campo("inv-quien").value = ""; campo("inv-msg").textContent = ""; pintarSesion(); pintar(1); });
function pintarSesion() {
  const s = sesionDiscord();
  // Inventario sin sesión: en vez de las cartas, un cartel para iniciar sesión
  const en = idioma === "en";
  // Inventario e Índice sin sesión: en vez de las cartas, un cartel para iniciar sesión
  const textosLogin = {
    inv: en ? ["See your inventory", "Log in with Discord to see your Martin cards, copies and coins."] : ["Mira tu inventario", "Inicia sesión con Discord para ver tus cartas de Martin, tus copias y tus monedas."],
    ccs: en ? ["See your CCs", "Log in with Discord to see your Completion Cards."] : ["Mira tus CCs", "Inicia sesión con Discord para ver tus Completion Cards."],
    nft: en ? ["Your NFT", "Log in with Discord to choose your NFT."] : ["Tus NFT", "Inicia sesión con Discord para elegir tus NFT."],
    idx: en ? ["See your Index", "Log in with Discord to see which cards you have and which you're missing."] : ["Mira tu Index", "Inicia sesión con Discord para ver qué cartas tienes y cuáles te faltan."]
  };
  for (const caja of document.querySelectorAll(".inv-login")) {
    caja.hidden = !!s;
    // sin sesión se esconde todo lo de la sección (filtros, listas, progreso...) menos este cartel
    for (const el of caja.parentElement.children) if (el !== caja) el.style.setProperty("display", s ? "" : "none", s ? "" : "important");
    const [t, p] = textosLogin[caja.dataset.que];
    caja.querySelector(".il-t").textContent = t;
    caja.querySelector(".il-p").textContent = p;
    caja.querySelector(".il-b").textContent = en ? "Log in with Discord" : "Iniciar sesión con Discord";
  }
  if (typeof pintarNft === "function" && campo("nft-agregar")) pintarNft();
  if (typeof pintarCcs === "function") pintarCcs(pintarCcs.pag || 1);
  campo("cu-entrar").hidden = !!s;
  campo("cu-salir").hidden = !s;
  campo("cu-quien").hidden = !s;
  // sin sesión: en la barra solo el botón "Iniciar sesión"; con sesión: tu foto (con el menú y "Cerrar sesión") y la campanita
  campo("nav-entrar").hidden = !!s;
  yo.hidden = !s;
  campo("acciones").classList.toggle("sin-cuenta", !s && !enPrueba()); // sin sesión no se muestran drop, work, etc.
  const campanita = document.querySelector("nav a.campana");
  if (campanita) campanita.hidden = !s;
  campo("cu-nombre").textContent = s ? s.nombre : "";
  campo("cu-usuario").textContent = s ? "@" + s.usuario : "";
  if (!otroPerfil) { // mirando el perfil de otra persona, su nombre no se pisa con el tuyo
    campo("perfil-nombre").textContent = s ? s.nombre : "usuario";
    campo("perfil-handle").textContent = "@" + (s ? s.usuario : "usuario");
  }
  // título del inventario con tu nombre de Discord
  const fondo = s ? avatarDiscord(s) : "", fondoGrande = s ? avatarDiscord(s, false, true) : "";
  const avPerfil = otroPerfil ? null : document.querySelector("#perfil .avatar");
  for (const el of [yo.querySelector(".yo-f"), campo("cu-foto"), avPerfil, ...document.querySelectorAll(".inv-avatar")]) {
    if (!el) continue;
    el.style.backgroundImage = el === avPerfil ? fondoGrande : fondo;
    el.style.backgroundSize = fondo ? "cover" : "";
  }
  tituloIdx(); tituloInv();
  try { tituloNft(); } catch {}
  if (s) for (const id of ["gente-yo-f", "nd-av", "cj-av"]) { const el = campo(id); if (el && el.style.backgroundImage) el.style.backgroundImage = fondo; }
  document.documentElement.classList.remove("con-sesion", "sin-sesion"); // de acá en más manda lo de arriba
}
for (const id of ["cu-entrar", "nav-entrar"]) campo(id).addEventListener("click", e => {
  if (!/^\d{15,22}$/.test(DISCORD_CLIENT_ID)) {
    e.preventDefault();
    campo("cu-aviso").textContent = tr("u_falta_id");
    if (id === "nav-entrar") {
      const t = campo(id).querySelector("span");
      t.textContent = tr("u_falta_corto");
      setTimeout(() => { t.textContent = tr("u_entrar_nav"); }, 2500);
    }
    return;
  }
  const st = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, "0")).join("");
  try { localStorage.setItem("discord_state", st); } catch {}
  campo(id).href = "https://discord.com/oauth2/authorize?" + new URLSearchParams({
    client_id: DISCORD_CLIENT_ID, response_type: "token", redirect_uri: redirectDiscord(), scope: "identify", state: st
  });
});
campo("cu-salir").addEventListener("click", () => {
  ponerPrueba(false);
  try { localStorage.removeItem("discord"); for (const k of Object.keys(localStorage)) if (k.startsWith("yo_")) localStorage.removeItem(k); } catch {}
  ultimoYo = null; try { if (self.caches) caches.delete("martin-datos"); } catch {}
  pintarSesion();
  abrirCuenta(false);
  cargarYo();
});
// al volver de Discord la dirección trae #access_token=...: se lee, se borra de la barra y se piden tus datos a Discord
(async () => {
  const h = new URLSearchParams(location.hash.slice(1));
  const tok = h.get("access_token");
  if (!tok && !h.get("error")) return;
  let st = null;
  try { st = localStorage.getItem("discord_state"); localStorage.removeItem("discord_state"); } catch {}
  try { history.replaceState(null, "", location.pathname + location.search + "#perfil"); } catch { location.hash = "perfil"; }
  dispatchEvent(new HashChangeEvent("hashchange"));
  try {
    if (!tok) throw new Error("Discord respondió: " + (h.get("error_description") || h.get("error")));
    // si no quedó guardado el código de control (pasa en algunos navegadores) se sigue igual; si quedó y no coincide, se corta
    if (st && h.get("state") !== st) throw new Error("estado distinto");
    // tus cartas se piden YA, al mismo tiempo que tu nombre de Discord (antes esperaba a Discord y después al catálogo)
    await null; // (deja terminar de leer la página, así ya existe la dirección de la API)
    const yoYa = fetch(API + "/api/yo", { headers: { Authorization: "Bearer " + tok } }).then(x => { if (!x.ok) throw new Error("/api/yo " + x.status); return x.json(); });
    yoEnCamino = yoYa; yoYa.catch(() => {}).finally(() => setTimeout(() => { if (yoEnCamino === yoYa) yoEnCamino = null; }, 0));
    const r = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: "Bearer " + tok } });
    if (!r.ok) throw new Error(r.status);
    const u = await r.json();
    localStorage.setItem("discord", JSON.stringify({ tok, id: u.id, usuario: u.username, nombre: u.global_name || u.username, avatar: u.avatar,
      vence: Date.now() + (+h.get("expires_in") || 604800) * 1000 }));
  } catch (err) {
    console.warn("Login con Discord:", err);
    abrirCuenta(true);
    campo("cu-aviso").textContent = tr("u_login_error");
  }
  pintarSesion();
  cargarYo(); // trae tus cartas reales del bot
})();
pintarSesion();
// ===== DATOS REALES DEL BOT =====
// La página le pide los datos a la API de Martin (que corre junto al bot en Cybrancee) a través del puente de Cloudflare.
// Si la API no responde, quedan los datos de ejemplo de arriba.
var API = "https://martin-api.julirome2008.workers.dev";
var modoReal = false;
var copiasPedidas = new Set();
var indiceCat = new Map(); // id de la carta (ej. LSYUUN1) → posición en el catálogo
function coloresDe(t) {
  let h = 7;
  for (const ch of t) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [`hsl(${h % 360} 85% 72%)`, `hsl(${(h >>> 9) % 360} 70% 28%)`];
}
function imgApi(u) { if (u && esLocal(u)) return u; try { return u ? API + new URL(u).pathname : ""; } catch { return ""; } }
async function api(ruta, conLogin) {
  const s = sesionDiscord();
  const r = await fetch(API + ruta, { headers: conLogin && s && s.tok ? { Authorization: "Bearer " + s.tok } : {} });
  if (!r.ok) throw new Error(ruta + " " + r.status);
  return r.json();
}
function repintarTodo() { pintar(); pintarRecientes(); pintarIdx(1); pintarBusqueda(); if (typeof pintarNft === "function") pintarNft(); pintarCcs(1);  if (location.hash === "#mercado") try { pintarMercado(pintarMercado.pag || 1); } catch {} }
// lo guardado en este navegador: si no entra en el localStorage (pasa con inventarios grandes), va a la caché del navegador
async function leerGuardado(k) {
  try { const v = localStorage.getItem(k); if (v != null) return v; } catch {}
  try { if (self.caches) { const r = await caches.match("/__martin/" + k); if (r) return await r.text(); } } catch {}
  return null;
}
function guardarGrande(k, texto) {
  try { localStorage.setItem(k, texto); return; } catch {}
  try { localStorage.removeItem(k); } catch {}
  try { if (self.caches) caches.open("martin-datos").then(c => c.put("/__martin/" + k, new Response(texto))).catch(() => {}); } catch {}
}
// pide /api/yo una sola vez aunque lo llamen de varios lados a la vez
var yoEnCamino = null, ultimoYo = null;
function pedirYo(nuevo) {
  // "nuevo": acabas de ganar algo, así que no sirve una respuesta que ya venía en camino (podría ser de antes)
  if (!yoEnCamino || nuevo) { const pr = api("/api/yo", true).finally(() => { setTimeout(() => { if (yoEnCamino === pr) yoEnCamino = null; }, 0); }); yoEnCamino = pr; }
  return yoEnCamino;
}
// tu inventario, tus monedas y tus tinkets (hace falta haber iniciado sesión con Discord)
async function cargarYo(forzar) {
  pintarBotonPrueba();
  // con sesión ya se muestran tus cartas aunque el catálogo todavía no haya llegado
  if (!modoReal && !(!enPrueba() && sesionDiscord() && sesionDiscord().tok)) return;
  const s = sesionDiscord();
  if (enPrueba()) return aplicarYo(datosPrueba());
  if (!(s && s.tok)) return aplicarYo(null);
  // tu inventario queda guardado en este navegador: aparece al toque y después se actualiza con lo que manda el bot
  const clave = "yo_" + s.id;
  // si recién llegaron tus datos (hace menos de un minuto), se usan esos sin pedirlos otra vez
  if (!forzar && ultimoYo && ultimoYo.id === s.id && Date.now() - ultimoYo.t < 60e3) return aplicarYo(ultimoYo.datos);
  let guardado = null;
  if (ultimoYo && ultimoYo.id === s.id) guardado = ultimoYo.texto;
  else {
    guardado = await leerGuardado(clave);
    if (guardado) { try { aplicarYo(JSON.parse(guardado)); } catch { guardado = null; } }
  }
  try {
    const datos = await pedirYo(forzar);
    const texto = JSON.stringify(datos);
    ultimoYo = { id: s.id, t: Date.now(), texto, datos };
    try { (window.requestIdleCallback || setTimeout)(() => { try { mkPrecargar(); } catch {} }, { timeout: 2500 }); } catch {}
    if (texto === guardado) return; // no cambió nada
    aplicarYo(datos);
    guardarGrande(clave, texto);
  } catch (e) { console.warn("API /api/yo:", e); if (!guardado) aplicarYo(null); }
}
// en el celu la pestaña queda abierta de fondo: cuando volvés a la página se traen tus datos de nuevo (lo que cambiaste en la compu aparece solo)
function refrescarAlVolver() {
  const s = sesionDiscord();
  if (document.visibilityState !== "visible" || !modoReal || enPrueba() || !(s && s.tok)) return;
  if (ultimoYo && Date.now() - ultimoYo.t < 20e3) return;
  cargarYo(true).catch(() => {});
}
document.addEventListener("visibilitychange", refrescarAlVolver);
addEventListener("pageshow", e => { if (e.persisted) refrescarAlVolver(); });
addEventListener("focus", refrescarAlVolver);
// lo que regalaste hace poco: si el bot tarda en enterarse, no vuelve a aparecer en tu inventario
var rgDados = new Map(); // código → cuándo
var notaLocal = null; // { web: { nota, cancion, notaColor }, hasta }
// TOP: los primeros en cowons, tinkets, packs, y quién tiene más cartas de un grupo o de un idol
const TP_TXT = {
  es: { cowons: "Cowons", tinkets: "Tickets", packs: "Packs", cartas: "Cartas", nota: "Se actualiza cada 10 minutos", grupoPh: "aespa", idolPh: "Karina", lGrupo: "Grupo", lIdol: "Idol",
        ayuda: "Vacío muestra todas las cartas del bot (eras y eventos, sin customs). Pon un grupo, un idol o los dos.",
        u: { cowons: "cowons", tinkets: "tickets", packs: "packs", cartas: "cartas" }, cargando: "Cargando…", nadie: "Todavía no hay nadie aquí.", error: "El bot no respondió. Prueba de nuevo.", elegi: "Elige un grupo o un idol.",
        orden: { cartas: "Más cartas", progreso: "Progreso", primero: "Primero en completar" }, nadieAll: "Nadie lo completó todavía.", ordenPor: "Ordenar por" },
  en: { cowons: "Cowons", tinkets: "Tickets", packs: "Packs", cartas: "Cards", nota: "Updates every 10 minutes", grupoPh: "aespa", idolPh: "Karina", lGrupo: "Group", lIdol: "Idol",
        ayuda: "Empty shows every card in the bot (eras and events, no customs). Type a group, an idol or both.",
        u: { cowons: "cowons", tinkets: "tickets", packs: "packs", cartas: "cards" }, cargando: "Loading…", nadie: "Nobody here yet.", error: "The bot didn't answer. Try again.", elegi: "Pick a group or an idol.",
        orden: { cartas: "Most cards", progreso: "Progress", primero: "First to complete" }, nadieAll: "Nobody has completed it yet.", ordenPor: "Sort by" },
};
let tpTipo = "cartas";
const tpCache = new Map();
// lo último que viste del Top queda guardado: al volver aparece al toque y se actualiza de fondo
try { for (const [k, v] of JSON.parse(localStorage.getItem("top_cache") || "[]")) if (v && Date.now() - v.t < 864e5) tpCache.set(k, { l: v.l, t: 0 }); } catch {}
function tpGuardar() { try { localStorage.setItem("top_cache", JSON.stringify([...tpCache].slice(-12).map(([k, v]) => [k, { l: v.l, t: v.t || Date.now() }]))); } catch {} }
const tpT = () => TP_TXT[idioma === "en" ? "en" : "es"];
// para Grupos e Idols arranca con el que más tienes (o el más común del Index)
function tpPorDefecto(col) {
  const n = new Map();
  for (const c of (inventario.length ? inventario : catalogo)) if (c[col]) n.set(c[col], (n.get(c[col]) || 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}
function tpPrueba(tipo, q) {
  const nombres = ["minji.luv", "haerin_cat", "wonyoungism", "karinabby", "yujin.ssi", "danielle_m", "sakura.cherry", "jiwoo☆", "lunacollects", "cortis.fan", "rome", "yuqi_vibes", "bbangsaz", "kiki.daisy", "ivedive"];
  const base = { cowons: 900000, tinkets: 3000, packs: 60, grupo: 400, idol: 120 }[tipo] || 100;
  let x = [...(tipo + q)].reduce((a, c) => a + c.charCodeAt(0), 0);
  const l = nombres.map((u, i) => { x = (x * 9301 + 49297) % 233280; return { id: "", usuario: u, nombre: u, avatar: null, n: Math.max(1, Math.round(base / (1 + i * .55) * (.8 + x / 233280 * .4))) }; }).sort((a, b) => b.n - a.n);
  const orden = campo("tpOrden").value;
  if (tipo === "cartas") {
    const total = campo("tpIdol").value.trim() ? 12 : campo("tpGrupo").value.trim() ? 48 : 2400;
    const conProg = l.map((y, i) => ({ ...y, copias: y.n, total, distintas: i < 4 ? total : Math.max(1, total - Math.floor(i * 1.3)) }));
    if (orden === "progreso") return conProg.sort((a, b) => b.distintas - a.distintas).map(y => ({ ...y, n: y.distintas })).slice(0, 10);
    if (orden === "primero") return conProg.sort((a, b) => b.distintas - a.distintas).slice(0, 10).map((y, i) => ({ ...y, n: y.distintas, fecha: y.distintas >= total ? Date.now() - (300 - i * 37) * 864e5 : null }));
    return conProg.slice(0, 10);
  }
  return l.slice(0, 10);
}
function pintarTop() {
  const t = tpT(), en = idioma === "en";
  campo("tp-nota").textContent = t.nota;
  for (const b of campo("tp-tabs").children) { b.textContent = t[b.dataset.tp]; b.setAttribute("aria-selected", b.dataset.tp === tpTipo); }
  const porNombre = tpTipo === "cartas";
  campo("tp-busca").hidden = !porNombre;
  campo("tp-l-g").textContent = t.lGrupo; campo("tp-l-i").textContent = t.lIdol; campo("tp-l-o").textContent = t.ordenPor; campo("tp-ayuda").textContent = t.ayuda;
  const sel = campo("tpOrden"); sel.setAttribute("aria-label", t.ordenPor); for (const o of sel.options) o.textContent = t.orden[o.value];
  const orden = porNombre ? sel.value : "";
  campo("tpGrupo").placeholder = t.grupoPh; campo("tpIdol").placeholder = t.idolPh;
  const grupo = porNombre ? campo("tpGrupo").value.trim() : "", idol = porNombre ? campo("tpIdol").value.trim() : "";
  // mientras escribes, solo se busca cuando lo escrito ya es un grupo/idol que existe (así no se piden cosas a medias)
  if (porNombre && pintarTop.escribiendo && catalogo.length) {
    const existe = (v, col) => !v || catalogo.some(c => String(c[col] || "").toLowerCase() === v.toLowerCase());
    if (!existe(grupo, 1) || !existe(idol, 0)) { pintarTop.escribiendo = false; return; }
  }
  const q = [grupo, idol].filter(Boolean).join("|");
  const clave = tpTipo + "|" + q.toLowerCase() + "|" + orden, n = (pintarTop.n || 0) + 1; pintarTop.n = n;
  const mostrar = (lista, msj) => {
    if (n !== pintarTop.n) return;
    const u = t.u[tpTipo], fmt = v => Number(v || 0).toLocaleString(en ? "en-US" : "es-AR");
    // grupos e idols: al lado sale "Completa" o cuánto te falta (en %)
    const insignia = x => {
      if (!orden || !x.total) return "";
      const d = x.distintas ?? (orden === "cartas" ? null : x.n);
      if (d == null) return "";
      return d >= x.total ? `<em class="tp-ok">🏆 ${en ? "Complete" : "Completa"}</em>` : `<em class="tp-pct">${Math.min(99, Math.floor(d / x.total * 100))} %</em>`;
    };
    const valor = x => `<span class="tp-v"><b>${fmt(orden ? (x.copias ?? x.n) : x.n)}</b> ${u}</span>` + insignia(x);
    const dia = f => new Date(f).toLocaleDateString(en ? "en-US" : "es-AR", { day: "numeric", month: "short", year: "numeric" });
    const fila = (x, i) => `<span class="dueno" role="link" tabindex="0" data-quien="${apEsc(x.id || "")}" title="${apEsc(x.nombre || "")}">${iconoDueno(x.usuario || x.nombre, x.avatar, x.id)}<span>${apEsc(x.usuario || x.nombre)}</span></span>`;
    // "Primero en completar": una lista (sin podio) con medallas y la fecha abajo del nombre
    const enLista = false;
    const fecha = x => x.fecha ? `<small class="tp-fecha"><span class="tp-fl">${en ? "Completed on" : "Completada el"} </span>${dia(x.fecha)}</small>` : "";
    campo("top").classList.toggle("tp-solo-lista", enLista);
    if (enLista) {
      campo("tp-podio").replaceChildren();
      campo("tp-lista").innerHTML = lista.slice(0, 10).map((x, i) => `<li class="tp-l${i < 3 ? " tp-m" + (i + 1) : ""}"><b class="tp-pos">${i < 3 ? ["🥇", "🥈", "🥉"][i] : "#" + (i + 1)}</b><span class="tp-quien">${fila(x, i)}${x.fecha ? `<small class="tp-fecha"><span class="tp-fl">${en ? "Completed on" : "Completada el"} </span>${dia(x.fecha)}</small>` : ""}</span><span class="tp-n">${valor(x)}</span></li>`).join("");
      campo("tp-vacio").hidden = !!lista.length; campo("tp-vacio").textContent = msj || t.nadie;
      return;
    }
    // así al tocar a alguien su perfil abre al toque con su nombre y foto, y los 3 primeros ya se piden de fondo
    for (const x of lista) if (x.id && !perfilPista.has(String(x.id))) perfilPista.set(String(x.id), { usuario: x.usuario, nombre: x.nombre, avatar: x.avatar });
    setTimeout(() => { for (const x of lista.slice(0, 3)) if (x.id) try { pedirPerfil(x.id); } catch {} }, 400);
    const podio = lista.slice(0, 3);
    campo("tp-podio").replaceChildren(...[1, 0, 2].filter(i => podio[i]).map(i => {
      const x = podio[i], d = document.createElement("div");
      d.className = "tp-p tp-p" + (i + 1);
      d.innerHTML = `<b class="tp-pos">${i + 1}</b>${fila(x, i)}${fecha(x)}<span class="tp-n">${valor(x)}</span>`;
      return d;
    }));
    campo("tp-lista").innerHTML = lista.slice(3, 10).map((x, i) => `<li><b class="tp-pos">${i + 4}</b><span class="tp-quien">${fila(x, i + 3)}${fecha(x)}</span><span class="tp-n">${valor(x)}</span></li>`).join("");
    campo("tp-vacio").hidden = !!lista.length; campo("tp-vacio").textContent = msj || (orden === "primero" ? t.nadieAll : t.nadie);
  };
  if (enPrueba() || !(typeof API === "string")) return mostrar(tpPrueba(tpTipo, q));
  const g = tpCache.get(clave);
  if (g) { mostrar(g.l); if (Date.now() - g.t < 120e3) return; }
  else { campo("tp-podio").replaceChildren(); campo("tp-lista").textContent = ""; campo("tp-vacio").hidden = false; campo("tp-vacio").textContent = t.cargando; }
  clearTimeout(pintarTop.t);
  pintarTop.t = setTimeout(() => api("/api/top?" + new URLSearchParams(porNombre ? { tipo: "cartas", grupo, idol, orden } : { tipo: tpTipo })).then(r => {
    const l = (r && r.lista) || []; tpCache.delete(clave); tpCache.set(clave, { l, t: Date.now() }); if (!enPrueba()) tpGuardar(); mostrar(l);
  }).catch(e => { console.warn("API /api/top:", e); if (!g) mostrar([], t.error); }), g || !pintarTop.escribiendo ? 0 : 300);
  pintarTop.escribiendo = false;
}
campo("tp-tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tp]"); if (!b) return; tpTipo = b.dataset.tp; pintarTop(); });
campo("tpOrden").addEventListener("change", () => pintarTop());
campo("tp-busca").addEventListener("submit", e => { e.preventDefault(); pintarTop(); });
for (const id of ["tpGrupo", "tpIdol"]) campo(id).addEventListener("input", () => { pintarTop.tocado = true; pintarTop.escribiendo = true; pintarTop(); });
sugerencias({ tpGrupo: 1, tpIdol: 0 }, catalogo, () => pintarTop());
addEventListener("hashchange", () => { if (location.hash === "#top") pintarTop(); });
if (location.hash === "#top") setTimeout(pintarTop, 0);
// el botoncito de membresía del menú de cuenta: si tienes una, sale su logo (la foto del plan con sus colores)
var miMemb = "";
// los logos (las gemitas de cada plan, sacadas de sus fotos)
const GEMA_MEMB = {"lullaby": "img/6c1e50abb777.webp", "go": "img/fc8797f01fe3.webp", "fashion": "img/5a231bc106ac.webp"};
function pintarMembYo() {
  const a = document.querySelector("#cu-quien .cu-memb"); if (!a) return;
  let i = -1; try { i = CLAVES_MEMB.indexOf(miMemb); } catch { return; }
  const m = i >= 0 && membresias[i];
  if (!a._ico) a._ico = a.querySelector("svg");
  a.classList.toggle("tiene", !!m);
  if (m) {
    a.style.setProperty("--a", m[3]); a.style.setProperty("--b", m[4]);
    let f = a.querySelector(".cu-memb-f"); if (!f) { f = document.createElement("span"); f.className = "cu-memb-f"; f.setAttribute("aria-hidden", "true"); a.prepend(f); }
    f.style.backgroundImage = `url("${GEMA_MEMB[miMemb]}")`;
    if (a._ico) a._ico.hidden = true;
    a.title = L(m[0]); const sp = a.querySelector("span:not(.cu-memb-f)"); sp.textContent = L(m[0]); a.removeAttribute("data-i18n-title"); sp.removeAttribute("data-i18n");
  } else {
    const f = a.querySelector(".cu-memb-f"); if (f) f.remove();
    if (a._ico) a._ico.hidden = false;
    a.setAttribute("data-i18n-title", "u_nomem"); a.querySelector("span:not(.cu-memb-f)").setAttribute("data-i18n", "u_nomem");
    a.title = tr("u_nomem"); a.querySelector("span:not(.cu-memb-f)").textContent = tr("u_nomem");
  }
}
function aplicarYo(datos) {
  miMemb = (datos && typeof datos.membresia === "string") ? datos.membresia : "";
  try { pintarMembYo(); } catch {}
  if (datos && notaLocal && Date.now() < notaLocal.hasta) datos.web = { ...(datos.web || {}), ...notaLocal.web };
  const s = sesionDiscord();
  inventario.length = 0;
  // lo que ganaste hace menos de un minuto con un comando, si el bot todavía no lo devuelve
  try {
    while (cwRecientes.length && Date.now() - cwRecientes[0].t > 60e3) cwRecientes.shift();
    if (datos && cwRecientes.length && !otroInv) {
      const ya = new Set((datos.cartas || []).map(c => c.codigo));
      const faltan = cwRecientes.map(x => x.c).filter(c => !ya.has(c.codigo));
      if (faltan.length) datos.cartas = [...faltan, ...(datos.cartas || [])];
    }
  } catch {}
  for (const [k, t] of rgDados) if (Date.now() - t > 10 * 60e3) rgDados.delete(k);
  if (datos && datos.items && Array.isArray(datos.items.packs) && rgDados.size) datos.items.packs = datos.items.packs.filter(p => !rgDados.has(p.codigo));
  for (const c of (datos && datos.cartas) || []) {
    if (rgDados.size && rgDados.has(c.codigo)) continue;
    const [a, b] = coloresDe(c.id);
    inventario.push([c.idol, c.grupo, c.era, c.rareza, c.copia, a, b, imgApi(c.img), c.evento, c.nft, c]);
  }
  // tus CCs (Completion Cards): en el modo prueba, la mitad al azar
  misCcs.clear();
  for (const id of (datos && datos.ccs) || []) misCcs.add(String(id));
  if (enPrueba()) for (const c of ccsTodas) if (Math.random() < .5) misCcs.add(c.id);
  DEMO.dueno = s ? s.usuario : "usuario";
  misItems = { packs: (datos && datos.items && datos.items.packs) || [], otros: (datos && datos.items && datos.items.otros) || [] };
  try { anotarPacks(misItems.packs); } catch {}
  perfilYo = datos;
  try { if (perfilYo) bajarAjustes(perfilYo.web); } catch {}
  if (perfilYo) {
    // tus favoritas salen del bot (así son las mismas en la compu y en el celu); lo guardado en este navegador es solo por si el bot no responde
    if (perfilYo.web && Array.isArray(perfilYo.web.favs) && (perfilYo.web.favs.length || !enPrueba())) {
      const st = Number(perfilYo.web.favsT) || 0, lt = favsT(), mias = favsPerfil();
      if (st >= lt || !lt) { guardarFavs(perfilYo.web.favs.slice(0, 30)); if (st) favsT(st); }
      else if (mias.join("|") !== perfilYo.web.favs.join("|")) {
        // las de este navegador son más nuevas (el bot no se enteró): se quedan y se le vuelven a mandar
        perfilYo.web = { ...perfilYo.web, favs: mias, favsT: lt };
        if (!enPrueba()) { clearTimeout(aplicarYo.reenvio); aplicarYo.reenvio = setTimeout(() => { try { guardarPerfilWeb({ reenvio: true }, true); } catch {} }, 1500); }
      }
    }
    if (enPrueba()) { if (perfilYo.seguidores == null) { perfilYo.seguidores = 140; perfilYo.seguidos = 755; } try { const n = localStorage.getItem("perfil_nota_prueba"); if (n) perfilYo.web = { ...(perfilYo.web || {}), nota: n }; const c = localStorage.getItem("perfil_cancion_prueba"); if (c) perfilYo.web = { ...(perfilYo.web || {}), cancion: JSON.parse(c) }; const nc = localStorage.getItem("perfil_notacolor_prueba"); if (nc) perfilYo.web = { ...(perfilYo.web || {}), notaColor: nc }; } catch {} }
    if (enPrueba()) { const w = webLocal(); if (w.bio) perfilYo.bio = w.bio; if (w.color) perfilYo.web = { ...(perfilYo.web || {}), color: w.color }; if (w.acento) perfilYo.web = { ...(perfilYo.web || {}), acento: w.acento }; if (w.fondo) perfilYo.web = { ...(perfilYo.web || {}), fondo: w.fondo }; }
  }
  try { pintarRecientes(); } catch {}
  DEMO.monedas = datos ? datos.coins : 0;
  DEMO.tickets = datos ? datos.tinkets : 0;
  // en la Búsqueda empiezan tus copias; las de los demás se piden al filtrar (ver pedirCopias)
  copias.length = 0;
  copiasPedidas.clear();
  for (const m of inventario) {
    const i = indiceCat.get(m[10].id);
    if (i !== undefined) copias.push({ i, n: m[4], dueno: DEMO.dueno, tuya: true, nft: !!m[9], meta: m[10] });
  }
  nftDelBot = datos && datos.nft && !enPrueba() ? nftDeListas(datos.nft) : null;
  marcarMisCopias();
  repintarTodo();
  try { pintarSesion(); } catch {} // tu foto de la página, en todos lados
  try { cargarNotis(); } catch {} // la campanita (en el modo prueba, el numerito sale al toque)
  precargarInventario();
}
// todas las fotos chiquitas de tu inventario se van bajando de a poco en segundo plano: así al filtrar por grupo, era, etc. ya están y aparecen al toque
function precargarInventario() { if (!enPrueba()) precargarLote("inv", inventario.map(c => [c[7], c[3]]), 3000); }
// baja de a poco (de a 12, cuando la página está tranquila) una lista de fotos chiquitas; cada lista con su nombre, así una nueva reemplaza a la vieja
function precargarLote(nombre, lista, max) {
  const lotes = precargarLote.l || (precargarLote.l = {});
  clearTimeout(lotes[nombre]);
  const fotos = lista.filter(([u]) => u && !yaPrecargadas.has(mini(u))).slice(0, max || 600);
  let i = 0;
  const tanda = () => {
    if (i >= fotos.length || document.hidden) return;
    precargar(fotos.slice(i, i + 12)); i += 12;
    lotes[nombre] = setTimeout(() => window.requestIdleCallback ? requestIdleCallback(tanda, { timeout: 1000 }) : tanda(), 350);
  };
  lotes[nombre] = setTimeout(tanda, 1500); // primero carga lo que estás viendo
}
// CCs (Completion Cards): se consiguen al completar una era. ccsTodas = todas las del bot; misCcs = las tuyas
var ccsTodas = [];
var misCcs = new Set();
var CCS_TXT = {
  es: { titulo: "Tus CCs", que: "Las Completion Cards se consiguen al completar una era.", buscar: "Buscar grupo, era o idol", faltan: "Ocultar completadas",
    cuenta: "{a} de {b}", ninguna: "Todavía no tienes CCs. ¡Completa una era para conseguir la primera!", nada: "No hay CCs que coincidan.", sin: "Todavía no hay CCs para mostrar.", falta: "Falta", tengo: "✓ Tengo" },
  en: { titulo: "Your CCs", que: "Completion Cards are earned by completing an era.", buscar: "Search group, era or idol", faltan: "Hide completed",
    cuenta: "{a} of {b}", ninguna: "You don't have any CCs yet. Complete an era to get your first one!", nada: "No CCs match.", sin: "No CCs to show yet.", falta: "Missing", tengo: "✓ Owned" }
};
function pintarCcs(irA) {
  if (!CCS_TXT) return;
  const t = k => CCS_TXT[idioma === "en" ? "en" : "es"][k];
  pintarCcs.pag = typeof irA === "number" ? irA : 1;
  campo("ccs-titulo").textContent = t("titulo");
  campo("ccs-que").textContent = t("que");
  campo("ccs-faltan-t").textContent = t("faltan");
  const [fi, fg, fe] = ["cIdol", "cGrupo", "cEra"].map(id => campo(id).value.trim().toLowerCase());
  const busco = fi || fg || fe;
  // como en el Index: el botón "Ocultar las que tengo" deja solo las que te faltan
  const ocultar = campo("ccs-faltan").getAttribute("aria-pressed") === "true";
  const todas = true;
  const lista = ccsTodas
    .filter(c => (!ocultar || !misCcs.has(c.id)) && coincide(c.idol || "", fi) && coincide(c.grupo || "", fg) && coincide(c.era || "", fe))
    .sort((a, b) => (misCcs.has(b.id) - misCcs.has(a.id)) || ABC(a.grupo, b.grupo) || ABC(a.era, b.era));
  const POR = 18; // 6 filas de 3
  const paginas = Math.max(1, Math.ceil(lista.length / POR));
  const pag = Math.min(paginas, Math.max(1, pintarCcs.pag));
  campo("cartas-ccs").replaceChildren(...lista.slice((pag - 1) * POR, pag * POR).map(c => {
    const [a, b] = coloresDe(c.id);
    const tengo = misCcs.has(c.id);
    return crearCarta({ nombre: c.era, r: 0, a, b, img: ccMini(c.img), falta: !tengo, // en compu común va la liviana; en pantallas nítidas, la de 800
      lineas: `<small>${c.idol ? c.idol + " · " : ""}${c.grupo}</small><small class="cc-id" title="ID">ID: <b>${c.id}</b></small>` + (todas ? `<small class="estado${tengo ? " tengo" : ""}">${tengo ? t("tengo") : t("falta")}</small>` : "") });
  }));
  if (!lista.length) campo("cartas-ccs").textContent = !ccsTodas.length ? t("sin") : busco || todas ? t("nada") : t("ninguna");
  campo("ccs-cuenta").textContent = t("cuenta").replace("{a}", ccsTodas.filter(c => misCcs.has(c.id)).length).replace("{b}", ccsTodas.length);
  armarPaginas(campo("pag-ccs"), pag, paginas, pintarCcs);
  // la página siguiente se baja de fondo, así al pasar ya está
  setTimeout(() => { for (const c of lista.slice(pag * POR, (pag + 1) * POR)) { const u = ccMini(c.img); if (u && !esLocal(u)) { const im = new Image(); im.decoding = "async"; im.src = u; } } }, 600);
}
function ccMini(u) { return typeof API === "string" && u && u.startsWith(API + "/img/cc/") && !u.includes("?") ? u + "?w=" + (((window.devicePixelRatio || 1) >= 1.2 || innerWidth > 1000) ? 800 : 320) : grandeApi(u); } // en pantallas grandes las cartas se ven anchas: va la de 800 para que no salga pixelada
for (const id of ["cIdol", "cGrupo", "cEra"]) campo(id).addEventListener("input", () => pintarCcs(1));
// sugerencias mientras escribes (como en el inventario): salen de las CCs del bot
var ccsFilas = [];
sugerencias({ cIdol: 0, cGrupo: 1, cEra: 2 }, ccsFilas, () => pintarCcs(1));
campo("cLimpiar").addEventListener("click", () => { for (const id of ["cIdol", "cGrupo", "cEra"]) campo(id).value = ""; pintarCcs(1); });
campo("ccs-faltan").addEventListener("click", e => {
  const b = e.currentTarget;
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  pintarCcs(1);
});
// todas las CCs del bot (no hace falta sesión): la lista guardada se muestra al toque y después se actualiza
try { const g = !enPrueba() && JSON.parse(localStorage.getItem("ccs_cache") || "null"); if (g && Array.isArray(g.l) && g.l.length) { ccsTodas = g.l; ccsFilas.length = 0; for (const c of ccsTodas) ccsFilas.push([c.idol, c.grupo, c.era]); setTimeout(() => { try { pintarCcs(1); } catch {} }, 0); } } catch {}
api("/api/ccs").then(lista => {
  ccsTodas = (lista || []).map(c => ({ id: String(c.id), grupo: c.grupo || "", era: c.era || "", idol: c.idol || "", img: /\/img\/cc\//.test(c.img || "") ? imgApi(c.img) : (c.img || "") })); // con el bot nuevo llegan en webp
  ccsFilas.length = 0;
  for (const c of ccsTodas) ccsFilas.push([c.idol, c.grupo, c.era]);
  if (enPrueba()) for (const c of ccsTodas) if (Math.random() < .5) misCcs.add(c.id);
  else try { localStorage.setItem("ccs_cache", JSON.stringify({ t: Date.now(), l: ccsTodas })); } catch {}
  pintarCcs(pintarCcs.pag || 1); pintarRecientes(); // el perfil muestra tu CC favorita
}).catch(e => {
  console.warn("API /api/ccs:", e);
  // vista de prueba (Claude): no se puede hablar con el bot, así que usa una copia de las CCs reales del bot
  if (!SIN_DEMO) {
    ccsTodas = CCS_PRUEBA.map(c => ({ id: String(c.id), grupo: c.grupo || "", era: c.era || "", idol: c.idol || "", img: c.img || "" }));
    ccsFilas.length = 0;
    for (const c of ccsTodas) ccsFilas.push([c.idol, c.grupo, c.era]);
    if (enPrueba()) for (const c of ccsTodas) if (Math.random() < .3) misCcs.add(c.id);
  }
  pintarCcs(1); pintarRecientes();
});
// copia de las CCs del bot (solo para la vista de prueba de Claude)
var CCS_PRUEBA = [{"id":"ENDABL","grupo":"ENHYPEN","era":"Dark Blood","idol":"","img":"https://cdn.imgchest.com/files/b467df801273.png"},{"id":"NMBLVA","grupo":"NMIXX","era":"Blue Valentine","idol":"","img":"https://cdn.imgchest.com/files/934f64d19d89.png"},{"id":"AEBTTG","grupo":"aespa","era":"Better Things","idol":"","img":"https://cdn.imgchest.com/files/be81a43d5521.png"},{"id":"BLPJUM","grupo":"BLACKPINK","era":"JUMP","idol":"","img":"https://cdn.imgchest.com/files/868d92622766.png"},{"id":"82MAON","grupo":"82MAJOR","era":"ON","idol":"","img":"https://cdn.imgchest.com/files/84d8734b4e1c.png"},{"id":"8TELHE","grupo":"8TURN","era":"ELECTRIC HEART","idol":"","img":"https://cdn.imgchest.com/files/f285962f6314.png"},{"id":"ASALYO","grupo":"ASTRO","era":"All Yours","idol":"","img":"https://cdn.imgchest.com/files/22b4406ccca6.png"},{"id":"YENLP1","grupo":"SOLO","era":"NO LABELS: PART 01","idol":"Yeonjun","img":"https://cdn.imgchest.com/files/fcd6e171d24a.png"},{"id":"YEGGUM","grupo":"SOLO","era":"GGUM","idol":"Yeonjun","img":"https://cdn.imgchest.com/files/5e7c94f41c17.png"},{"id":"HYJF","grupo":"SOLO","era":"Jellyfish","idol":"Huh Yunjin","img":"https://cdn.imgchest.com/files/edf77ce187f0.png"},{"id":"TABT","grupo":"SOLO","era":"abouTZU","idol":"TZUYU","img":"https://cdn.imgchest.com/files/c1541c46e515.png"},{"id":"JKGOLD","grupo":"SOLO","era":"GOLDEN","idol":"Jungkook","img":"https://cdn.imgchest.com/files/0c4241efae7f.png"},{"id":"LIKIBM","grupo":"LE SSERAFIM x ILLIT x KATSEYE","era":"ICONIC BY MISTAKE","idol":"","img":"https://cdn.imgchest.com/files/79a2d64e6a71.png"},{"id":"YNICR","grupo":"SOLO","era":"ICE CREAM","idol":"YUNA","img":"https://cdn.imgchest.com/files/76713758501f.png"},{"id":"BIEVRO","grupo":"SOLO","era":"EVE: ROMANCE","idol":"BIBI","img":"https://cdn.imgchest.com/files/e2f96dfcbdd1.png"},{"id":"ATTWEW","grupo":"ATEEZ","era":"The World EP.Fin: WILL","idol":"","img":"https://cdn.imgchest.com/files/22d1555bb6f4.png"},{"id":"EXDFTF","grupo":"EXO","era":"Don't Fight The Feeling","idol":"","img":"https://cdn.imgchest.com/files/d07f4cdb3765.png"},{"id":"ENROUN","grupo":"ENHYPEN","era":"ROMANCE: UNTOLD","idol":"","img":"https://cdn.imgchest.com/files/b00dcf628f75.png"},{"id":"ATGHP3","grupo":"ATEEZ","era":"Golden Hour Part.3","idol":"","img":"https://cdn.imgchest.com/files/611572c3a8c6.png"},{"id":"ISTILT","grupo":"IRENE&SEULGI","era":"TILT","idol":"","img":"https://cdn.imgchest.com/files/047d0fcbe7cf.png"},{"id":"BIGALI","grupo":"BIGBANG","era":"ALIVE","idol":"","img":"https://cdn.imgchest.com/files/b45eccda9ff1.png"},{"id":"IVEREV","grupo":"IVE","era":"REVIVE+","idol":"","img":"https://cdn.imgchest.com/files/2c85ef7b6823.png"},{"id":"KABCH","grupo":"KATSEYE","era":"Beautiful Chaos","idol":"","img":"https://cdn.imgchest.com/files/2385133b2c8a.png"},{"id":"COCOTL","grupo":"CORTIS","era":"Color Outside The Lines","idol":"","img":"https://cdn.imgchest.com/files/d4d970dcc24c.png"},{"id":"KAPUP","grupo":"KATSEYE","era":"Pinky Up","idol":"","img":"https://cdn.imgchest.com/files/768563aff915.png"},{"id":"CORGRE","grupo":"CORTIS","era":"GREENGREEN","idol":"","img":"https://cdn.imgchest.com/files/99cdcb35d27b.png"},{"id":"ILLSRM","grupo":"ILLIT","era":"Super Real Me","idol":"","img":"https://cdn.imgchest.com/files/e0cd70c77f67.png"},{"id":"MXTX","grupo":"MONSTA X","era":"THE X","idol":"","img":"https://cdn.imgchest.com/files/c477c6fba259.png"},{"id":"KIDEPA","grupo":"KiiiKiii","era":"DELULU PACK","idol":"","img":"https://cdn.imgchest.com/files/20e4b0c5c4ae.png"},{"id":"IDLIFE","grupo":"i-dle","era":"I Feel","idol":"","img":"https://cdn.imgchest.com/files/1d2974cc9806.png"},{"id":"JJVS2","grupo":"JJ PROJECT","era":"VERSE 2","idol":"","img":"https://cdn.imgchest.com/files/d0266024fcd4.png"},{"id":"IDLTWO","grupo":"i-dle","era":"2","idol":"","img":"https://cdn.imgchest.com/files/4bf33c0a45b8.png"},{"id":"NJSPN","grupo":"NewJeans","era":"Supernatural","idol":"","img":"https://cdn.imgchest.com/files/58317dea2ccb.png"},{"id":"SOYEAI","grupo":"SOLO","era":"AIR","idol":"Yeji","img":"https://cdn.imgchest.com/files/10a9be9e1701.png"},{"id":"ITZME","grupo":"ITZY","era":"IT'z ME","idol":"","img":"https://cdn.imgchest.com/files/62c056ea07c3.png"},{"id":"ITZMOT","grupo":"ITZY","era":"MOTTO","idol":"","img":"https://cdn.imgchest.com/files/ebd26b685a32.png"},{"id":"DKZTAS","grupo":"DKZ","era":"TASTY","idol":"","img":"https://cdn.imgchest.com/files/b1a7acc33b9c.png"},{"id":"ENHTSV","grupo":"ENHYPEN","era":"THE SIN : VANISH","idol":"","img":"https://cdn.imgchest.com/files/61b65018317e.png"},{"id":"GIRLLM","grupo":"GIRLSET","era":"Little Miss","idol":"","img":"https://cdn.imgchest.com/files/62cd43851fb4.png"},{"id":"ESC1BV","grupo":"EXO-SC","era":"1 Billion Views","idol":"","img":"https://cdn.imgchest.com/files/2dd83c023451.png"},{"id":"MOSAIN","grupo":"MOONBIN&SANHA","era":"INCENSE","idol":"","img":"https://cdn.imgchest.com/files/182ede93499b.png"},{"id":"JPLN4S","grupo":"Jay Park & LNGSHOT","era":"4SHOBOIZ","idol":"","img":"https://cdn.imgchest.com/files/39411a0bd6ba.png"},{"id":"SOTAGT","grupo":"SOLO","era":"Guilty","idol":"Taemin","img":"https://cdn.imgchest.com/files/d60f17f2e3b8.png"},{"id":"UCWEAU","grupo":"UNCHILD","era":"We Are UNCHILD","idol":"","img":"https://cdn.imgchest.com/files/1be9f0668b39.png"},{"id":"NCDBEA","grupo":"NCT Dream","era":"BEATBOX","idol":"","img":"https://cdn.imgchest.com/files/7675ebfbd6b7.png"},{"id":"XGCORE","grupo":"XG","era":"THE CORE","idol":"","img":"https://cdn.imgchest.com/files/8f48530ca744.png"},{"id":"H2HFCS","grupo":"Hearts2Hearts","era":"FOCUS","idol":"","img":"https://cdn.imgchest.com/files/8c70829c5c8a.png"},{"id":"TWB1&2","grupo":"TWICE","era":"Between 1&2","idol":"","img":"https://cdn.imgchest.com/files/639ee434af53.png"},{"id":"SOJHKG","grupo":"SOLO","era":"Killin' It Girl","idol":"J-Hope","img":"https://cdn.imgchest.com/files/49141f31768a.png"},{"id":"SOJAEJ","grupo":"SOLO","era":"J","idol":"Jaehyun","img":"https://cdn.imgchest.com/files/a0f49d671d35.png"},{"id":"SOJYGL","grupo":"SOLO","era":"GLASSY","idol":"Jo Yuri","img":"https://cdn.imgchest.com/files/864a846638ba.png"},{"id":"SOBISR","grupo":"SOLO","era":"Sugar Rush","idol":"BIBI","img":"https://cdn.imgchest.com/files/82c335c5aacd.png"},{"id":"NEJEGU","grupo":"NewJeans","era":"Get Up","idol":"","img":"https://cdn.imgchest.com/files/08b1de454213.png"},{"id":"BTSPRF","grupo":"BTS","era":"Proof","idol":"","img":"https://cdn.imgchest.com/files/d8b88cf8093b.png"},{"id":"NDHEFU","grupo":"NCT Dream","era":"Hello Future","idol":"","img":"https://cdn.imgchest.com/files/e87a487683eb.png"},{"id":"NCURES","grupo":"NCT U","era":"RESONANCE","idol":"","img":"https://cdn.imgchest.com/files/0a879334b323.png"},{"id":"BNDHOW","grupo":"BOYNEXTDOOR","era":"HOW?","idol":"","img":"https://cdn.imgchest.com/files/65d3f77a7c19.png"},{"id":"&TEYUK","grupo":"&TEAM","era":"Yukiakari","idol":"","img":"https://cdn.imgchest.com/files/9d68712867d0.png"},{"id":"&TEBTL","grupo":"&TEAM","era":"Back To Life","idol":"","img":"https://cdn.imgchest.com/files/22f9d354d12a.png"},{"id":"NCUBDS","grupo":"NCT U","era":"Baby Don’t Stop","idol":"","img":"https://cdn.imgchest.com/files/3ad3803c0224.png"},{"id":"STBKAW","grupo":"SANTOS BRAVOS","era":"KAWASAKI","idol":"","img":"https://cdn.imgchest.com/files/ebdf0802e535.webp"},{"id":"TXTNCT","grupo":"TXT","era":"The Name Chapter: TEMPTATION","idol":"","img":"https://cdn.imgchest.com/files/f1258d9faf66.webp"},{"id":"MSMMPC","grupo":"MISAMO","era":"Masterpiece","idol":"","img":"https://cdn.imgchest.com/files/79da23d655f4.png"},{"id":"ALDEUP","grupo":"ALD1","era":"EUPHORIA","idol":"","img":"https://cdn.imgchest.com/files/24c3ed5a5994.png"},{"id":"SOLHMO","grupo":"SOLO","era":"MONOCHROME","idol":"Lee Hyori","img":"https://cdn.imgchest.com/files/c69137e3e1c4.png"},{"id":"SOCHAL","grupo":"SOLO","era":"Alivo","idol":"Chung Ha","img":"https://cdn.imgchest.com/files/073b3346e348.png"},{"id":"NEXRTV","grupo":"NEXZ","era":"Ride The Vibe","idol":"","img":"https://cdn.imgchest.com/files/3ca9949368e7.png"},{"id":"NCWCOL","grupo":"NCT WISH","era":"COLOR","idol":"","img":"https://cdn.imgchest.com/files/27b23d5e6a86.png"},{"id":"BMTDRP","grupo":"BABYMONSTER","era":"DRIP","idol":"","img":"https://cdn.imgchest.com/files/701394541011.png"},{"id":"&TEAOA","grupo":"&TEAM","era":"AOARASHI","idol":"","img":"https://cdn.imgchest.com/files/148594b7a8d5.png"},{"id":"N1AYYO","grupo":"NCT127","era":"Ay-Yo","idol":"","img":"https://cdn.imgchest.com/files/e35fa0e0814b.png"},{"id":"RDVCSC","grupo":"Red Velvet","era":"COSMIC","idol":"","img":"https://cdn.imgchest.com/files/73e4e26dee0c.png"},{"id":"JXWTM","grupo":"JxW","era":"THIS MAN","idol":"","img":"https://cdn.imgchest.com/files/c4615e9acd76.png"},{"id":"IVEIEY","grupo":"IVE","era":"IVE EMPATHY","idol":"","img":"https://cdn.imgchest.com/files/71bd8f056a0d.png"},{"id":"ANBLSC","grupo":"AND2BLE","era":"Sequence 01: Curiosity","idol":"","img":"https://cdn.imgchest.com/files/b99258b829b9.png"},{"id":"BND199","grupo":"BOYNEXTDOOR","era":"19.99","idol":"","img":"https://cdn.imgchest.com/files/a22f43e4130b.png"},{"id":"STATEE","grupo":"STAYC","era":"TEENFRESH","idol":"","img":"https://cdn.imgchest.com/files/c98299d66390.png"},{"id":"KFLLYS","grupo":"KISS OF LIFE","era":"Lose Yourself","idol":"","img":"https://cdn.imgchest.com/files/47a9a6e664c9.png"},{"id":"SHIATL","grupo":"SHINee","era":"Atlantis","idol":"","img":"https://cdn.imgchest.com/files/24104bec49a7.png"},{"id":"KCFMFF","grupo":"KickFlip","era":"My First Flip","idol":"","img":"https://cdn.imgchest.com/files/4d8c292da633.png"},{"id":"CYEETE","grupo":"CLOSE YOUR EYES","era":"ETERNALT","idol":"","img":"https://cdn.imgchest.com/files/a6a8138c54a3.png"},{"id":"EVGAMG","grupo":"EVERGLOW","era":"All My Girls","idol":"","img":"https://cdn.imgchest.com/files/b2b3388c9a9c.png"},{"id":"MEVHDU","grupo":"MEOVV","era":"HANDS UP","idol":"","img":"https://cdn.imgchest.com/files/62c1228f4da0.png"},{"id":"TWSSMB","grupo":"TWS","era":"Summer Beat!","idol":"","img":"https://cdn.imgchest.com/files/1d2089ee5587.png"},{"id":"CXMHBS","grupo":"CxM","era":"HYPE VIBES","idol":"","img":"https://cdn.imgchest.com/files/096228f79d29.png"},{"id":"ITZGOL","grupo":"ITZY","era":"GOLD","idol":"","img":"https://cdn.imgchest.com/files/3daf2f27e090.png"},{"id":"BNDHOM","grupo":"BOYNEXTDOOR","era":"HOME","idol":"","img":"https://cdn.imgchest.com/files/fa394b8a4482.png"},{"id":"SKZKAR","grupo":"Stray Kids","era":"Karma","idol":"","img":"https://cdn.imgchest.com/files/d2b8638402da.png"},{"id":"ZB1CMP","grupo":"ZB1","era":"Cinema Paradise","idol":"","img":"https://cdn.imgchest.com/files/fe8b5581032b.png"},{"id":"SHIDCM","grupo":"SHINee","era":"Don't Call Me","idol":"","img":"https://cdn.imgchest.com/files/0b8e64286a7b.png"},{"id":"SMSUON","grupo":"SuperM","era":"Super One","idol":"","img":"https://cdn.imgchest.com/files/5dd18b9a00e6.png"},{"id":"LSPUP1","grupo":"LE SSERAFIM","era":"'PUREFLOW' Part.1","idol":"","img":"https://cdn.imgchest.com/files/5ff8d37a5f57.png"},{"id":"NDGLMO","grupo":"NCT Dream","era":"Glitch Mode","idol":"","img":"https://cdn.imgchest.com/files/143e8b48df7f.png"},{"id":"SOJYE2","grupo":"SOLO","era":"Episode 25","idol":"","img":"https://cdn.imgchest.com/files/63d9941bd4f7.png"},{"id":"TEMAIA","grupo":"TEMPEST","era":"As I Am","idol":"","img":"https://cdn.imgchest.com/files/37006e0a1c26.png"},{"id":"TESHUP","grupo":"TEMPEST","era":"Shining Up","idol":"","img":"https://cdn.imgchest.com/files/660b8836e131.png"},{"id":"TERFOY","grupo":"TEMPEST","era":"RE: Full of Youth","idol":"","img":"https://cdn.imgchest.com/files/b89fea50ce02.png"},{"id":"WAYPHA","grupo":"WayV","era":"PHANTOM","idol":"","img":"https://cdn.imgchest.com/files/0d7772d48be5.png"},{"id":"AESDRA","grupo":"aespa","era":"Drama","idol":"","img":"https://cdn.imgchest.com/files/0452dfaf59c3.png"},{"id":"AESLEM","grupo":"aespa","era":"LEMONADE","idol":"","img":"https://cdn.imgchest.com/files/65ebc7966e04.png"},{"id":"KECRCO","grupo":"Kep1er","era":"CRACK CODE","idol":"","img":"https://cdn.imgchest.com/files/02e5af29a836.png"},{"id":"KEPDOU","grupo":"Kep1er","era":"DOUBLAST","idol":"","img":"https://cdn.imgchest.com/files/e2ac668b298c.png"},{"id":"ZB1YHM","grupo":"ZB1","era":"You had me at HELLO","idol":"","img":"https://cdn.imgchest.com/files/1338153b8eff.png"},{"id":"KIMITO","grupo":"KISS OF LIFE","era":"MIDAS TOUCH","idol":"","img":"https://cdn.imgchest.com/files/c67b7264a63d.png"},{"id":"SOTAIN","grupo":"SOLO","era":"INVU","idol":"Taeyeon","img":"https://cdn.imgchest.com/files/c8ed9c8fd5a1.png"},{"id":"LESUNF","grupo":"LE SSERAFIM","era":"UNFORGIVEN","idol":"","img":"https://cdn.imgchest.com/files/edbc1b83c12f.png"},{"id":"REVFMR","grupo":"Red Velvet","era":"Feel My Rhythm","idol":"","img":"https://cdn.imgchest.com/files/db8151b07846.png"},{"id":"REVBIR","grupo":"Red Velvet","era":"Birthday","idol":"","img":"https://cdn.imgchest.com/files/ace63f84369f.png"},{"id":"YOPOXL","grupo":"YOUNG POSSE","era":"XXL","idol":"","img":"https://cdn.imgchest.com/files/1073ad0ce224.png"},{"id":"SOBAMB","grupo":"SOLO","era":"B","idol":"BamBam","img":"https://cdn.imgchest.com/files/adaa5bd17a63.png"},{"id":"SODIMO","grupo":"SOLO","era":"Moodswings in This Order","idol":"DPR IAN","img":"https://cdn.imgchest.com/files/9ec2c0ed84dc.png"},{"id":"SOKARO","grupo":"SOLO","era":"Rover","idol":"KAI","img":"https://cdn.imgchest.com/files/d7b2ae152509.png"},{"id":"KAIWOM","grupo":"SOLO","era":"Wait On Me","idol":"KAI","img":"https://cdn.imgchest.com/files/78fcceb461f6.png"},{"id":"SOKEHU","grupo":"SOLO","era":"HUNTER","idol":"KEY","img":"https://cdn.imgchest.com/files/73d6d0262c67.png"},{"id":"KWSTDR","grupo":"SOLO","era":"STILL DREAM","idol":"Kim Woojin","img":"https://cdn.imgchest.com/files/d710e3067d48.png"},{"id":"SOMAGH","grupo":"SOLO","era":"GOLDEN HOUR","idol":"MARK","img":"https://cdn.imgchest.com/files/e041ada911c8.png"},{"id":"SOMITE","grupo":"SOLO","era":"TEMPO","idol":"Minho","img":"https://cdn.imgchest.com/files/24f90ece01f7.png"},{"id":"SOONDI","grupo":"SOLO","era":"DICE","idol":"Onew","img":"https://cdn.imgchest.com/files/91ff13909130.png"},{"id":"SOIUTW","grupo":"SOLO","era":"The Winning","idol":"IU","img":"https://cdn.imgchest.com/files/f0f6b9ba0ce9.png"},{"id":"SOTYTA","grupo":"SOLO","era":"TAP","idol":"Taeyong","img":"https://cdn.imgchest.com/files/4871b86495c9.png"},{"id":"SOTEBI","grupo":"SOLO","era":"Birthday","idol":"TEN","img":"https://cdn.imgchest.com/files/f97dd0ec9643.png"},{"id":"SOTEST","grupo":"SOLO","era":"STUNNER","idol":"TEN","img":"https://cdn.imgchest.com/files/f84f693701f2.png"},{"id":"SOTAET","grupo":"SOLO","era":"ETERNAL","idol":"Taemin","img":"https://cdn.imgchest.com/files/f2b2dc4292de.png"},{"id":"SOYUDE","grupo":"SOLO","era":"DEPTH","idol":"YUTA","img":"https://cdn.imgchest.com/files/f915cfb52226.png"},{"id":"NCDJJP","grupo":"NCT DOJAEJUNG","era":"Perfume","idol":"","img":"https://cdn.imgchest.com/files/f59bfa30feb3.png"},{"id":"ILILY","grupo":"ILLIT","era":"I'LL LIKE YOU","idol":"","img":"https://cdn.imgchest.com/files/518363cb0e1b.png"},{"id":"NC12BD","grupo":"NCT127","era":"2 BADDIES","idol":"","img":"https://cdn.imgchest.com/files/585795f30751.png"},{"id":"LSRFSP","grupo":"LE SSERAFIM","era":"SPAGHETTI","idol":"","img":"https://cdn.imgchest.com/files/b17055bc3c4f.png"},{"id":"LNSHCA","grupo":"LNGSHOT","era":"SHOT CALLERS","idol":"","img":"https://cdn.imgchest.com/files/fabac3f79ab4.png"},{"id":"2PMUST","grupo":"2PM","era":"MUST","idol":"","img":"https://cdn.imgchest.com/files/1c171678ab3f.png"},{"id":"TARBRE","grupo":"T-ara","era":"Breaking Heart","idol":"","img":"https://cdn.imgchest.com/files/751a6e4b5743.png"},{"id":"RIILCY","grupo":"RIIZE","era":"LUCKY","idol":"","img":"https://cdn.imgchest.com/files/5b086a787770.png"},{"id":"BABWEG","grupo":"BABYMONSTER","era":"We Go Up","idol":"","img":"https://cdn.imgchest.com/files/297f852593e2.png"},{"id":"IFERBL","grupo":"ifeye","era":"ERLU BLUE","idol":"","img":"https://cdn.imgchest.com/files/cc19cedd7387.png"},{"id":"KARICK","grupo":"KARD","era":"ICKY","idol":"","img":"https://cdn.imgchest.com/files/c6e35feea04c.png"},{"id":"SOVLAY","grupo":"SOLO","era":"Layover","idol":"","img":"https://cdn.imgchest.com/files/a541703fca30.png"},{"id":"SOBKBA","grupo":"SOLO","era":"BAMBI","idol":"Baekhyun","img":"https://cdn.imgchest.com/files/021f264f617a.png"},{"id":"SOSZFO","grupo":"SOLO","era":"Faces Of Love","idol":"Suzy","img":"https://cdn.imgchest.com/files/fd7b88a2ab96.png"},{"id":"STAY2L","grupo":"STAYC","era":"2:Love","idol":"","img":"https://cdn.imgchest.com/files/6d0c6cc9651e.png"},{"id":"ENHDDM","grupo":"ENHYPEN","era":"DIMENSION : DILEMMA","idol":"","img":"https://cdn.imgchest.com/files/6818bc6f63a8.png"},{"id":"A1NST","grupo":"ALD1","era":"No School Tomorrow","idol":"","img":"https://cdn.imgchest.com/files/a51aa2aa324e.png"},{"id":"TXTLOL","grupo":"TXT","era":"Love Language","idol":"","img":"https://cdn.imgchest.com/files/9f3bde42e7cd.webp"},{"id":"EXOTWR","grupo":"EXO","era":"The War","idol":"","img":"https://cdn.imgchest.com/files/e41983145e95.png"},{"id":"MOXSOL","grupo":"MONSTA X","era":"Shape Of Love","idol":"","img":"https://cdn.imgchest.com/files/ece93268bd3a.png"},{"id":"SKZDIT","grupo":"Stray Kids","era":"DO IT","idol":"","img":"https://cdn.imgchest.com/files/7afefa5b84dc.png"},{"id":"SKZNSY","grupo":"Stray Kids","era":"NOEASY","idol":"","img":"https://cdn.imgchest.com/files/fb063fd1c23c.png"},{"id":"NCWSRF","grupo":"NCT WISH","era":"Surf","idol":"","img":"https://cdn.imgchest.com/files/cce2719d04a6.png"},{"id":"XGSST","grupo":"XG","era":"SHOOTING STAR","idol":"","img":"https://cdn.imgchest.com/files/70b150eaca70.png"},{"id":"XGND","grupo":"XG","era":"NEW DNA","idol":"","img":"https://cdn.imgchest.com/files/71bc80641630.png"},{"id":"IOILP","grupo":"I.O.I","era":"Loop","idol":"","img":"https://cdn.imgchest.com/files/13834fa9d82b.png"},{"id":"SAY&OV","grupo":"SAY MY NAME","era":"&Our Vibe","idol":"","img":"https://cdn.imgchest.com/files/420d7eed2f01.png"},{"id":"AHOTHP","grupo":"AHOF","era":"The Passage","idol":"","img":"https://cdn.imgchest.com/files/e69920cd0b2d.png"},{"id":"IVEMINE","grupo":"IVE","era":"I'VE MINE","idol":"","img":"https://cdn.imgchest.com/files/9255ea11163b.png"},{"id":"KGDTSY","grupo":"SOLO","era":"The Story","idol":"Kang Daniel","img":"https://cdn.imgchest.com/files/ea77d17b5e00.png"},{"id":"MOXTHX","grupo":"MONSTA X","era":"The X","idol":"","img":"https://cdn.imgchest.com/files/c477c6fba259.png"},{"id":"SONYNA","grupo":"SOLO","era":"NA","idol":"Nayeon","img":"https://cdn.imgchest.com/files/7f5a73494b10.png"},{"id":"P1HAEX","grupo":"P1Harmony","era":"EX","idol":"","img":"https://cdn.imgchest.com/files/0a277f17d682.png"},{"id":"SOHSSH","grupo":"SOLO","era":"Select Shop","idol":"HA SUNGWOON","img":"https://cdn.imgchest.com/files/6d992853d438.png"},{"id":"SOKGRB","grupo":"SOLO","era":"Right Back","idol":"KARLEE GIRL","img":"https://cdn.imgchest.com/files/a6877ab869b4.png"},{"id":"KADRF","grupo":"KARD","era":"DRIFT","idol":"","img":"https://cdn.imgchest.com/files/c64d1790488f.png"},{"id":"XKRUAN","grupo":"Xikers","era":"Up All Night","idol":"","img":"https://cdn.imgchest.com/files/931b0db35250.png"},{"id":"ADPFMS","grupo":"ALLDAY PROJECT","era":"FAMOUS","idol":"","img":"https://cdn.imgchest.com/files/a057e42882de.png"},{"id":"ADPADP","grupo":"ALLDAY PROJECT","era":"ALLDAY PROJECT","idol":"","img":"https://cdn.imgchest.com/files/3c10e8130427.png"},{"id":"P1HUNQ","grupo":"P1Harmony","era":"UNIQUE","idol":"","img":"https://cdn.imgchest.com/files/62d77da8cd7b.png"},{"id":"JIRORE","grupo":"JINJIN&ROCKY","era":"RESTORE","idol":"","img":"https://cdn.imgchest.com/files/daf217114ffa.png"},{"id":"AESARM","grupo":"aespa","era":"Armageddon","idol":"","img":"https://cdn.imgchest.com/files/3c91f1d8ed5a.png"},{"id":"XDHLAF","grupo":"Xdinary Heroes","era":"Live and Fall","idol":"","img":"https://cdn.imgchest.com/files/d50e6b6808aa.png"},{"id":"EVE778","grupo":"EVERGLOW","era":"-77.82X-78.29","idol":"","img":"https://cdn.imgchest.com/files/b6b1e6938296.webp"},{"id":"NMIAMD","grupo":"NMIXX","era":"A Midsummer NMIXX's Dream","idol":"","img":"https://cdn.imgchest.com/files/802015f5ce14.webp"},{"id":"VISUVI","grupo":"VIVIZ","era":"Summer Vibe","idol":"","img":"https://cdn.imgchest.com/files/77ee45db4140.webp"},{"id":"AGDDAY","grupo":"SOLO","era":"D-DAY","idol":"Agust D","img":"https://cdn.imgchest.com/files/b5fdfe163a3e.png"},{"id":"JAEJFA","grupo":"SOLO","era":"JFACTORY","idol":"Jaechan","img":"https://cdn.imgchest.com/files/622c1536f2c5.png"},{"id":"ZIJESP","grupo":"ZICO & JENNIE","era":"SPOT!","idol":"","img":"https://cdn.imgchest.com/files/d69cddd9d6db.png"},{"id":"BYWIOC","grupo":"Winter & Bang Yedam","era":"Officially Cool","idol":"","img":"https://cdn.imgchest.com/files/1d0fe930717c.webp"},{"id":"WEMEDD","grupo":"WEKI MEKI","era":"DAZZLE DAZZLE","idol":"","img":"https://cdn.imgchest.com/files/83b637fbb08c.png"},{"id":"IKTAOF","grupo":"iKON","era":"TAKE OFF","idol":"","img":"https://cdn.imgchest.com/files/c252f2e88032.png"},{"id":"NMIEXP","grupo":"NMIXX","era":"expérgo","idol":"","img":"https://cdn.imgchest.com/files/329b65827655.png"},{"id":"FTFYBC","grupo":"FIFTY FIFTY","era":"The Beginning: Cupid","idol":"","img":"https://cdn.imgchest.com/files/b48f7d415cf1.png"},{"id":"TWITOL","grupo":"TWICE","era":"Taste Of Love","idol":"","img":"https://cdn.imgchest.com/files/48eb0a22cbfc.png"},{"id":"NTODHO","grupo":"NTX","era":"ODD HOUR","idol":"","img":"https://cdn.imgchest.com/files/0cfe98b83e4a.png"},{"id":"ONEU5X","grupo":"ONEUS","era":"5X","idol":"","img":"https://cdn.imgchest.com/files/2f8f5f23914d.png"},{"id":"KOLSTO","grupo":"KISS OF LIFE","era":"Sticky","idol":"","img":"https://cdn.imgchest.com/files/935c1d10c38e.png"},{"id":"SHIODD","grupo":"SHINee","era":"ODD","idol":"","img":"https://cdn.imgchest.com/files/cf3f73c99df2.png"},{"id":"SEU28R","grupo":"SOLO","era":"28 Reasons","idol":"Seulgi","img":"https://cdn.imgchest.com/files/648ec15a2fd8.png"},{"id":"NCWIWI","grupo":"NCT WISH","era":"WISH","idol":"","img":"https://cdn.imgchest.com/files/1d3019908293.png"},{"id":"NEXORL","grupo":"NEXZ","era":"O-RLY?","idol":"","img":"https://cdn.imgchest.com/files/166dafac249e.png"},{"id":"TBPPSS","grupo":"THE BOYZ","era":"Phantasy Pt.2 Sixth Sense","idol":"","img":"https://cdn.imgchest.com/files/3eba9cd7ca99.png"},{"id":"TRECHA","grupo":"TRENDZ","era":"CHAMELEON","idol":"","img":"https://cdn.imgchest.com/files/99be4dcdc2b4.png"},{"id":"TWSTWU","grupo":"TWS","era":"Try With Us","idol":"","img":"https://cdn.imgchest.com/files/7bd47e7865e4.png"},{"id":"TVX20&","grupo":"TVXQ","era":"20&2","idol":"","img":"https://cdn.imgchest.com/files/662bd0d1a5ac.png"},{"id":"RILV19","grupo":"RIIZE","era":"Love 119","idol":"","img":"https://cdn.imgchest.com/files/ffb258a50b4b.png"},{"id":"BABBAB","grupo":"bugAboo","era":"bugAboo","idol":"","img":"https://cdn.imgchest.com/files/b4c307e12033.png"},{"id":"CYEBKO","grupo":"CLOSE YOUR EYES","era":"blackout","idol":"","img":"https://cdn.imgchest.com/files/3bb28e530a2f.png"},{"id":"FRFO20","grupo":"fromis_9","era":"From Our 20's","idol":"","img":"https://cdn.imgchest.com/files/0458865f3068.png"},{"id":"TRSLVP","grupo":"TREASURE","era":"Love Pulse","idol":"","img":"https://cdn.imgchest.com/files/645065e55915.png"},{"id":"STAMEP","grupo":"STAYC","era":"Metamorphic","idol":"","img":"https://cdn.imgchest.com/files/f74574afa0d3.png"},{"id":"SOSU1T","grupo":"SOLO","era":"1 to 3","idol":"Suho","img":"https://cdn.imgchest.com/files/a745a368d26e.png"},{"id":"CIXIOK","grupo":"CIX","era":"I'm OK","idol":"","img":"https://cdn.imgchest.com/files/858faafe1c93.png"},{"id":"N1272B","grupo":"NCT127","era":"2 Baddies","idol":"","img":"https://cdn.imgchest.com/files/585795f30751.png"},{"id":"CITHFE","grupo":"CIX","era":"THUNDER FEVER","idol":"","img":"https://cdn.imgchest.com/files/bc6e021e4f72.png"},{"id":"TWITIF","grupo":"TWICE","era":"THIS IS FOR","idol":"","img":"https://cdn.imgchest.com/files/099dfae01269.png"},{"id":"BDCAC","grupo":"BABY DON'T CRY","era":"AFTER CRY","idol":"","img":"https://cdn.imgchest.com/files/33d643ccebd3.png"},{"id":"TXBLHO","grupo":"TXT","era":"BLUE HOUR","idol":"","img":"https://cdn.imgchest.com/files/4a06aebe8d03.png"},{"id":"LSSHOT","grupo":"LE SSERAFIM","era":"HOT","idol":"","img":"https://cdn.imgchest.com/files/61951f793137.png"},{"id":"TXTSCT","grupo":"TXT","era":"The Star Chapter: TOGETHER","idol":"","img":"https://cdn.imgchest.com/files/9e4b9cfad160.png"},{"id":"BPBOPI","grupo":"BLACKPINK","era":"BORN PINK","idol":"","img":"https://cdn.imgchest.com/files/c0532b7c8560.png"},{"id":"REVESU","grupo":"Red Velvet","era":"Velvet Summer","idol":"","img":"https://cdn.imgchest.com/files/442db0fd0582.png"},{"id":"DRCASU","grupo":"Dreamcatcher","era":"Apocalypse: Save Us","idol":"","img":"https://cdn.imgchest.com/files/23d6ede1e41f.png"},{"id":"OMGRL","grupo":"OH MY GIRL","era":"Real Love","idol":"","img":"https://cdn.imgchest.com/files/75dc68242b5b.png"},{"id":"GFRSOM","grupo":"Gfriend","era":"Season of Memories","idol":"","img":"https://cdn.imgchest.com/files/162f9c9c16f4.png"},{"id":"AOETBS","grupo":"AOEN","era":"The Blue Sun","idol":"","img":"https://cdn.imgchest.com/files/189e988e6100.png"},{"id":"SOJIZO","grupo":"SOLO","era":"ZONE","idol":"JIHYO","img":"https://cdn.imgchest.com/files/74623ed21c8e.png"},{"id":"SORORO","grupo":"SOLO","era":"rosie","idol":"Rosé","img":"https://cdn.imgchest.com/files/5ad866cdd218.png"},{"id":"SOKRRB","grupo":"SOLO","era":"Right Back!","idol":"KARLEE GIRL","img":"https://cdn.imgchest.com/files/a6877ab869b4.png"},{"id":"SOLCRE","grupo":"SOLO","era":"Renegade","idol":"Lucas","img":"https://cdn.imgchest.com/files/42307bae0fdd.png"},{"id":"SOYJJF","grupo":"SOLO","era":"JellyFish","idol":"Huh Yunjin","img":"https://cdn.imgchest.com/files/edf77ce187f0.png"},{"id":"H2HSLM","grupo":"Hearts2Hearts","era":"Lemon Tang","idol":"","img":"https://cdn.imgchest.com/files/0b0b25886eba.png"},{"id":"IDLISW","grupo":"i-dle","era":"I Sway","idol":"","img":"https://cdn.imgchest.com/files/cbf01e4f887f.png"},{"id":"UNISWI","grupo":"UNIS","era":"SWICY","idol":"","img":"https://cdn.imgchest.com/files/b58323b301ee.png"},{"id":"XDIZLD","grupo":"Xdinary Heroes","era":"LXVE to DEATH","idol":"","img":"https://cdn.imgchest.com/files/348129da8261.png"},{"id":"XLOUXL","grupo":"XLOV","era":"UXLXVE","idol":"","img":"https://cdn.imgchest.com/files/05d5d20a4b41.png"},{"id":"iZOORL","grupo":"IZ*ONE","era":"ONE-REELER","idol":"","img":"https://cdn.imgchest.com/files/b6d5d52bdb92.png"},{"id":"MMMTBS","grupo":"MAMAMOO","era":"THE BEST","idol":"","img":"https://cdn.imgchest.com/files/ce6175a81b2b.png"},{"id":"LOO120","grupo":"LOONA","era":"[12:00]","idol":"","img":"https://cdn.imgchest.com/files/ed0fb9c08c9e.png"},{"id":"SNDFR1","grupo":"SNSD","era":"FOREVER1","idol":"","img":"https://cdn.imgchest.com/files/a409cf6705fb.png"},{"id":"IRSEMO","grupo":"IRENE&SEULGI","era":"Monster","idol":"","img":"https://cdn.imgchest.com/files/692f046fd7b1.png"},{"id":"SNDLHR","grupo":"SNSD","era":"Lion Heart","idol":"","img":"https://cdn.imgchest.com/files/432cc028e74d.png"},{"id":"XDIZDL","grupo":"Xdinary Heroes","era":"Deadlock","idol":"","img":"https://cdn.imgchest.com/files/efe5af887a80.png"},{"id":"GTBSOI","grupo":"GOT the beat","era":"Stamp On It","idol":"","img":"https://cdn.imgchest.com/files/ffb7808571e5.png"},{"id":"SOCLAL","grupo":"SOLO","era":"ALPHA","idol":"CL","img":"https://cdn.imgchest.com/files/942e18669a36.png"},{"id":"SOHYWA","grupo":"SOLO","era":"Wait","idol":"Hyolyn","img":"https://cdn.imgchest.com/files/d9b2dc280cd7.png"},{"id":"SOIULC","grupo":"SOLO","era":"LILAC","idol":"IU","img":"https://cdn.imgchest.com/files/49c4cf7e3921.png"},{"id":"SOKECO","grupo":"SOLO","era":"COLOR","idol":"Kwon Eunbi","img":"https://cdn.imgchest.com/files/2416fad556a5.png"},{"id":"SOKELT","grupo":"SOLO","era":"Lethality","idol":"Kwon Eunbi","img":"https://cdn.imgchest.com/files/e5c03dfa5f11.png"},{"id":"SOSUGS","grupo":"SOLO","era":"Grey Suit","idol":"Suho","img":"https://cdn.imgchest.com/files/63f2e8fce521.png"},{"id":"SOTAHA","grupo":"SOLO","era":"Happy","idol":"Taeyeon","img":"https://cdn.imgchest.com/files/e8f9310cd042.png"},{"id":"SOWOLL","grupo":"SOLO","era":"Only Lovers Left","idol":"WOODZ","img":"https://cdn.imgchest.com/files/4e37918f1c8c.png"},{"id":"SOYELC","grupo":"SOLO","era":"LOVE CATCHER","idol":"YENA","img":"https://cdn.imgchest.com/files/7307c20d3dc3.png"},{"id":"SOYVID","grupo":"SOLO","era":"I DID","idol":"YVES","img":"https://cdn.imgchest.com/files/8303e7b14adb.png"},{"id":"SOZIRB","grupo":"SOLO","era":"Random Box","idol":"ZICO","img":"https://cdn.imgchest.com/files/26541731aab0.png"},{"id":"AKLOEP","grupo":"AKMU","era":"Love Episode","idol":"","img":"https://cdn.imgchest.com/files/5567ebc95941.png"},{"id":"SOJOHE","grupo":"SOLO","era":"Hello","idol":"JOY","img":"https://cdn.imgchest.com/files/f0a67825d1c7.png"},{"id":"ODYILY","grupo":"ODD YOUTH","era":"I Like You","idol":"","img":"https://cdn.imgchest.com/files/676e2b9950df.png"},{"id":"ATHPLT","grupo":"AtHeart","era":"Plot Twist","idol":"","img":"https://cdn.imgchest.com/files/3dfc4854a683.png"},{"id":"HOWHBL","grupo":"Heart Of Woman","era":"Heart Byte: LEGACY","idol":"","img":"https://cdn.imgchest.com/files/8e07bd8ac88c.png"},{"id":"SEVHAB","grupo":"SEVENTEEN","era":"Happy Burstday","idol":"","img":"https://cdn.imgchest.com/files/11710e687517.webp"},{"id":"SISTNM","grupo":"SISTAR","era":"Touch N Move","idol":"","img":"https://cdn.imgchest.com/files/f722fdbb594a.png"},{"id":"IFESWT","grupo":"ifeye","era":"sweet tang","idol":"","img":"https://cdn.imgchest.com/files/1d088652351c.png"},{"id":"SOYQCB","grupo":"SOLO","era":"Could It Be","idol":"Yuqi","img":"https://cdn.imgchest.com/files/13a42bd1c3b0.png"},{"id":"TRSACC","grupo":"tripleS","era":"ACCESS","idol":"","img":"https://cdn.imgchest.com/files/2ad04c15a794.png"},{"id":"SOCHSR","grupo":"SOLO","era":"Strawberry Rush","idol":"Chuu","img":"https://cdn.imgchest.com/files/eb3e4ea0af29.png"},{"id":"ZBYITS","grupo":"ZB1","era":"Youth In The Shade","idol":"","img":"https://cdn.imgchest.com/files/734ebb4a4f47.png"},{"id":"LSBTTY","grupo":"LOOSSEMBLE","era":"TTYL","idol":"","img":"https://cdn.imgchest.com/files/edf036b5b8cd.png"},{"id":"SOBEPA","grupo":"SOLO","era":"Panic","idol":"Beomgyu","img":"https://cdn.imgchest.com/files/c244bb82401e.png"},{"id":"SOBILP","grupo":"SOLO","era":"Lowlife Princess: Noir","idol":"BIBI","img":"https://cdn.imgchest.com/files/d7625b625b8f.png"},{"id":"SOHWGP","grupo":"SOLO","era":"Guilty Pleasure","idol":"HWASA","img":"https://cdn.imgchest.com/files/9dc5b92c172a.png"},{"id":"SOYELV","grupo":"SOLO","era":"LV1","idol":"YEOJIN","img":"https://cdn.imgchest.com/files/626c8e55fbf5.png"},{"id":"SOMATF","grupo":"SOLO","era":"The Firstfruit","idol":"MARK","img":"https://cdn.imgchest.com/files/dce0158da003.png"},{"id":"SOYNHX","grupo":"SOLO","era":"HATE XX","idol":"","img":"https://cdn.imgchest.com/files/6e58b18815ba.png"},{"id":"SOYBPI","grupo":"SOLO","era":"Pisces","idol":"Yerin Baek","img":"https://cdn.imgchest.com/files/12093f773204.png"},{"id":"MXYSNA","grupo":"MxY","era":"SNAP","idol":"","img":"https://cdn.imgchest.com/files/eac136d21682.png"},{"id":"SOCHLF","grupo":"SOLO","era":"Lil Fantasy","idol":"","img":"https://cdn.imgchest.com/files/dddd1ed090be.png"},{"id":"SOSUHM","grupo":"SOLO","era":"HEART MAID","idol":"","img":"https://cdn.imgchest.com/files/73941630ba74.png"},{"id":"RESLPB","grupo":"RESCENE","era":"lip bomb","idol":"","img":"https://cdn.imgchest.com/files/adb9f7a78bd3.png"},{"id":"ILLMAM","grupo":"ILLIT","era":"MAMIHLAPINATAPAI","idol":"","img":"https://cdn.imgchest.com/files/d039ee73d6f9.png"},{"id":"MIHTBK","grupo":"SOLO","era":"Heartbreak","idol":"","img":"https://cdn.imgchest.com/files/1bc4b77b1fba.png"},{"id":"TRIA25","grupo":"tripleS","era":"Assemble25","idol":"","img":"https://cdn.imgchest.com/files/d44fba8feec5.png"},{"id":"SUPRFU","grupo":"SUPERKIND","era":"Profiles of the Future (Λ) : 70%","idol":"","img":"https://cdn.imgchest.com/files/b19a3fa36636.png"},{"id":"IVEWAV","grupo":"IVE","era":"WAVE","idol":"","img":"https://cdn.imgchest.com/files/570ca17afcbb.png"},{"id":"LOOFTT","grupo":"LOONA","era":"Flip That","idol":"","img":"https://cdn.imgchest.com/files/bdf5beac5346.png"},{"id":"ARTDLL","grupo":"ARTMS","era":"Dall","idol":"","img":"https://cdn.imgchest.com/files/6c289e1296b9.png"},{"id":"YGPGPF","grupo":"YOUNG POSSE","era":"Growing Pain pt.1: FREE","idol":"","img":"https://cdn.imgchest.com/files/99d537958236.png"},{"id":"UNCUOS","grupo":"UNIS","era":"CURIOUS","idol":"","img":"https://cdn.imgchest.com/files/c113a070e4e9.png"},{"id":"SEVFML","grupo":"SEVENTEEN","era":"FML","idol":"","img":"https://cdn.imgchest.com/files/fefd124b20b0.webp"},{"id":"KAWILD","grupo":"KATSEYE","era":"WILD","idol":"","img":"https://cdn.imgchest.com/files/f0017fa5ffdd.png"},{"id":"NCJNJMBS","grupo":"NCT JNJM","era":"BOTH SIDES","idol":"","img":"https://cdn.imgchest.com/files/55ff582d8914.png"},{"id":"N127BL","grupo":"NCT127","era":"BLINGY","idol":"","img":"https://cdn.imgchest.com/files/e0727d91b193.png"},{"id":"TWSNOT","grupo":"TWS","era":"NO TRAGEDY","idol":"","img":"https://cdn.imgchest.com/files/86c72f1d68b2.png"},{"id":"TWITAG","grupo":"TWICE","era":"Twicetagram","idol":"","img":"https://cdn.imgchest.com/files/3c1cc00daca2.png"},{"id":"YOPOAT","grupo":"YOUNG POSSE","era":"ATE THAT","idol":"","img":"https://cdn.imgchest.com/files/40336e67f38a.png"},{"id":"YOHILL","grupo":"SOLO","era":"Illusion","idol":"Yohan","img":"https://cdn.imgchest.com/files/aad10551dee2.png"},{"id":"CHUXMC","grupo":"SOLO","era":"XO, My Cyberlove","idol":"Chuu","img":"https://cdn.imgchest.com/files/5e2b31084fde.png"},{"id":"ST5S","grupo":"Stray Kids","era":"5-STAR","idol":"","img":"https://cdn.imgchest.com/files/ee88bbdd2b7a.png"},{"id":"XDHP","grupo":"Xdinary Heroes","era":"Happy Death Day","idol":"","img":"https://cdn.imgchest.com/files/972f4a14a1a6.png"},{"id":"MVBTN","grupo":"MEOVV","era":"BITE NOW","idol":"","img":"https://cdn.imgchest.com/files/e2c5ea8d2e4f.png"},{"id":"H1LH","grupo":"H1-KEY","era":"LOVE or HATE","idol":"","img":"https://cdn.imgchest.com/files/e53366b5ce5a.png"},{"id":"ALSGT","grupo":"SOLO","era":"Sugarcoat","idol":"AleXa","img":"https://cdn.imgchest.com/files/9f077412f5d0.png"},{"id":"NUBAJE","grupo":"NCT U","era":"Baggy Jeans","idol":"","img":"https://cdn.imgchest.com/files/610742de22ae.png"},{"id":"RIRIZI","grupo":"RIIZE","era":"RIIZING","idol":"","img":"https://cdn.imgchest.com/files/bb95bfb8d93e.png"},{"id":"ITTUVI","grupo":"ITZY","era":"TUNNEL VISSION","idol":"","img":"https://cdn.imgchest.com/files/72e8503519cf.png"},{"id":"HHTHCH","grupo":"Hearts2Hearts","era":"The Chase","idol":"","img":"https://cdn.imgchest.com/files/b7831deaf332.png"},{"id":"SOJADE","grupo":"SOLO","era":"99 Degrees","idol":"","img":"https://cdn.imgchest.com/files/3943142309c6.png"},{"id":"LSMFRL","grupo":"LE SSERAFIM","era":"FEARLESS","idol":"","img":"https://cdn.imgchest.com/files/a3e0cb42868d.png"},{"id":"MTXRSN","grupo":"MONSTA X","era":"Reason","idol":"","img":"https://cdn.imgchest.com/files/89898d6439d4.png"},{"id":"SOJERU","grupo":"SOLO","era":"RUBY","idol":"Jennie","img":"https://cdn.imgchest.com/files/58ee56eb35a1.png"},{"id":"TXT7YM","grupo":"TXT","era":"7TH YEAR: A Moment of Stillness in the Thorns","idol":"","img":"https://cdn.imgchest.com/files/4de4aeb8be17.png"},{"id":"BLPHYL","grupo":"BLACKPINK","era":"How You Like That","idol":"","img":"https://cdn.imgchest.com/files/4967328febb0.png"},{"id":"WAYVSW","grupo":"WayV","era":"Vision Wings","idol":"","img":"https://cdn.imgchest.com/files/3c0ff1385ac6.png"},{"id":"SONAIN","grupo":"SOLO","era":"I'm Nayeon","idol":"Nayeon","img":"https://cdn.imgchest.com/files/9110a7202dd3.png"},{"id":"FRMGLM","grupo":"fromis_9","era":"Glow ME","idol":"","img":"https://cdn.imgchest.com/files/8b4d05ea9754.png"},{"id":"WAO1X1","grupo":"WANNA ONE","era":"1X1=1 (To Be One)","idol":"","img":"https://cdn.imgchest.com/files/b0b862ca01c1.png"},{"id":"ILLNCA","grupo":"ILLIT","era":"NOT CUTE ANYMORE","idol":"","img":"https://cdn.imgchest.com/files/a34619ac9042.png"},{"id":"2NECRH","grupo":"2NE1","era":"Crush","idol":"","img":"https://cdn.imgchest.com/files/dd6ba86a8f48.png"},{"id":"ENHBDO","grupo":"ENHYPEN","era":"BORDER : DAY ONE","idol":"","img":"https://cdn.imgchest.com/files/079b522a6c44.png"},{"id":"AESKNT","grupo":"aespa","era":"KISS N TELL","idol":"","img":"https://cdn.imgchest.com/files/1455f01a4df8.png"},{"id":"P1HSDS","grupo":"P1Harmony","era":"SAD SONG","idol":"","img":"https://cdn.imgchest.com/files/f0dd8e20840e.png"},{"id":"RDVQEM","grupo":"Red Velvet","era":"Queendom","idol":"","img":"https://cdn.imgchest.com/files/63067e5530e0.png"},{"id":"SOJYFW","grupo":"SOLO","era":"From JOY, With Love","idol":"JOY","img":"https://cdn.imgchest.com/files/f4cf2f87a7ae.png"},{"id":"NMADMA","grupo":"NMIXX","era":"AD MARE","idol":"","img":"https://cdn.imgchest.com/files/1713583c8cad.png"},{"id":"SODLIL","grupo":"SOLO","era":"IITE COOL","idol":"DPR LIVE","img":"https://cdn.imgchest.com/files/1c4b860f374e.png"},{"id":"MMMOYF","grupo":"MAMAMOO","era":"YELLOW FLOWER","idol":"","img":"https://cdn.imgchest.com/files/7537c57fbe38.png"},{"id":"&TWEFI","grupo":"&TEAM","era":"We On Fire","idol":"","img":"https://cdn.imgchest.com/files/286cfb64202b.png"},{"id":"BTSBE","grupo":"BTS","era":"BE","idol":"","img":"https://cdn.imgchest.com/files/48f44e6d2794.webp"},{"id":"SOYSTR","grupo":"SOLO","era":"The Reason","idol":"YIM SIWAN","img":"https://cdn.imgchest.com/files/63845b6d00ce.webp"},{"id":"SOLILA","grupo":"SOLO","era":"LALISA","idol":"LISA","img":"https://cdn.imgchest.com/files/34a6eaaeb56b.png"},{"id":"SOJSEX","grupo":"SOLO","era":"EXTRA","idol":"Jeon Somi","img":"https://cdn.imgchest.com/files/2c1054d8f8f5.png"},{"id":"SOSU16","grupo":"SOLO","era":"1/6","idol":"Sunmi","img":"https://cdn.imgchest.com/files/90cc6662cad1.png"},{"id":"SOTYMV","grupo":"SOLO","era":"My Voice","idol":"","img":"https://cdn.imgchest.com/files/50bb1ff921ca.png"},{"id":"BILTCS","grupo":"BILLLIE","era":"The Collective Soul And Unconscious: Chapter Two","idol":"","img":"https://cdn.imgchest.com/files/615644c1a6ca.png"},{"id":"ATGOHO","grupo":"ATEEZ","era":"Golden Hour Part.5","idol":"","img":"https://cdn.imgchest.com/files/fb9e6fdc2fcf.png"},{"id":"WOOBLU","grupo":"woo!ah!","era":"BLUSH","idol":"","img":"https://cdn.imgchest.com/files/f31ea1540c55.png"},{"id":"SODOBL","grupo":"SOLO","era":"Blossom","idol":"","img":"https://cdn.imgchest.com/files/e9995b7674dc.webp"},{"id":"FROMBX","grupo":"fromis_9","era":"From Our Memento Box","idol":"","img":"https://cdn.imgchest.com/files/e3f0019229d3.png"},{"id":"BTSANG","grupo":"BTS","era":"ARIRANG","idol":"","img":"https://cdn.imgchest.com/files/0cf24d53993f.png"},{"id":"WANNWY","grupo":"WANNA ONE","era":"1-1=0 Nothing Without You","idol":"","img":"https://cdn.imgchest.com/files/27155b3a3233.png"},{"id":"XIKHDR","grupo":"Xikers","era":"HOT:DR","idol":"","img":"https://cdn.imgchest.com/files/73a18b52188c.png"},{"id":"CRAEVS","grupo":"CRAVITY","era":"Evershine","idol":"","img":"https://cdn.imgchest.com/files/6e04baf029ba.png"},{"id":"BLPTHA","grupo":"BLACKPINK","era":"The Album","idol":"","img":"https://cdn.imgchest.com/files/e84f32398ff2.png"},{"id":"LISUPO","grupo":"LIGHTSUM","era":"POSE!","idol":"","img":"https://cdn.imgchest.com/files/2deb8e98c408.png"},{"id":"ICHFEH","grupo":"ICHILLIN'","era":"Feelin' Hot","idol":"","img":"https://cdn.imgchest.com/files/4e286efe9e00.png"},{"id":"ILLBOM","grupo":"ILLIT","era":"bomb","idol":"","img":"https://cdn.imgchest.com/files/7e4fcf3d9851.png"},{"id":"CYESSU","grupo":"CLOSE YOUR EYES","era":"Snowy Summer","idol":"","img":"https://cdn.imgchest.com/files/f32ce824a308.webp"},{"id":"2NE121","grupo":"2NE1","era":"2NE1","idol":"","img":"https://cdn.imgchest.com/files/0b76aa4eb7f8.png"},{"id":"ATZOTA","grupo":"ATEEZ","era":"One To All","idol":"","img":"https://cdn.imgchest.com/files/9f344256cf0d.webp"},{"id":"BNDWHY","grupo":"BOYNEXTDOOR","era":"WHY...","idol":"","img":"https://cdn.imgchest.com/files/914f681e5752.webp"},{"id":"BTSBUT","grupo":"BTS","era":"Butter","idol":"","img":"https://cdn.imgchest.com/files/2515b5a4a0f1.png"},{"id":"GOTWHN","grupo":"GOT7","era":"Winter Heptagon","idol":"","img":"https://cdn.imgchest.com/files/d8685ec7d3dd.png"},{"id":"EPEP21","grupo":"EPEX","era":"Prelude of Anxiety Chapter 1. '21st Century Boys'","idol":"","img":"https://cdn.imgchest.com/files/86e925fbc367.png"},{"id":"BADVZO","grupo":"BADVILLAIN","era":"ZOOM","idol":"","img":"https://cdn.imgchest.com/files/9e64d5fc4810.png"},{"id":"BILTBP","grupo":"BILLLIE","era":"The Billage Of Perception Chapter Three","idol":"","img":"https://cdn.imgchest.com/files/84f8b6dddf2b.png"},{"id":"KARDRE","grupo":"KARD","era":"RE:","idol":"","img":"https://cdn.imgchest.com/files/dbf8b4d07570.png"},{"id":"EVAROD","grupo":"SOLO","era":"RIDE or DIE","idol":"Evan","img":"https://cdn.imgchest.com/files/fb8619df4dc1.png"},{"id":"MSAACS","grupo":"Miss A","era":"A Class","idol":"","img":"https://cdn.imgchest.com/files/c361adc49832.png"},{"id":"ONLIP1","grupo":"OnlyOneOf","era":"Instinct Part. 1","idol":"","img":"https://cdn.imgchest.com/files/45beec310a7a.webp"},{"id":"MAYEFL","grupo":"MAMAMOO","era":"Yellow Flower","idol":"","img":"https://cdn.imgchest.com/files/7537c57fbe38.png"},{"id":"ITZICY","grupo":"ITZY","era":"IT'z ICY","idol":"","img":"https://cdn.imgchest.com/files/bf0bb775a0ea.png"},{"id":"CLLOXX","grupo":"CLASS:Y","era":"LOVE XX","idol":"","img":"https://cdn.imgchest.com/files/1a095e3e94a7.png"},{"id":"AESWDA","grupo":"aespa","era":"WDA","idol":"","img":"https://cdn.imgchest.com/files/6b9eb4d57e51.png"},{"id":"RVCHKI","grupo":"Red Velvet","era":"Chill Kill","idol":"","img":"https://cdn.imgchest.com/files/0737772e7f3c.png"},{"id":"ENBOCA","grupo":"ENHYPEN","era":"BORDER : CARNIVAL","idol":"","img":"https://cdn.imgchest.com/files/0aea7b6a6490.png"},{"id":"STKIOD","grupo":"Stray Kids","era":"ODDINARY","idol":"","img":"https://cdn.imgchest.com/files/5045601ad049.png"},{"id":"MXFALO","grupo":"MONSTA X","era":"Fatal Love","idol":"","img":"https://cdn.imgchest.com/files/b5dbc32ee343.png"},{"id":"SOIMDU","grupo":"SOLO","era":"Duality","idol":"I.M","img":"https://cdn.imgchest.com/files/ac58add7fb4a.png"},{"id":"KADAYE","grupo":"SOLO","era":"Yellow","idol":"Kang Daniel","img":"https://cdn.imgchest.com/files/57f49b59f8d7.png"},{"id":"HYODEP","grupo":"SOLO","era":"DEEP","idol":"HYO","img":"https://cdn.imgchest.com/files/9e70928cd793.png"},{"id":"SHMTTM","grupo":"SHINee","era":"Married To The Music","idol":"","img":"https://cdn.imgchest.com/files/666914eeabad.png"},{"id":"N127FA","grupo":"NCT127","era":"Favorite","idol":"","img":"https://cdn.imgchest.com/files/d3b229d8ee2e.png"},{"id":"NEONBI","grupo":"NEXZ","era":"One Bite","idol":"","img":"https://cdn.imgchest.com/files/305ca8df5f4a.png"},{"id":"IDLIND","grupo":"i-dle","era":"I Never Die","idol":"","img":"https://cdn.imgchest.com/files/0c009accc8b3.png"},{"id":"SOSUTA","grupo":"SOLO","era":"TAIL","idol":"Sunmi","img":"https://cdn.imgchest.com/files/ad42a29c4e28.png"},{"id":"HOLLYB","grupo":"SOLO","era":"Loved You Better","idol":"Holland","img":"https://cdn.imgchest.com/files/e7c83682d9f0.png"},{"id":"SESOSY","grupo":"SOLO","era":"Solar System","idol":"Sejeong","img":"https://cdn.imgchest.com/files/a675aa06a4d9.png"},{"id":"EXOOBS","grupo":"EXO","era":"Obsession","idol":"","img":"https://cdn.imgchest.com/files/942d07f7d4df.png"},{"id":"TNGDA1","grupo":"SOLO","era":"Never Gonna Dance Again: ACT 1","idol":"Taemin","img":"https://cdn.imgchest.com/files/8392e4b7ddce.png"},{"id":"MINCHA","grupo":"SOLO","era":"CHASE","idol":"Minho","img":"https://cdn.imgchest.com/files/b3518270b973.png"},{"id":"KEYKIL","grupo":"SOLO","era":"Killer","idol":"KEY","img":"https://cdn.imgchest.com/files/284ba17ce127.png"},{"id":"DPMITO","grupo":"SOLO","era":"Moodswings In To Order","idol":"DPR IAN","img":"https://cdn.imgchest.com/files/2fbf2e1bcf63.png"},{"id":"FXELSH","grupo":"f(x)","era":"Electric Shock","idol":"","img":"https://cdn.imgchest.com/files/4bacd1a42e7d.png"},{"id":"BTCSUO","grupo":"BILLLIE","era":"the collective soul and unconscious: chapter one","idol":"","img":"https://cdn.imgchest.com/files/9aae04630b87.png"},{"id":"BMOTS7","grupo":"BTS","era":"Map Of The Soul: 7","idol":"","img":"https://cdn.imgchest.com/files/1a77405f5cdc.png"},{"id":"XLIGOD","grupo":"XLOV","era":"I,God","idol":"","img":"https://cdn.imgchest.com/files/39f9015d3adc.png"},{"id":"KATGAB","grupo":"KATSEYE","era":"Gabriela","idol":"","img":"https://cdn.imgchest.com/files/6e9d4b37cd95.png"},{"id":"ATEZTO","grupo":"ATEEZ","era":"TREASURE EP.2: Zero To One","idol":"","img":"https://cdn.imgchest.com/files/e39cb66224b0.png"},{"id":"&TEGIB","grupo":"&TEAM","era":"Go In Blind","idol":"","img":"https://cdn.imgchest.com/files/b9a269a273da.png"},{"id":"RESRUN","grupo":"RESCENE","era":"Runaway","idol":"","img":"https://cdn.imgchest.com/files/f4d6693bb342.png"},{"id":"NFSTOU","grupo":"NMIXX","era":"Fe3O4: STICK OUT","idol":"","img":"https://cdn.imgchest.com/files/fefed6d1d958.png"},{"id":"STLOKI","grupo":"STAYC","era":"Lover, Killer","idol":"","img":"https://cdn.imgchest.com/files/5217e3b32c2a.png"},{"id":"VIXKRA","grupo":"VIXX","era":"Kratos","idol":"","img":"https://cdn.imgchest.com/files/49c658afcbc2.png"},{"id":"XHBEMI","grupo":"Xdinary Heroes","era":"Beautiful Mind","idol":"","img":"https://cdn.imgchest.com/files/3acb724569fc.png"},{"id":"TWIYOY","grupo":"TWICE","era":"YES or YES","idol":"","img":"https://cdn.imgchest.com/files/7cbc55e8def0.png"},{"id":"EVADOM","grupo":"SOLO","era":"DEATH OF ME","idol":"EVAN","img":"https://cdn.imgchest.com/files/21ecd604fab5.png"},{"id":"PUKIHE","grupo":"PURPLE KISS","era":"HEADWAY","idol":"","img":"https://cdn.imgchest.com/files/ec9e50dd12cf.png"},{"id":"HOSSPI","grupo":"SOLO","era":"Spider","idol":"HOSHI","img":"https://cdn.imgchest.com/files/ec3871640a68.webp"},{"id":"TXM2TC","grupo":"TXT","era":"minisode 2: Thursday's Child","idol":"","img":"https://cdn.imgchest.com/files/a6cb505a0349.webp"},{"id":"ONEDEV","grupo":"ONEUS","era":"DEVIL","idol":"","img":"https://cdn.imgchest.com/files/38d357a19983.png"},{"id":"ITZBLY","grupo":"ITZY","era":"Boys Like You","idol":"","img":"https://cdn.imgchest.com/files/8cb257f35b1b.png"},{"id":"HWAMAR","grupo":"SOLO","era":"Maria","idol":"","img":"https://cdn.imgchest.com/files/6444d3ca6a0d.png"},{"id":"AONTBS","grupo":"aoen","era":"The Blue Sun","idol":"","img":"https://cdn.imgchest.com/files/189e988e6100.png"},{"id":"BCAFCR","grupo":"Baby DONT Cry","era":"AFTER CRY","idol":"","img":"https://cdn.imgchest.com/files/33d643ccebd3.png"},{"id":"BILTC1","grupo":"Billlie","era":"The Collective Soul And Unconscious: Chapter","idol":"","img":"https://cdn.imgchest.com/files/615644c1a6ca.png"},{"id":"BILTC2","grupo":"Billlie","era":"The Collective Soul And Unconscious: Chapter  Two","idol":"","img":"https://cdn.imgchest.com/files/615644c1a6ca.png"},{"id":"DRETTL","grupo":"Dreamcatcher","era":"Dystopia : The Tree of Language","idol":"","img":"https://cdn.imgchest.com/files/fce7f40c957c.png"},{"id":"SOSOWW","grupo":"SOLO","era":"What a Wonderful Life","idol":"SOYEON","img":"https://cdn.imgchest.com/files/9b38927ec981.png"},{"id":"GFRSOG","grupo":"GFRIEND","era":"Season Of Glass","idol":"","img":"https://cdn.imgchest.com/files/128b7925a79b.png"},{"id":"VEVECO","grupo":"VERIVERY","era":"CONFETTI","idol":"","img":"https://cdn.imgchest.com/files/b7f9ff4cacd8.png"},{"id":"ITZBTB","grupo":"ITZY","era":"BORN TO BE","idol":"","img":"https://cdn.imgchest.com/files/8d346beeacb7.png"},{"id":"SOJICL","grupo":"SOLO","era":"click","idol":"JISOO","img":"https://cdn.imgchest.com/files/47d40220097b.png"},{"id":"PTNWET","grupo":"PENTAGON","era":"WE:TH","idol":"","img":"https://cdn.imgchest.com/files/5dba96ba6830.png"},{"id":"ASCSWY","grupo":"ASC2NT","era":"Still with you","idol":"","img":"https://cdn.imgchest.com/files/1a763d9521b6.png"},{"id":"SODODO","grupo":"SOLO","era":"DOPAMINE","idol":"D.O","img":"https://cdn.imgchest.com/files/ad58bd45ca8f.png"},{"id":"LNGSWI","grupo":"LNGSHOT","era":"S.W.I.S.H","idol":"","img":"https://cdn.imgchest.com/files/7bd571ec529d.png"},{"id":"MCNDYC","grupo":"MCND","era":"Devil Youth Club","idol":"","img":"https://cdn.imgchest.com/files/4acfba5f036a.png"},{"id":"IZOBLO","grupo":"IZ*ONE","era":"BLOOM*IZ","idol":"","img":"https://cdn.imgchest.com/files/59f632202fdc.png"},{"id":"82MHEA","grupo":"82MAJOR","era":"HEAT","idol":"","img":"https://cdn.imgchest.com/files/ab83aa6956ae.png"},{"id":"SOCHDE","grupo":"SOLO","era":"DEMENTE","idol":"Chung Ha","img":"https://cdn.imgchest.com/files/3f11b736916b.png"},{"id":"H2HICH","grupo":"Hearts2Hearts","era":"ICONIC HEART","idol":"","img":"https://cdn.imgchest.com/files/dd6a25d8f359.png"},{"id":"SKZT&T","grupo":"Stray Kids","era":"THIS & THAT","idol":"","img":"https://cdn.imgchest.com/files/53901b8acd82.png"},{"id":"ENHTSB","grupo":"ENHYPEN","era":"THE SIN : BLISS","idol":"","img":"https://cdn.imgchest.com/files/027135a08b3a.png"},{"id":"LSFMMN","grupo":"LE SSERAFIM","era":"Made My Night","idol":"","img":"https://cdn.imgchest.com/files/c99d28caff7d.png"},{"id":"BNDHDE","grupo":"BOYNEXTDOOR","era":"HOME: DELUXE","idol":"","img":"https://cdn.imgchest.com/files/03cae8dfd608.png"},{"id":"MAMMIC","grupo":"MAMAMOO","era":"MIC ON","idol":"","img":"https://cdn.imgchest.com/files/39056e46709c.png"},{"id":"JPDFLI","grupo":"Jay Park & Dayoung","era":"FLIRTY","idol":"","img":"https://cdn.imgchest.com/files/d6ef15bbfe01.png"},{"id":"SOONKA","grupo":"SOLO","era":"KAKERA","idol":"ONEW","img":"https://cdn.imgchest.com/files/934da9d0afe9.png"},{"id":"NCWISP","grupo":"NCT WISH","era":"I SPY","idol":"","img":"https://cdn.imgchest.com/files/f1baedc48ea9.png"},{"id":"BADOVE","grupo":"BADVILLAIN","era":"OVERSTEP","idol":"","img":"https://cdn.imgchest.com/files/c60eecae707b.png"},{"id":"UAUPYY","grupo":"UAU","era":"Playlist #Your Youth","idol":"","img":"https://cdn.imgchest.com/files/b397f048f149.png"},{"id":"NEXSAU","grupo":"NEXZ","era":"SAUCIN'","idol":"","img":"https://cdn.imgchest.com/files/747d4f2193fc.png"},{"id":"NCVACH","grupo":"NCV","era":"ACHIEVE","idol":"","img":"https://cdn.imgchest.com/files/6f3512650caa.png"},{"id":"IAMWTS","grupo":"In A Minute","era":"When the sun goes down : Midnight","idol":"","img":"https://cdn.imgchest.com/files/4c3efa074253.png"},{"id":"NIZSOG","grupo":"NiziU","era":"Sour Grapes","idol":"","img":"https://cdn.imgchest.com/files/b24203b29f2f.png"},{"id":"SODOAL","grupo":"SOLO","era":"alive","idol":"Donghae","img":"https://cdn.imgchest.com/files/053926856943.png"},{"id":"HRSSKI","grupo":"HRS","era":"Skibidi","idol":"","img":"https://cdn.imgchest.com/files/b1fc0581ce64.png"},{"id":"SOLIPP","grupo":"SOLO","era":"Press Play","idol":"LISA","img":"https://cdn.imgchest.com/files/50cdd9829fb4.png"},{"id":"GWSTOS","grupo":"GWSN","era":"THE OTHER SIDE OF THE MOON","idol":"","img":"https://cdn.imgchest.com/files/74a505b156f7.png"},{"id":"T&JDIL","grupo":"TXT & Jonas Brothers","era":"Do It Like That","idol":"","img":"https://cdn.imgchest.com/files/0a7219a59be9.png"},{"id":"M&H82P","grupo":"MARK&HAECHAN","era":"+82 Pressin'","idol":"","img":"https://cdn.imgchest.com/files/c0cefc6baee6.png"},{"id":"SOBABA","grupo":"SOLO","era":"BAMESIS","idol":"BamBam","img":"https://cdn.imgchest.com/files/d4c8195473f2.png"},{"id":"SOMAMF","grupo":"SOLO","era":"My Friend","idol":"MARK","img":"https://cdn.imgchest.com/files/97097ca8fbb0.png"},{"id":"SOHANF","grupo":"SOLO","era":"NO FEAR","idol":"Hanbin","img":"https://cdn.imgchest.com/files/96465c5bbc77.png"},{"id":"SOJAUN","grupo":"SOLO","era":"Unconditional","idol":"Jaehyun","img":"https://cdn.imgchest.com/files/1603ffe5da88.png"},{"id":"KIIWKK","grupo":"KiiiKiii","era":"WhyKiiiKiii","idol":"","img":"https://cdn.imgchest.com/files/5dec962bfe7e.png"},{"id":"EXOREV","grupo":"EXO","era":"REVERXE","idol":"","img":"https://cdn.imgchest.com/files/0716521713b6.png"},{"id":"CORMOT","grupo":"CORTIS","era":"MOTION","idol":"","img":"https://cdn.imgchest.com/files/18dc8805f98e.png"},{"id":"IVEISW","grupo":"IVE","era":"IVE SWITCH","idol":"","img":"https://cdn.imgchest.com/files/ff8cd10edfbe.png"},{"id":"SOCHHR","grupo":"SOLO","era":"HUSH RUSH","idol":"LEE CHAEYEON","img":"https://cdn.imgchest.com/files/6c0288ebc5fa.png"},{"id":"SOJUNU","grupo":"SOLO","era":"null","idol":"JUNNY","img":"https://cdn.imgchest.com/files/1e6d4257f389.png"},{"id":"WSLNOB","grupo":"SOYEON, WINTER, LIZ","era":"NOBODY","idol":"","img":"https://cdn.imgchest.com/files/65c7304228f2.png"},{"id":"GSTCHA","grupo":"GIRLSET","era":"CHAT","idol":"","img":"https://cdn.imgchest.com/files/17f4a34a3758.png"},{"id":"SOKEDV","grupo":"SOLO","era":"dejavu","idol":"Kwon Eunbi","img":"https://cdn.imgchest.com/files/41732026e3ea.png"},{"id":"SOIRBF","grupo":"SOLO","era":"Biggest Fan","idol":"IRENE","img":"https://cdn.imgchest.com/files/f54b38e8ca1e.png"},{"id":"TUIT&P","grupo":"TUIDE","era":"TUNE & PLAY","idol":"","img":"https://cdn.imgchest.com/files/62587ce145a9.png"},{"id":"SOTATC","grupo":"SOLO","era":"This Christmas","idol":"Taeyeon","img":"https://cdn.imgchest.com/files/20f9331e34a4.png"},{"id":"KIOFGR","grupo":"KISS OF LIFE","era":"Greedy","idol":"","img":"https://cdn.imgchest.com/files/4a66e98b35a8.png"},{"id":"GOT7PY","grupo":"GOT7","era":"PRESENT : YOU","idol":"","img":"https://cdn.imgchest.com/files/86cadd39e682.png"},{"id":"WAYVSM","grupo":"WayV","era":"SMCU EXPRESS 2022","idol":"","img":"https://cdn.imgchest.com/files/0ef96dc48220.png"},{"id":"TTSDSA","grupo":"TTS","era":"Dear Santa","idol":"","img":"https://cdn.imgchest.com/files/6cfc875d5582.png"},{"id":"SOCHHA","grupo":"SOLO","era":"Heart Attack","idol":"CHUU","img":"https://cdn.imgchest.com/files/25ecb5e6bd3e.png"},{"id":"ARTTC3","grupo":"ARTMS","era":"The Carol 3.0","idol":"","img":"https://cdn.imgchest.com/files/459e6d77b50e.png"},{"id":"TWIM&H","grupo":"TWICE","era":"Merry & Happy","idol":"","img":"https://cdn.imgchest.com/files/6981f238c7a0.png"},{"id":"SKZCEV","grupo":"Stray Kids","era":"Christmas EveL","idol":"","img":"https://cdn.imgchest.com/files/7f8525465f4c.png"},{"id":"REAEBC","grupo":"Red Velvet X aespa","era":"Beautiful Christmas","idol":"","img":"https://cdn.imgchest.com/files/4421bb7f9d10.png"},{"id":"SOKASM","grupo":"SOLO","era":"SMCU EXPRESS 2021","idol":"BoA","img":"https://cdn.imgchest.com/files/6796f7b52efc.png"},{"id":"NCTSME","grupo":"NCT127","era":"SMCU EXPRESS 2021","idol":"","img":"https://cdn.imgchest.com/files/3783ce8cedf7.png"},{"id":"NCDRCA","grupo":"NCT Dream","era":"CANDY","idol":"","img":"https://cdn.imgchest.com/files/9ca3c461aefa.png"},{"id":"SHINSM","grupo":"SHINee","era":"SMCU EXPRESS 2021","idol":"","img":"https://cdn.imgchest.com/files/436f1488142b.webp"},{"id":"EXOMND","grupo":"EXO","era":"Miracles In December","idol":"","img":"https://cdn.imgchest.com/files/8389f3ad95c9.png"},{"id":"ATZZTO","grupo":"ATEEZ","era":"TREASURE EP.2 : ZERO TO ONE","idol":"","img":"https://cdn.imgchest.com/files/e39cb66224b0.png"}];
// Modo prueba: 60 cartas al azar del bot, como si fueran tuyas
function datosPrueba() {
  const pool = catalogo.filter(c => c[1].toLowerCase() !== "staff");
  const cartas = [];
  for (let k = 0; k < 60 && pool.length; k++) {
    const c = pool[Math.floor(Math.random() * pool.length)];
    let img = "";
    if (c[7] && esLocal(c[7])) img = c[7];
    else try { img = c[7] ? API + new URL(c[7].replace(/\?.*$/, "")).pathname : ""; } catch {}
    cartas.push({ codigo: c[8] + "." + (k + 1), id: c[8], idol: c[0], grupo: c[1], era: c[2], evento: c[4], rareza: c[3], copia: 1 + Math.floor(Math.random() * 40),
      obtenida: Date.now() - Math.floor(Math.random() * 3e10), enVenta: k % 9 === 0, nft: k % 7 === 0, img });
  }
  // unos packs de ejemplo (sin customs inventadas)
  const packs = ["martin", "martin", "shuffle", "elite", "ultra", "mythical", "martin"].map((tipo, k) => ({ codigo: "P" + k, tipo, obtenida: Date.now() }));
  return { coins: 561967, tinkets: 2465, racha: 4, membresia: "go", bio: "coleccionista de STAYC y RIIZE ✿ cambio duplicados", cartas, items: { packs, otros: [] } };
}
// botón de abajo a la derecha para entrar y salir del modo prueba
// (solo en la vista de Claude; en la página real no aparece)
function pintarBotonPrueba() {
  const b = campo("btn-prueba");
  if (!b) return;
  const si = enPrueba();
  b.hidden = !PRUEBA_PERMITIDA;
  b.textContent = si ? "✕ Salir del modo prueba" : "👁 Ver con la sesión iniciada (prueba)";
  b.classList.toggle("activo", si);
}
campo("btn-prueba").addEventListener("click", () => {
  ponerPrueba(!enPrueba());
  pintarSesion();
  cargarYo();
});
pintarBotonPrueba();
// Búsqueda: cuando el filtro deja 24 cartas o menos, trae del bot todas sus copias con sus dueños
function pedirCopias() {
  const s = sesionDiscord();
  if (!modoReal || !s || !s.tok) return;
  const [idol, grupo, era, evento, rareza] = bFiltros.map(f => f.value.trim().toLowerCase());
  if (!idol && !grupo && !era && !evento && !rareza) return;
  const cartasVistas = [];
  for (let i = 0; i < catalogo.length && cartasVistas.length <= 24; i++) {
    const c = catalogo[i];
    if (mismoIdol(c[0], idol) && coincide(c[1], grupo) && coincide(c[2], era) && coincide(c[4], evento) && (!rareza || c[3] == rareza)) cartasVistas.push(i);
  }
  const nuevas = cartasVistas.length > 24 ? [] : cartasVistas.filter(i => !copiasPedidas.has(catalogo[i][8]));
  if (!nuevas.length) return;
  for (const i of nuevas) copiasPedidas.add(catalogo[i][8]);
  Promise.all(nuevas.map(i => api("/api/copias/" + encodeURIComponent(catalogo[i][8]), true).then(lista => {
    for (const x of lista) if (x.duenoId !== s.id) copias.push({ i, n: x.copia, dueno: x.dueno || "?", nft: x.nft, meta: x });
  }).catch(e => { copiasPedidas.delete(catalogo[i][8]); console.warn("API copias:", e); }))).then(() => pintarBusqueda());
}
// todas las cartas del juego (el Índice) y la pared de cartas de inicio.
// La última lista que mandó el bot queda guardada en este navegador, así la próxima vez todo aparece al toque
const TICKET = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5V6.5a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 6.5v2a3.5 3.5 0 0 0 0 7v2a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-2a3.5 3.5 0 0 0 0-7z"/><path d="M14.5 5v2.2M14.5 10.9v2.2M14.5 16.8V19" stroke-linecap="round"/></svg>`;
// quién hizo cada carta: id de la carta -> id de Discord de quien la diseñó (y sus nombres y fotos aparte)
const HECHA = new Map();
var DISENADORES = {};
function usarCatalogo(lista) {
  catalogo.length = 0;
  indiceCat.clear();
  for (const c of lista) {
    if (c.hecha) HECHA.set(c.id, c.hecha);
    // las customs (y Staff) no van en el Índice, la Búsqueda ni los filtros: solo aparecen en tu inventario
    if (c.custom || String(c.grupo).toLowerCase() === "staff" || /custom/i.test([c.idol, c.grupo, c.era, c.evento].join(" "))) continue;
    const [a, b] = coloresDe(c.id);
    indiceCat.set(c.id, catalogo.length);
    catalogo.push([c.idol, c.grupo, c.era, c.rareza, c.evento, a, b, imgApi(c.img), c.id, !!c.custom]);
  }
  modoReal = true;
  llenarMuro();
  try { pintarPortada(); } catch {}
  try { pintarInicio(); } catch {}
}
// pared de inicio: cartas al azar de todo el bot (eras y eventos), distintas en cada visita.
// Cada columna repite sus 3 cartas para que el movimiento no se corte. Cada carta aparece cuando su foto ya cargó

// PORTADA: el abanico de adelante (solo cartas de eras) se puede arrastrar para cambiar las cartas de lugar; el cartel dice la del medio
const phAban = document.getElementById("ph-abanico");
function phNombreMedio() { const m = phAban && phAban.querySelector(".s2"); if (m) campo("ph-nom").textContent = m.dataset.n || ""; }
(() => {
  if (!phAban) return;
  const cs = [...phAban.querySelectorAll(".ph-c")];
  cs.forEach(c => c.addEventListener("animationend", () => c.classList.add("listo"), { once: true }));
  setTimeout(() => cs.forEach(c => c.classList.add("listo")), 1600);
  const lugar = c => [...c.classList].find(k => /^s\d$/.test(k));
  let a = null, x0 = 0, y0 = 0, obj = null;
  cs.forEach(c => c.addEventListener("pointerdown", e => { a = c; x0 = e.clientX; y0 = e.clientY; c.classList.add("listo", "agarrada"); try { c.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); }));
  addEventListener("pointermove", e => {
    if (!a) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    a.style.transform = `translate(${dx}px,${dy}px) var(--t) rotate(${dx / 25}deg)`;
    a.style.pointerEvents = "none";
    const d = document.elementsFromPoint(e.clientX, e.clientY).find(el => el !== a && el.classList.contains("ph-c"));
    a.style.pointerEvents = "";
    if (d !== obj) { obj && obj.classList.remove("blanco"); obj = d; obj && obj.classList.add("blanco"); }
  });
  const soltar = () => {
    if (!a) return;
    a.classList.remove("agarrada"); a.style.transform = "";
    if (obj) { obj.classList.remove("blanco"); const la = lugar(a), lo = lugar(obj); a.classList.replace(la, lo); obj.classList.replace(lo, la); }
    a = null; obj = null; phNombreMedio();
  };
  addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
})();
// con el catálogo del bot: cuántas cartas y grupos hay, y 5 cartas de eras al azar en el abanico (cambian cuando ya cargaron las fotos)
{ const p = document.querySelector(".ph-pista"); if (p) p.append(...[...p.children].map(n => n.cloneNode(true))); }
function pintarPortada() {
  const pool = catalogo.filter(c => !c[9] && c[7] && String(c[1]).toLowerCase() !== "staff");
  if (!pool.length) return;
  campo("ph-cartas").textContent = fmtNum(pool.length);
  campo("ph-grupos").textContent = fmtNum(new Set(pool.map(c => String(c[1]).trim().toLowerCase())).size);
  if (!pintarPortada.jug && SIN_DEMO && typeof API === "string") {
    pintarPortada.jug = true;
    // jugadores: sale del top del día del bot; si la API vieja no lo tiene, queda "Grupos"
    fetch(API + "/api/numeros").then(r => r.ok ? r.json() : null).then(d => {
      if (!d || !(d.jugadores > 0)) return;
      campo("ph-grupos").textContent = fmtNum(d.jugadores);
      const et = campo("ph-grupos").nextElementSibling; et.dataset.i18n = "n_players"; et.textContent = tr("n_players");
    }).catch(() => {});
  }
  if (pintarPortada.listo || !SIN_DEMO || !phAban) return;
  const eras = pool.filter(c => c[2] && !c[4]);
  if (eras.length < 5) return;
  pintarPortada.listo = true;
  const elegidas = [], usadas = new Set();
  for (let k = 0; k < 60 && elegidas.length < 5; k++) { const c = eras[Math.floor(Math.random() * eras.length)]; if (!usadas.has(c[8])) { usadas.add(c[8]); elegidas.push(c); } }
  const urls = elegidas.map(c => typeof API === "string" && c[7].startsWith(API + "/img/") && !c[7].includes("?") ? c[7] + "?w=400" : c[7]);
  Promise.all(urls.map(u => new Promise((ok, mal) => { const im = new Image(); im.onload = ok; im.onerror = mal; im.src = u; }))).then(() => {
    const porLugar = ["s0", "s1", "s2", "s3", "s4"].map(l => phAban.querySelector(".ph-c." + l));
    porLugar.forEach((el, k) => { if (!el) return; el.src = urls[k]; el.dataset.n = `${elegidas[k][0]} · ${elegidas[k][2]}`; });
    phNombreMedio();
  }).catch(() => {});
}
function llenarMuro() {
  if (llenarMuro.listo || muroFijo.length) return; // el muro ya está armado con las cartas que vienen en la página
  const pool = catalogo.filter(c => !c[9] && c[7] && c[1].toLowerCase() !== "staff");
  if (!pool.length) return;
  llenarMuro.listo = true;
  const usadas = new Set();
  const alAzar = () => {
    let c;
    for (let k = 0; k < 20; k++) { c = pool[Math.floor(Math.random() * pool.length)]; if (!usadas.has(c[8])) break; }
    usadas.add(c[8]);
    return c;
  };
  for (const col of document.querySelectorAll("#muro .col")) {
    const elegidas = [alAzar(), alAzar(), alAzar()].map(c => mini(c[7]));
    elegidas.forEach((u, k) => {
      const im = new Image();
      im.onload = () => [...col.querySelectorAll(".carta")].forEach((d, j) => {
        if (j % 3 !== k) return;
        d.classList.remove("vacia");
        d.classList.add("con-img", "llega");
        d.textContent = "";
        d.style.backgroundImage = `url("${u}")`;
      });
      im.src = u;
    });
  }
}
(async () => {
  // vista de prueba (Claude): tu inventario de prueba sale al toque con cartas reales del bot, sin esperar al bot
  if (!SIN_DEMO && enPrueba()) {
    try {
      catalogo.forEach((c, i) => indiceCat.set(c[8], i));
      aplicarYo(datosPrueba());
      // en la Búsqueda, además de las tuyas, copias de otros jugadores (de ejemplo) de esas mismas cartas
      catalogo.forEach((c, i) => {
        for (let k = 0; k < 2 + (i % 3); k++) copias.push({ i, n: 1 + ((i * 7 + k * 13) % 60), dueno: DUENOS[(i * 3 + k) % DUENOS.length], nft: (i + k) % 6 === 0 });
      });
      copias.sort((x, y) => x.i - y.i || x.n - y.n);
      pintarBusqueda();
    } catch (e) { console.warn(e); }
  }
  // tu cuenta se pide YA, al mismo tiempo que el catálogo (antes esperaba a que llegara el catálogo)
  { const s0 = sesionDiscord(); if (SIN_DEMO && !enPrueba() && s0 && s0.tok) pedirYo().catch(() => {}); }
  let guardado = null;
  if (SIN_DEMO) { try { guardado = await leerGuardado("catalogo_bot"); if (guardado) usarCatalogo(JSON.parse(guardado)); } catch { guardado = null; } }
  if (modoReal) cargarYo();
  try {
    fetch(API + "/api/disenadores").then(r => r.ok ? r.json() : {}).then(d => { DISENADORES = d || {}; }).catch(() => {});
    const r = await fetch(API + "/api/catalogo");
    if (!r.ok) throw new Error("/api/catalogo " + r.status);
    const texto = await r.text();
    if (texto === guardado) return; // no cambió nada
    usarCatalogo(JSON.parse(texto));
    if (SIN_DEMO) guardarGrande("catalogo_bot", texto);
    await cargarYo();
  } catch (e) {
    console.warn("No se pudo conectar con la API de Martin:", e);
    if (SIN_DEMO && !modoReal) pintarBusqueda();
  }
})();
for (const b of document.querySelectorAll(".il-entrar")) b.addEventListener("click", () => campo("nav-entrar").click()); // usa el mismo login de la barra
// NFT: tus grupos, idols, eras y eventos NFT. Con sesión se guardan en el bot (lo mismo que /nft add en Discord);
// en el modo prueba quedan en este navegador. Cada cosa es un texto: "CORTIS" = grupo, "idol:Martin", "era:Fever", "ev:Pride"
var nftDelBot = null; // lo que trajo /api/yo
function claveNft() { const s = sesionDiscord(); return "nft_grupos_" + (s ? s.id : "anon"); }
function gruposNft() {
  if (nftDelBot && !enPrueba()) return new Set(nftDelBot);
  try { return new Set(JSON.parse(localStorage.getItem(claveNft()) || "[]").map(v => v.includes("|") ? "idol:" + v.split("|")[1] : v)); } catch { return new Set(); }
}
// de qué grupo es cada idol que marcaste (para mostrarlo en la etiqueta cuando el nombre se repite)
function grupoNftDe() { try { return JSON.parse(localStorage.getItem("nft_grupo_de") || "{}"); } catch { return {}; } }
function nftAListas(m) {
  const r = { groups: [], idols: [], eras: [], eventos: [] };
  for (const v of m) {
    if (v.startsWith("ev:")) r.eventos.push(v.slice(3));
    else if (v.startsWith("idol:")) r.idols.push(v.slice(5));
    else if (v.startsWith("era:")) r.eras.push(v.slice(4));
    else r.groups.push(v);
  }
  return r;
}
function nftDeListas(n) {
  return [...(n.groups || []), ...(n.idols || []).map(x => "idol:" + x), ...(n.eras || []).map(x => "era:" + x), ...(n.eventos || []).map(x => "ev:" + x)];
}
// ¿esta carta del catálogo es NFT según tus marcas? (las mismas reglas que /search en Discord)
function reglaNft(c, m) {
  return m.has(c[1]) || m.has("idol:" + c[0]) || (!!c[2] && m.has("era:" + c[2])) || (!!c[4] && m.has("ev:" + c[4]));
}
// tus copias en la Búsqueda muestran "NFT" según lo que marcaste
function marcarMisCopias() {
  const m = gruposNft();
  for (const cp of copias) if (cp.tuya || cp.dueno === "usuario") cp.nft = reglaNft(catalogo[cp.i], m);
}
function guardarNft(m) {
  try { localStorage.setItem(claveNft(), JSON.stringify([...m])); } catch {}
  const s = sesionDiscord();
  if (s && s.tok && !enPrueba()) {
    nftDelBot = [...m];
    fetch(API + "/api/nft", { method: "POST", headers: { Authorization: "Bearer " + s.tok, "Content-Type": "application/json" }, body: JSON.stringify(nftAListas(m)) })
      .then(r => { if (!r.ok) throw new Error(r.status); if (busquedaServidor()) pintarBusqueda(pintarBusqueda.pag); })
      .catch(e => { console.warn("API /api/nft:", e); avisoNft(nftT("no_guardo"), true); });
  }
  marcarMisCopias();
  pintarBusqueda();
}
var NFT_TXT = {
  es: { p: "Las cartas de estos idols y eventos quedan fuera de los intercambios. Se guarda en el bot, igual que /nft add.", grupo: "Grupo", idols: "Idols", modo: "Miembros", eventos: "Eventos",
    todos: "Todo el grupo", solo: "Solo los idols que escribe", limpiar: "Limpiar", agregar: "+ Agregar", ayuda: "Separa idols y eventos con comas. Un grupo a la vez.",
    tit: "Agregar a tu lista", n_idols: "idol(s)", n_grupos: "grupo(s) entero(s)", n_eventos: "evento(s)", quitar_g: "Quitar grupo", quitar_t: "Quitar todo", eventos_t: "Eventos", eras_t: "Eras", todo: "Todo el grupo", tus: "Tus NFT", buscar: "Buscar en esta lista", vacio: "Todavía no agregaste nada.", entero: "todo el grupo", evento: "evento", sacar: "Sacar",
    falta_grupo: "Escribe un grupo o un evento.", falta_idols: "Escribe los idols o elige \"Todo el grupo\".", idol_sin_grupo: "Para marcar un idol, escribe también su grupo.", no_grupo: "No encontré el grupo \"{x}\".", no_hay: "No encontré: {x}.", listo: "¡Agregado!", no_guardo: "No se pudo guardar en el bot. Prueba de nuevo." },
  en: { p: "Cards of these idols and events are kept out of trades. Saved to the bot, same as /nft add.", grupo: "Group", idols: "Idols", modo: "Members", eventos: "Events",
    todos: "Whole group", solo: "Only the idols I typed", limpiar: "Clear", agregar: "+ Add", ayuda: "Separate idols and events with commas. One group at a time.",
    tit: "Add to your list", n_idols: "idol(s)", n_grupos: "whole group(s)", n_eventos: "event(s)", quitar_g: "Remove group", quitar_t: "Remove all", eventos_t: "Events", eras_t: "Eras", todo: "Whole group", tus: "Your NFTs", buscar: "Search this list", vacio: "You haven't added anything yet.", entero: "whole group", evento: "event", sacar: "Remove",
    falta_grupo: "Type a group or an event.", falta_idols: "Type the idols or pick \"Whole group\".", idol_sin_grupo: "To mark an idol, also type their group.", no_grupo: "Couldn't find the group \"{x}\".", no_hay: "Not found: {x}.", listo: "Added!", no_guardo: "Couldn't save to the bot. Try again." }
};
function nftT(k) { return NFT_TXT[idioma === "en" ? "en" : "es"][k]; }
function pintarNft() {
  if (!NFT_TXT) return; // todavía no se cargaron los textos (se vuelve a pintar enseguida)
  const t = nftT;
  campo("nft-p").textContent = t("p");
  campo("nft-t").textContent = t("tit");
  for (const k of ["grupo", "idols", "modo", "eventos"]) campo("nft-l-" + k).textContent = t(k);
  campo("nft-modo").options[0].text = t("todos");
  campo("nft-modo").options[1].text = t("solo");
  campo("nft-limpiar").textContent = t("limpiar");
  campo("nft-agregar").textContent = t("agregar");
  if (!campo("nft-aviso").dataset.msg) campo("nft-aviso").textContent = t("ayuda");
  campo("nft-buscar").placeholder = t("buscar");
  // opciones para autocompletar grupo y evento
  const grupos = [...new Set(catalogo.map(c => c[1]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const eventos = [...new Set(catalogo.map(c => c[4]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const opts = l => l.map(v => { const o = document.createElement("option"); o.value = v; return o; });
  campo("nft-lista-g").replaceChildren(...opts(grupos));
  campo("nft-lista-e").replaceChildren(...opts(eventos));
  // abajo: lo que agregaste, como burbujas (toca una para sacarla)
  const busco = campo("nft-buscar").value.trim().toLowerCase();
  // idol: solista → "nombre · SOLO"; si no, va su grupo (el que elegiste al agregarlo, o el único que tiene)
  const gruposDe = new Map();
  for (const c of catalogo) { const k = String(c[0] || "").toLowerCase(); if (!gruposDe.has(k)) gruposDe.set(k, new Set()); if (c[1]) gruposDe.get(k).add(c[1]); }
  const esSolista = (idol, grupo) => String(idol).toLowerCase() === String(grupo).toLowerCase();
  const elegido = grupoNftDe();
  const nombreIdol = x => {
    const gs = [...(gruposDe.get(x.toLowerCase()) || [])];
    const g = elegido[x.toLowerCase()] && gs.includes(elegido[x.toLowerCase()]) ? elegido[x.toLowerCase()] : gs.length === 1 ? gs[0] : "";
    if (g) return esSolista(x, g) ? `${x} · SOLO` : `${x} · ${g}`;
    return gs.length ? `${x} · ${gs.join(" / ")}` : `${x} · idol`;
  };
  const grupoSolista = g => { const k = g.toLowerCase(); const cs = catalogo.filter(c => String(c[1] || "").toLowerCase() === k); return cs.length > 0 && cs.every(c => esSolista(c[0], g)); };
  const nombre = v => v.startsWith("ev:") ? `${v.slice(3)} · ${t("evento")}` : v.startsWith("idol:") ? nombreIdol(v.slice(5)) : v.startsWith("era:") ? `${v.slice(4)} · era` : grupoSolista(v) ? `${v} · SOLO` : `${v} · ${t("entero")}`;
  const todos = otroNft ? [...otroNft.lista] : [...gruposNft()];
  tituloNft();
  // armamos tarjetas: una por grupo (entero o con sus idols), más una de eventos y una de eras
  const tarjetas = new Map();
  const tarjeta = (k, titulo) => { if (!tarjetas.has(k)) tarjetas.set(k, { titulo, entero: null, items: [] }); return tarjetas.get(k); };
  for (const v of todos) {
    if (v.startsWith("ev:")) {
      const tj = tarjeta("~ev", t("eventos_t")), nom = sinAnio(v.slice(3)) || v.slice(3);
      const ya = tj.items.find(([, n]) => n === nom);
      ya ? ya[2].push(v) : tj.items.push([v, nom, [v]]);
    }
    else if (v.startsWith("era:")) tarjeta("~era", t("eras_t")).items.push([v, v.slice(4)]);
    else if (v.startsWith("idol:")) {
      const x = v.slice(5), gs = [...(gruposDe.get(x.toLowerCase()) || [])];
      const g = elegido[x.toLowerCase()] && gs.includes(elegido[x.toLowerCase()]) ? elegido[x.toLowerCase()] : gs.length === 1 ? gs[0] : (gs.join(" / ") || "Idols");
      tarjeta("g:" + g.toLowerCase(), g).items.push([v, x]);
    } else tarjeta("g:" + v.toLowerCase(), v).entero = v;
  }
  let nIdols = 0, nGrupos = 0, nEv = 0;
  for (const v of todos) v.startsWith("idol:") ? nIdols++ : v.startsWith("ev:") ? 0 : v.startsWith("era:") ? 0 : nGrupos++;
  nEv = new Set(todos.filter(v => v.startsWith("ev:")).map(v => sinAnio(v.slice(3)).toLowerCase())).size;
  const quitar = vs => { const m = gruposNft(); for (const v of vs) m.delete(v); guardarNft(m); pintarNft(); };
  // grupo entero: en vez de "Todo el grupo" se ven los nombres de cada integrante (salen del catálogo)
  for (const tj of tarjetas.values()) {
    if (!tj.entero) continue;
    const k = tj.entero.toLowerCase(), ya = new Set(tj.items.map(([, n]) => n.toLowerCase()));
    const miembros = [...new Set(catalogo.filter(c => String(c[1] || "").toLowerCase() === k && c[0]).map(c => c[0]))].sort((a, b) => a.localeCompare(b));
    for (const m of miembros) if (!ya.has(m.toLowerCase())) { ya.add(m.toLowerCase()); tj.items.push(["miembro:" + m, m, null, true]); }
    tj.items.sort((a, b) => a[1].localeCompare(b[1]));
  }
  // sacar un integrante de un grupo entero: el grupo pasa a ser "solo estos idols" (todos menos ese)
  const sacarMiembro = (tj, nom) => {
    const m = gruposNft(), gd = grupoNftDe();
    m.delete(tj.entero);
    for (const [, n, , deGrupo] of tj.items) if (deGrupo && n !== nom) { m.add("idol:" + n); gd[n.toLowerCase()] = tj.entero; }
    try { localStorage.setItem("nft_grupo_de", JSON.stringify(gd)); } catch {}
    guardarNft(m); pintarNft();
  };
  const lista = [...tarjetas.values()]
    .map(tj => ({ ...tj, orig: tj, items: tj.items.filter(([, n]) => !busco || n.toLowerCase().includes(busco) || tj.titulo.toLowerCase().includes(busco)) }))
    .filter(tj => !busco || tj.items.length || tj.titulo.toLowerCase().includes(busco))
    .sort((x, y) => x.titulo.localeCompare(y.titulo));
  campo("nft-elegidos-t").replaceChildren(...[[nIdols, t("n_idols")], [nGrupos, t("n_grupos")], [nEv, t("n_eventos")]].map(([n, txt]) => {
    const e = document.createElement("span"); e.className = "nft-stat";
    const b = document.createElement("b"); b.textContent = n;
    e.append(b, " " + txt); return e;
  }));
  campo("nft-grupos").replaceChildren(...lista.map(tj => {
    const c = document.createElement("article");
    c.className = "nft-tj";
    const cab = document.createElement("div");
    cab.className = "nft-tj-cab";
    const h = document.createElement("b");
    h.textContent = tj.titulo;
    const n = document.createElement("span");
    n.className = "nft-n";
    n.textContent = tj.items.length;
    const q = document.createElement("button");
    q.type = "button"; q.className = "nft-quitar";
    q.title = tj.entero || tj.items.some(([v]) => v.startsWith("idol:")) ? t("quitar_g") : t("quitar_t");
    q.setAttribute("aria-label", q.title + ": " + tj.titulo);
    q.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
    const vs = [...(tj.entero ? [tj.entero] : []), ...tj.items.filter(it => !it[3]).flatMap(([v, , todos]) => todos || [v])];
    q.addEventListener("click", () => quitar(vs));
    cab.append(h, n);
    const chips = document.createElement("div");
    chips.className = "nft-chips";
    for (const [v, nom, todos, deGrupo] of tj.items) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "nft-g"; b.textContent = nom;
      if (otroNft) { b.disabled = true; b.classList.add("solo-ver"); }
      else { b.title = t("sacar"); b.insertAdjacentHTML("beforeend", ` <b aria-hidden="true">✕</b>`); b.addEventListener("click", () => deGrupo ? sacarMiembro(tj.orig, nom) : quitar(todos || [v])); }
      chips.append(b);
    }
    c.append(cab, chips);
    if (!otroNft) c.append(q);
    return c;
  }));
  campo("nft-vacio").hidden = todos.length > 0;
  campo("nft-vacio").textContent = t("vacio");
}
// NFT de otra persona: buscas por usuario o ID de Discord y se ve su lista (sin poder tocarla)
var otroNft = null; // { id, nombre, avatar, lista }
function tituloNft() {
  const s = sesionDiscord();
  const t = campo("nft-titulo");
  const arroba = otroNft ? otroNft.usuario : s && s.usuario ? s.usuario : ""; // el usuario de Discord, sin @
  t.textContent = arroba ? tr("nft_de", { q: arroba }) : tr("u_nft");
  const av = campo("nft-avatar");
  const f = otroNft ? (otroNft.avatar ? `url("${otroNft.avatar}"), ` : "") + "linear-gradient(140deg,var(--lima),var(--azul))" : (s ? avatarDiscord(s) : "");
  av.style.backgroundImage = f; av.style.backgroundSize = f ? "cover" : "";
  campo("nft-mia").hidden = !otroNft;
  document.querySelector("#nft .nft-caja").hidden = !!otroNft;
  document.querySelector("#nft .nft-pagina").classList.toggle("solo-lista", !!otroNft); // la lista de otro va a lo ancho
  if (otroNft) campo("nft-msg").textContent = tr("nft_viendo", { q: otroNft.usuario });
}
// la NFT list de otra persona queda guardada un ratito: si ya se pidió (al abrir el menú ⋯), aparece al instante
var nftMemo = new Map();
function pedirNft(q) {
  q = String(q || "").trim().replace(/^@/, "");
  if (!q || enPrueba() || !(sesionDiscord() && sesionDiscord().tok)) return null;
  const k = q.toLowerCase(), m = nftMemo.get(k);
  if (m && Date.now() - m.t < 120e3) return m.p;
  const p = api("/api/nft/" + encodeURIComponent(q), true);
  nftMemo.set(k, { t: Date.now(), p });
  p.catch(() => nftMemo.delete(k));
  return p;
}
async function verOtroNft(q) {
  q = q.trim();
  const msg = campo("nft-msg");
  if (!q) return;
  if (!enPrueba() && !(sesionDiscord() && sesionDiscord().tok)) { msg.textContent = tr("idx_login"); return; }
  msg.textContent = tr("idx_buscando");
  try {
    let d;
    if (enPrueba()) {
      const gs = [...new Set(catalogo.map(c => c[1]).filter(Boolean))], evs = [...new Set(catalogo.map(c => c[4]).filter(Boolean))];
      const idols = catalogo.filter(() => Math.random() < .15).map(c => c[0]);
      d = { id: "0", nombre: q.replace(/^@/, ""), avatar: null, nft: { groups: gs.filter(() => Math.random() < .2), idols: [...new Set(idols)].slice(0, 8), eras: [], eventos: evs.filter(() => Math.random() < .5) } };
    } else d = await pedirNft(q);
    otroNft = { id: d.id, nombre: d.nombre || d.usuario, usuario: d.usuario || d.nombre || q.replace(/^@/, ""), avatar: d.avatar, lista: nftDeListas(d.nft || {}) };
    campo("nft-buscar").value = "";
    pintarNft();
  } catch (e) { msg.textContent = tr("idx_no"); }
}
campo("nft-otro").addEventListener("submit", e => { e.preventDefault(); verOtroNft(campo("nft-quien").value); });
// "NFT list" del menú de tu cuenta: siempre abre la tuya (aunque estuvieras mirando la de otra persona)
document.querySelector('#menu-cuenta a[href="#nft"]').addEventListener("click", () => { if (otroNft) campo("nft-mia").click(); });
campo("nft-mia").addEventListener("click", () => { otroNft = null; campo("nft-quien").value = ""; campo("nft-msg").textContent = ""; pintarNft(); });
function avisoNft(msg, mal) {
  const a = campo("nft-aviso");
  a.textContent = msg;
  a.dataset.msg = "1";
  a.classList.toggle("mal", !!mal);
  clearTimeout(avisoNft.t);
  avisoNft.t = setTimeout(() => { delete a.dataset.msg; a.classList.remove("mal"); a.textContent = nftT("ayuda"); }, 4000);
}
// al escribir idols, "Miembros" pasa solo a "Solo los idols que escribe"
campo("nft-idols").addEventListener("input", e => { campo("nft-modo").value = e.target.value.trim() ? "solo" : "todos"; });
campo("nft-limpiar").addEventListener("click", () => {
  for (const id of ["nft-grupo", "nft-idols", "nft-eventos"]) campo(id).value = "";
  campo("nft-modo").value = "todos";
});
campo("nft-agregar").addEventListener("click", () => {
  const lista = id => campo(id).value.split(",").map(x => x.trim()).filter(Boolean);
  const escrito = campo("nft-grupo").value.trim(), idols = lista("nft-idols"), eventos = lista("nft-eventos");
  const solo = campo("nft-modo").value === "solo";
  if (!escrito && !eventos.length && !idols.length) return avisoNft(nftT("falta_grupo"), true);
  if (idols.length && !escrito) return avisoNft(nftT("idol_sin_grupo"), true); // un idol siempre con su grupo, así no se marcan todos los que se llaman igual
  const m = gruposNft(), noEsta = [];
  let grupo = "";
  if (escrito) {
    const c = catalogo.find(c => c[1] && c[1].toLowerCase() === escrito.toLowerCase());
    if (!c) return avisoNft(nftT("no_grupo").replace("{x}", escrito), true);
    grupo = c[1];
    if (!solo) m.add(grupo);
    else if (!idols.length) return avisoNft(nftT("falta_idols"), true);
  }
  if (solo || !grupo) for (const i of idols) {
    const hay = catalogo.filter(c => c[0] && c[0].toLowerCase() === i.toLowerCase() && (!grupo || c[1] === grupo));
    if (!hay.length) noEsta.push(i);
    for (const c of hay) m.add("idol:" + c[0]);
    if (grupo && hay.length) { const gd = grupoNftDe(); gd[hay[0][0].toLowerCase()] = grupo; try { localStorage.setItem("nft_grupo_de", JSON.stringify(gd)); } catch {} }
  }
  for (const ev of eventos) {
    // "SEASON GREETINGS" agrega todos los años (2025, 2026, 2027...)
    const k = ev.toLowerCase();
    const evs = new Set(catalogo.filter(c => c[4] && (c[4].toLowerCase() === k || sinAnio(c[4]).toLowerCase() === k)).map(c => c[4]));
    evs.size ? evs.forEach(e => m.add("ev:" + e)) : noEsta.push(ev);
  }
  guardarNft(m);
  for (const id of ["nft-grupo", "nft-idols", "nft-eventos"]) campo(id).value = "";
  campo("nft-modo").value = "todos";
  pintarNft();
  avisoNft(noEsta.length ? nftT("no_hay").replace("{x}", noEsta.join(", ")) : nftT("listo"), noEsta.length > 0);
});
campo("nft-buscar").addEventListener("input", pintarNft);
// sugerencias en el NFT: si pones un grupo, en Idols aparecen sus miembros
sugerencias({ "nft-grupo": 1, "nft-idols": 0, "nft-eventos": 4 }, catalogo, () => { campo("nft-modo").value = campo("nft-idols").value.trim() ? "solo" : "todos"; });
pintarNft();
campo("idioma").addEventListener("change", e => cambiarIdioma(e.target.value));
// celu: al bajar la barra se va para el costado y queda solo el ☰; al subir vuelve
const movil = matchMedia("(max-width:800px)");
let yPrev = 0, navTick = false;
addEventListener("scroll", () => { if (navTick) return; navTick = true; requestAnimationFrame(() => { navTick = false; const y = scrollY;
  if (!movil.matches || navEl.classList.contains("desplegado")) { navEl.classList.remove("compacta"); yPrev = y; return; }
  if (Math.abs(y - yPrev) < 14 && y > 40) return;
  if (y > yPrev && y > 90) { if (!navEl.classList.contains("compacta")) { navEl.classList.add("compacta"); notis.hidden = true; abrirCuenta(false); } }
  else if (y < yPrev || y <= 40) navEl.classList.remove("compacta");
  yPrev = y; }); }, { passive: true });
// APOYAR: CAMBIÁ ESTO por lo tuyo. (No pude leer tu Ko-fi, por eso son de ejemplo.)
// Cada membresía: [nombre, precio, miembros, color1, color2, imagen opcional, [beneficios...]]
const FOTO_LULLABY = "img/2a4961707690.webp";
const FOTO_GO = "img/862ff6a65319.webp";
const FOTO_FASHION = "img/056190f21b17.webp";
const membresias = [
  ["Lullaby Player","$4",0,"#ff7ad1","#c026d3",FOTO_LULLABY,[{es:"Spoilers",en:"Spoilers"},{es:"Regalos extra",en:"Extra gifts"},{es:"Regalos extra en /weekly",en:"Extra gifts in /weekly"},{es:"Más chance de sacar 3S o eventos",en:"More chance to drop 3S or events"},{es:"Rol personalizado",en:"Custom role"},{es:"8' de cooldown",en:"8' in cooldown"},{es:"+50 cowons en /work",en:"+50 cowons in /work"},{es:"3 cartas en /daily",en:"3 cards in /daily"},{es:"3 /generate cada 2 semanas",en:"3 /generate every 2 weeks"},{es:"Carta personalizada",en:"Custom card"}]],
  ["GO! Player","$7",0,"#a855f7","#6d28d9",FOTO_GO,[{es:"Spoilers",en:"Spoilers"},{es:"Regalos extra",en:"Extra gifts"},{es:"Regalos extra en /weekly",en:"Extra gifts in /weekly"},{es:"Más chance de sacar 3S o eventos",en:"More chance to drop 3S or events"},{es:"Rol personalizado",en:"Custom role"},{es:"6' de cooldown",en:"6' in cooldown"},{es:"+100 cowons en /work",en:"+100 cowons in /work"},{es:"3 cartas en /daily",en:"3 cards in /daily"},{es:"4 /generate disponibles cada 2 semanas",en:"4 /generate available every 2 weeks"},{es:"Carta personalizada",en:"Custom card"}]],
  ["FaSHioN Player","$10",0,"#f0508a","#be185d",FOTO_FASHION,[{es:"Spoilers",en:"Spoilers"},{es:"Regalos extra",en:"Extra gifts"},{es:"Regalos extra en /weekly",en:"Extra gifts in /weekly"},{es:"Más chance de sacar 3S o eventos",en:"More chance to drop 3S or events"},{es:"Rol personalizado",en:"Custom role"},{es:"4' de cooldown",en:"4' in cooldown"},{es:"+100 cowons en /work",en:"+100 cowons in /work"},{es:"3 cartas en /daily",en:"3 cards in /daily"},{es:"5 /generate disponibles cada 2 semanas",en:"5 /generate available every 2 weeks"},{es:"Carta personalizada",en:"Custom card"}]]
];
const DESTACADA = 1; // cuál plan lleva el borde verde (0 = el primero)
// Cada generate: [nombre, descripción, precio, color1, color2, imagen opcional]
const generates = [
  [{es:"10 Generates",en:"10 Generates"},{es:"10 usos de /generate",en:"10 uses of /generate"},"$9","#7d9bff","#3b3fa8","img/8d6a29bf700e.webp"],
  [{es:"15 Generates",en:"15 Generates"},{es:"15 usos de /generate",en:"15 uses of /generate"},"$12","#ff8a7a","#a8322a","img/247d20ca6f26.webp"],
  [{es:"20 Generates",en:"20 Generates"},{es:"20 usos de /generate",en:"20 uses of /generate"},"$15","#e8b46a","#6e5a2a","img/a2f4433ed768.webp"]
];
const KOFI = "https://ko-fi.com/martinbot";
// dónde se compra cada membresía (Ko-fi pone el rol solo). Si tienes el link de cada nivel, ponlo acá en el mismo orden.
const KOFI_PLANES = [KOFI + "/tiers", KOFI + "/tiers", KOFI + "/tiers"];
// pagar con tarjeta: el link de Stripe (Payment Link) de cada plan, en el mismo orden. Vacío = todavía no está.
const STRIPE_PLANES = ["", "", ""];
// los Generates: dónde se compra cada uno en Ko-fi (la tienda) y su link de Stripe, en el mismo orden (10, 15, 20)
// REGALOS de membresía: tienen que ser un pago ÚNICO (un producto de la tienda de Ko-fi por plan), NO /tiers
// (/tiers cobra todos los meses y le da el rol a quien paga). Vacío = el regalo todavía no se puede pagar.
const KOFI_REGALO = ["https://ko-fi.com/s/91f22f5732", "https://ko-fi.com/s/d8f8836529", "https://ko-fi.com/s/87f3dc185f"];
const STRIPE_REGALO = ["", "", ""];
const KOFI_GEN = ["https://ko-fi.com/s/da10eba73b", "https://ko-fi.com/s/a381831b98", "https://ko-fi.com/s/8925c2d1b1"];
const STRIPE_GEN = ["", "", ""];
// PRECIOS REGIONALES: los precios están en dólares ("$4") y se pasan solos a la moneda del país de quien mira,
// con el dólar del día (open.er-api.com, se guarda 12 horas). Si no se puede, queda en dólares.
const MONEDA = (() => {
  let zona = ""; try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
  const porZona = [[/^America\/(Argentina|Buenos_Aires)/, "ARS"], [/^America\/(Mexico_City|Cancun|Monterrey|Merida|Chihuahua|Hermosillo|Mazatlan|Tijuana|Matamoros|Bahia_Banderas|Ojinaga|Ciudad_Juarez)/, "MXN"],
    [/^America\/Santiago|^America\/Punta_Arenas|^Pacific\/Easter/, "CLP"], [/^America\/Bogota/, "COP"], [/^America\/Lima/, "PEN"], [/^America\/Montevideo/, "UYU"],
    [/^America\/Asuncion/, "PYG"], [/^America\/La_Paz/, "BOB"], [/^America\/(Sao_Paulo|Fortaleza|Recife|Bahia|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Santarem|Noronha)/, "BRL"],
    [/^America\/(Costa_Rica)/, "CRC"], [/^America\/(Guatemala)/, "GTQ"], [/^America\/(Santo_Domingo)/, "DOP"], [/^Europe\/London/, "GBP"], [/^Asia\/Seoul/, "KRW"], [/^Asia\/Tokyo/, "JPY"],
    [/^Asia\/Manila/, "PHP"], [/^Asia\/(Jakarta|Makassar|Jayapura|Pontianak)/, "IDR"], [/^Asia\/(Bangkok)/, "THB"], [/^Asia\/(Kuala_Lumpur|Kuching)/, "MYR"], [/^Asia\/(Ho_Chi_Minh|Saigon)/, "VND"],
    [/^Europe\/(Madrid|Paris|Berlin|Rome|Lisbon|Amsterdam|Brussels|Vienna|Dublin|Athens|Helsinki|Luxembourg|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Zagreb|Malta|Monaco)|^Atlantic\/Canary/, "EUR"],
    [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)/, "CAD"], [/^Australia\//, "AUD"]];
  for (const [re, m] of porZona) if (re.test(zona)) return m;
  return "USD";
})();
let TASA = null; // cuánto vale 1 dólar en tu moneda
(async () => {
  if (MONEDA === "USD") return;
  try {
    const g = JSON.parse(localStorage.getItem("tasas_usd") || "null");
    if (g && Date.now() - g.t < 12 * 3600e3 && g.r[MONEDA]) { TASA = g.r[MONEDA]; return setTimeout(pintarApoyar); }
  } catch {}
  try {
    const r = await (await fetch("https://open.er-api.com/v6/latest/USD")).json();
    if (r && r.rates && r.rates[MONEDA]) {
      TASA = r.rates[MONEDA];
      try { localStorage.setItem("tasas_usd", JSON.stringify({ t: Date.now(), r: r.rates })); } catch {}
      pintarApoyar();
    }
  } catch (e) { console.warn("tasas:", e); }
})();
function precioDe(p) {
  const usd = parseFloat(String(p).replace(/[^0-9.]/g, ""));
  if (!TASA || !usd) return p;
  let v = usd * TASA;
  v = v >= 1000 ? Math.round(v / 100) * 100 : v >= 100 ? Math.round(v / 10) * 10 : Math.round(v);
  return `${v.toLocaleString("es-AR")} ${MONEDA}`;
}
function banner(a, b, img, sello) {
  const d = document.createElement("div");
  d.className = "banner";
  d.style.setProperty("--a", a);
  d.style.setProperty("--b", b);
  if (img) d.style.backgroundImage = `url("${img}")`;
  if (sello) d.innerHTML = `<span class="sello" aria-hidden="true">${sello}</span>`;
  return d;
}
// miembros de verdad: el bot cuenta quién tiene el rol de cada membresía (lo pone Ko-fi)
const CLAVES_MEMB = ["lullaby", "go", "fashion"];
let gentePlan = {};
api("/api/membresias").then(d => {
  if (!d) return;
  CLAVES_MEMB.forEach((k, i) => { if (d[k] && membresias[i]) { membresias[i][2] = d[k].n || 0; gentePlan[k] = d[k].gente || []; } });
  pintarApoyar();
}).catch(e => console.warn("API /api/membresias:", e));
setTimeout(() => { try { pintarMembYo(); } catch {} }, 0);
function pintarApoyar() {
  document.getElementById("planes").replaceChildren(...membresias.map(([nombre, precio, n, a, b, img, lista], i) => {
    const c = document.createElement("article");
    c.className = "plan" + (i === DESTACADA ? " destacado" : "");
    c.style.setProperty("--a", a); c.style.setProperty("--b", b);
    c.append(banner(a, b, img));
    const gema = (typeof GEMA_MEMB !== "undefined" && GEMA_MEMB[CLAVES_MEMB[i]]) || "";
    c.insertAdjacentHTML("beforeend",
      `<div class="plan-tit">${gema ? `<img class="plan-gema" alt="" src="${gema}">` : ""}<h3></h3></div><p class="precio"><span></span><small> ${tr("a_mes")}</small></p>
       <div class="plan-botones"><button type="button" class="btn lleno plan-unirse" data-unirse="${i}">${tr("a_sumarme")}</button><button type="button" class="regalo" data-regalo="${i}" aria-label="${tr("a_regalar_aria")}">${ICO.regalo}</button></div>
       <p class="miembros"><span>${[0, 1, 2].map(k => { const f = (gentePlan[CLAVES_MEMB[i]] || [])[k]; const fondo = [`--a:${a};--b:${b}`, `--a:${b};--b:${a}`, `--a:${a};--b:#ffffff`][k]; return `<i style="${fondo}${f && /^https:\/\//.test(f.avatar) ? `;background-image:url('${f.avatar.replace(/'/g, "")}')` : ""}"${f ? ` title="${apEsc(f.nombre)}"` : ""}></i>`; }).join("")}</span><b>${n}</b> ${tr(n === 1 ? "a_miembro" : "a_miembros")}</p>
       <ul class="beneficios"></ul>`);
    c.querySelector("h3").textContent = L(nombre);
    c.querySelector(".precio span").textContent = precioDe(precio);
    // los números (8', +50, 3 cartas…) resaltados para ver rápido la diferencia entre planes
    c.querySelector(".beneficios").innerHTML = lista.map(t => `<li><span>${apEsc(L(t)).replace(/(\+?\d+(?:[.,]\d+)?[′'’]?)(?![\w])/g, "<b>$1</b>")}</span></li>`).join("");
    return c;
  }));
  // los generates con el mismo bloque que las membresías (foto, nombre, precio, botón y lo que incluye)
  document.getElementById("generates").replaceChildren(...generates.map(([nombre, desc, precio, a, b, img], i) => {
    const c = document.createElement("article");
    c.className = "plan plan-gen";
    c.style.setProperty("--a", a); c.style.setProperty("--b", b);
    c.append(banner(a, b, img));
    const en = idioma === "en";
    c.insertAdjacentHTML("beforeend",
      `<div class="plan-tit"><h3></h3></div><p class="precio"><span></span><small> ${en ? "one-time" : "pago único"}</small></p>
       <div class="plan-botones"><button type="button" class="btn lleno plan-unirse" data-gen="${i}">${en ? "Buy" : "Comprar"}</button></div>
       <ul class="beneficios"></ul>`);
    c.querySelector("h3").textContent = L(nombre);
    c.querySelector(".precio span").textContent = precioDe(precio);
    const n = (String(L(nombre)).match(/\d+/) || [""])[0];
    const lista = [L(desc), en ? "One-time payment, not monthly" : "Se paga una sola vez, no es mensual"];
    c.querySelector(".beneficios").innerHTML = lista.map(t => `<li><span>${apEsc(t).replace(/(\+?\d+)(?![\w])/, "<b>$1</b>")}</span></li>`).join("");
    return c;
  }));
}
pintarApoyar();
// las fotos de los planes quedan listas de antemano, así la ventanita de pago abre sin trabarse
setTimeout(() => { for (const m of membresias) if (m[5]) { const im = new Image(); im.decoding = "async"; im.src = m[5]; im.decode?.().catch(() => {}); } }, 1500);
// pestañas (con flechas del teclado)
const pestanas = [...document.querySelectorAll(".tabs button")];
function irA(i) {
  pestanas.forEach((t, j) => {
    t.setAttribute("aria-selected", j === i);
    t.tabIndex = j === i ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = j !== i;
  });
  pestanas[i].focus();
}
pestanas.forEach((t, i) => {
  t.addEventListener("click", () => irA(i));
  t.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") irA((i + 1) % pestanas.length);
    if (e.key === "ArrowLeft") irA((i + pestanas.length - 1) % pestanas.length);
  });
});
// todavía no cobra nada
let avisoPlan = null;
function pintarAvisoPlan() {
  document.getElementById("plan-aviso").textContent = avisoPlan ? tr(avisoPlan.regalo ? "a_av_regalo" : "a_av_sumar", { n: L(membresias[avisoPlan.i][0]) }) : "";
}
// la ventanita de pago: el plan, su precio y cómo pagar (se termina en Ko-fi, que pone el rol solo)
function abrirPago(i, gen, para) {
  const m = gen ? generates[i] : membresias[i]; if (!m) return;
  let d = document.getElementById("plan-pago");
  if (!d) {
    d = document.createElement("dialog"); d.id = "plan-pago"; d.className = "abrir-pack plan-pago";
    document.body.append(d);
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest(".ap-cerrar")) return d.close();
      const c = e.target.closest(".pp-copiar");
      if (c) { try { navigator.clipboard.writeText(c.dataset.copiar); } catch {} c.classList.add("ok"); c.querySelector("span").textContent = idioma === "en" ? "Copied!" : "¡Copiado!"; }
    });
  }
  const en = idioma === "en";
  // los generates traen [nombre, desc, precio, a, b, img]; las membresías [nombre, precio, n, a, b, img]
  const [nombre, precio, n, a, b, img] = gen ? [m[0], m[2], 0, m[3], m[4], m[5]] : m;
  const gema = gen ? "" : (typeof GEMA_MEMB !== "undefined" && GEMA_MEMB[CLAVES_MEMB[i]]) || "";
  const link = apEsc(para ? KOFI_REGALO[i] || "" : (gen ? KOFI_GEN[i] : KOFI_PLANES[i]) || KOFI);
  const stripe = (para ? STRIPE_REGALO : gen ? STRIPE_GEN : STRIPE_PLANES)[i] || "";
  d.style.setProperty("--a", a); d.style.setProperty("--b", b);
  d.innerHTML = `<button type="button" class="ap-cerrar" aria-label="${en ? "Close" : "Cerrar"}">✕</button>
    <div class="pp-banner"${img ? ` style="background-image:url('${img}')"` : ""}></div>
    <div class="pp-cuerpo">
      <div class="pp-tit">${gema ? `<img alt="" src="${gema}">` : ""}<h3>${apEsc(para ? (en ? `Gift ${L(nombre)}!` : `Regalar ¡${L(nombre)}!`) : en ? `${L(nombre)}!` : `¡${L(nombre)}!`)}</h3></div>
      ${para ? `<p class="pp-para">${para.avatar ? `<img alt="" src="${apEsc(para.avatar)}">` : ""}<span>${en ? "For" : "Para"} <b>@${apEsc(para.nombre)}</b></span></p>` : ""}
      <p class="pp-precio"><b>${apEsc(precioDe(precio))}</b> <small>${gen ? (en ? "one-time" : "pago único") : para ? (en ? "for one month · doesn't renew" : "por un mes · no se renueva") : tr("a_mes")}</small></p>
      ${stripe ? `<a class="pp-b pp-tarjeta" href="${apEsc(stripe)}" target="_blank" rel="noopener">` : `<a class="pp-b pp-tarjeta" aria-disabled="true">`}<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5h15A2.5 2.5 0 0 1 22 7.5v1H2v-1A2.5 2.5 0 0 1 4.5 5ZM2 11h20v5.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5V11Zm3.5 3.2a.9.9 0 0 0 0 1.8h4a.9.9 0 0 0 0-1.8h-4Z"/></svg>${en ? "Pay with card" : "Pagar con tarjeta"}${stripe ? "" : `<small class="pp-pronto">${en ? "Soon" : "Pronto"}</small>`}</a>
      <span class="pp-o">${en ? "or" : "o"}</span>
      <a class="pp-b pp-kofi"${link ? ` href="${link}" target="_blank" rel="noopener"` : ` aria-disabled="true"`}><img class="pp-kofi-i" alt="" src="data:image/webp;base64,UklGRnYIAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSIYCAAABoETbkmHb2hFx3n1sfdu2bdu2bdu2bdu2bdu2lZGxG8eZX82ImAD8V5WuCxG1RqNhqiLoXkSt0WiYSs/EDN1K2xadakN6YgAGJllore0POvn8K264/d4HHn7s8SeaH3/s0YcfvPfOm6+56PTDdlhnkUkGA1DtSoGBZc957XcW+Psbl2w8DqDSmQHrP8/m7Cklb84de3NKyTObv79oTsA6MUx1HxkpR7D/kd3JfMF4sHaGpb6iZxYcifx4BVgrw/J/MLH0RO4Ma1LM9BOd5efMnWCA6IgX6awxPJaDwrAPE+vM/HxMUYzxTeRK6Dwbih3prDXij6mhj0Y9dB6NqX5l1JPjjWEbMlizz3c8vabMXa+ty3n+K4yaMu9xVh38jtX/UZt/W1fw+TcYNTkvv5e5roNvpNfEWPbyqjI/Gfm0qhLPx/5V5ZgPmzLqcd4OXSIYtUT+YyboZD/Xk7gXDENeqybxKjEBrmKqIhJvGyECYGd6BZHIi4dDAGCWzOJzIn/YCVA0D3opvDTyz0unhgqaDQewsOALh08PGForJv01oiTnCQ1AFe0VF9ILyvHjeBik6FQx7e85ynEejga6NJxILybHhyOJdqMy8gfMhYRzFSi6NixFjzL+4hkw6Q6GA5mKSHxomAp6KIYLmApIfHVMCHoqOugyevQr8eXxoeixwE4mvS858+4xoOi5CLb6kTn3LDt59AAUfRTDDHeS4dGD8Ew+sxig6K8BKz9KMpLnaJ89ZZKvbjUEKui3ArLkxV+w+x9uWGMYYCjRAIyyzKE3v/bdnx4R+a8f37n7+NXHBWCCMsUUAAZGn2Km2WeffZapxxoKAGKCgsUago7NBOWLaGsR/O8JVlA4IMoFAABQIACdASpAAEAAPikQh0KhoQoGAqoMAUJQBqROB/ANQ74B+MHCa9gP1cxDL7N9pO8AfwD8Vd5A/uX9A9gD+gdK71gHoAfoB6NHsQ/pl+qPwAfrFmAHZd/aPyA/XTtF/DnsnnG/r79m/LD1E6VX0Cf4x/Z/yy/LfjrwAfkv8+/xX5qcxnee/qP+s8mDwPqAH5l/4XpZf6P+O82Xz3/wf8H8BP8g/nf+i/uX7rfv/4ff269kL9alua4mfflNtDDymoQl2f+h8h7gy+wbTc5uERykZuM8AggUe09NAWV1xnA/m1ZMi6urTXO0kL4Vzn2FTQtObH60Q7UEU15/sA81hana4PP/nPwefR+/VwAA/v/s4HLug841tU7ESLlXv8r9Xhs89YfvwtUzLHb+g3idB4omVLsdaPg5zhVrsaTDH75jSiH/9WDWwU8/9Rmm6Sc/0TlFJzz8ioUTpLLExP1FQHnh7AbKBQnRWDt+FVa3jBztv1IGM8yAuwQXye7TD59qcdJOz44Pf9iI49RfbVnpuOCC/HbNfd0EDL+2zgm394QOigvtiNmFDYSzamvtO0Tzo3ZBDP4kRggrexQQ6dk3RfVe8X6VGoKbsMtp/JQ7Aby6MvHrFagGetlGfWMo6KOEWttVb/XjU1gXjdUdevKJ7r5lLob0ofA/phpIc8zNC+SqnWaHRX3+VT51BZ/Tjmday/L2fB70w2gP0/tM5hdhYWKp5MR8xjHUBdNpZlmu0MPZ5wKOTja0mCG0SOZ1L52nBDHrGwnmQ3BTu3M/rqnd83HAWL1llXYRLOyR4mND27WRdhZEtmVCs1Ai4uk73G1uln74viPM7QUJ/Z4ldldxfJ5d3rE3YFr5yXOsgVdjARg9IRtsbEWEEaBgwII7Ja8HJueEUPYSnuPSI7a2oY+DX7KJ4Gv/79E1pt2J/0XD+TSOzEkHIcJpdxsY2FOiC3/pR/qy595dEwChQ0vl4y1u4t2NT9Dor0s+IrcHYOPu748HP/hq1Kyld5j6Irox9uIL17RXd/9hE9pX13sCEoJyfnjpQiyUE/APq3nxyED0MqzjhZcdM8dgahvSdR9h+nuIpYDXHeNvxrX6PN+D5u55ICvAS8bkxLncFfkGz7mGgFtN0R3MFj3VnD7QODAEfyOIqpILjqU2XxkCVriB41l41yj9gB4P39JBj0czzpFOrUeqxQvROeKaC8YK5qVoLsOIX7/nKBgr3++6qRZ+v2VuO4DksoykLrISVDd6bh/Z8paFIubgLFq+QfxTH62HC03ZZzBgGV5Xkbw3TLCMxtbM2bIE8GZeWwLRrDbt7flqQJZvAm1W1M9MDG14Rd4Afg6uwnyquzFXbnCf4L7KxR9fzPSpdaXUrb7FHhrQkx2frgHsw8aT1Bvv+osBalt+VplglaXVnkCdJn7zXdn+QiA5q/jJPwTAbVs/dF9i3rQ3uXbjzSfDtZgBY+Cr29bK8AGllviCzJvab9Irv/kzg4P28T0elSlj4Q46zAHSIj/3mUmuR0crLvLMp22DbqOd1jUVpsSgM49BxR/deMc8UVRBK8FqVkVHWoPfaBNEcC9SqKW3ahdIc8/adPUiP2YBqCLhDaWPmyBaU2x//2bEY67VwhL/JY9Oufd43njiU5Gv7Ww79OmllsSgj4mj81Ar9QfjuqXF52V41g31ApFC4xbIBz/7xvy5PkZX/FTq/dOFpkxU0Y3up71eIEYcD10WqVB/ADtlVfn38gBH2XgSnXBiBmrt3KHvTEliQPXqUymQtlAMbs0PQXNefX1vDd27IMw//9ZPm0gGJbo+let81rh2//ze+fazm0k8qxgldJg5pBD/ouF5H2gOKWLPWUAvskmyj/ty/X2EK5FYx6+/UNcQf7yRfzNu/rqxR7//dLBpdfhUtf5VMqvf4FVYDQ4ANk0sKMShlcmL8Y7/nKAmvD+xxd9WAHODKeRdTDYG+aBAk+f//WSmr//WSgAAAAA=">${en ? "Pay with Ko-fi" : "Pagar con Ko-fi"}${link ? "" : `<small class="pp-pronto">${en ? "Soon" : "Pronto"}</small>`}</a>
      ${gen || para ? "" : `<p class="pp-miembros">${n} ${tr(n === 1 ? "a_miembro" : "a_miembros")}</p>`}
      ${para && !link && !stripe ? `<p class="pp-nota pp-aviso">${en ? "Gifts can't be paid yet. Coming soon!" : "Los regalos todavía no se pueden pagar. ¡Muy pronto!"}</p>` : ""}
      ${para && (link || stripe) ? `<div class="pp-msj"><small>${en ? "Write this in the Ko-fi message so we know who gets it:" : "Escribe esto en el mensaje de Ko-fi para saber a quién dárselo:"}</small><button type="button" class="pp-copiar" data-copiar="${apEsc(para.texto)}"><code>${apEsc(para.texto)}</code><span>${en ? "Copy" : "Copiar"}</span></button></div>` : ""}
      <p class="pp-nota">${para && !link && !stripe ? "" : para ? (en ? "The payment is completed safely outside the site. The role goes to the person you chose." : "El pago se termina de forma segura fuera de la página. El rol se lo damos a la persona que elegiste.") : gen ? (en ? "The payment is completed safely outside the site." : "El pago se termina de forma segura fuera de la página.") : (en ? "The payment is completed safely outside the site. Your role in the Martin server is added automatically." : "El pago se termina de forma segura fuera de la página. Tu rol en el server de Martin se pone solo.")}</p>
    </div>`;
  if (!d.open) d.showModal();
}
document.getElementById("generates").addEventListener("click", e => {
  const g = e.target.closest("[data-gen]");
  if (g) abrirPago(+g.dataset.gen, true);
});
// REGALAR UNA MEMBRESÍA: primero a quién (usuario o ID de Discord), después la ventanita de pago
function abrirRegaloPlan(i) {
  const m = membresias[i]; if (!m) return;
  let d = document.getElementById("plan-regalo");
  if (!d) {
    d = document.createElement("dialog"); d.id = "plan-regalo"; d.className = "plan-regalo";
    document.body.append(d);
    d.addEventListener("click", e => { if (e.target === d || e.target.closest(".pr-x")) d.close(); });
    d.addEventListener("submit", async e => {
      e.preventDefault();
      const inp = d.querySelector("input"), q = inp.value.trim().replace(/^@/, ""), en = idioma === "en";
      const err = d.querySelector(".pr-err"), bt = d.querySelector(".pr-sig");
      if (!q) { err.textContent = en ? "Write a username or ID." : "Escribe un usuario o un ID."; inp.focus(); return; }
      err.textContent = ""; bt.disabled = true; bt.textContent = "…";
      // si hay sesión, buscamos a la persona para mostrar su nombre y foto (si no, se usa lo que escribiste)
      let p = null;
      try { const pr = pedirPerfil(q, true); p = pr ? await Promise.race([pr, new Promise(ok => setTimeout(() => ok(null), 4000))]) : null; } catch { p = null; }
      bt.disabled = false; bt.textContent = en ? "Next" : "Siguiente";
      if (p === null && sesionDiscord() && sesionDiscord().tok && !/^\d{15,21}$/.test(q)) { err.textContent = en ? "We couldn't find that user. Check the name or use their ID." : "No encontramos a esa persona. Revisa el nombre o usa su ID."; return; }
      const nombre = (p && (p.usuario || p.nombre)) || q, id = (p && p.id) || (/^\d{15,21}$/.test(q) ? q : "");
      const k = +d.dataset.i;
      d.close();
      abrirPago(k, false, { nombre, avatar: p && p.avatar, texto: `${en ? "Gift for" : "Regalo para"} @${nombre}${id ? ` (${id})` : ""}` });
    });
  }
  const [nombre, precio, , a, b] = m, en = idioma === "en";
  const gema = (typeof GEMA_MEMB !== "undefined" && GEMA_MEMB[CLAVES_MEMB[i]]) || "";
  d.dataset.i = i;
  d.style.setProperty("--a", a); d.style.setProperty("--b", b);
  d.innerHTML = `<button type="button" class="pr-x" aria-label="${en ? "Close" : "Cerrar"}">✕</button>
    <div class="pr-cab">${gema ? `<img alt="" src="${gema}">` : ""}<div><h3>${apEsc(en ? `Gift ${L(nombre)}!` : `Regalar ¡${L(nombre)}!`)}</h3><p>${apEsc(precioDe(precio))} ${en ? "for one month. Doesn't renew." : "por un mes. No se renueva."}</p></div></div>
    <form class="pr-form"><label for="pr-q">${en ? "Discord username or ID" : "Nombre de usuario o ID de Discord"}</label>
      <div class="pr-fila"><input id="pr-q" autocomplete="off" spellcheck="false" value="${apEsc(regaloPara || "")}"><button type="submit" class="pr-sig">${en ? "Next" : "Siguiente"}</button></div>
      <p class="pr-err" aria-live="polite"></p></form>`;
  d.showModal();
  setTimeout(() => d.querySelector("input").focus(), 30);
}
document.getElementById("planes").addEventListener("click", e => {
  const u = e.target.closest("[data-unirse]");
  if (u) return abrirPago(+u.dataset.unirse);
  const rg = e.target.closest("[data-regalo]");
  if (rg) return abrirRegaloPlan(+rg.dataset.regalo);
  const bt = e.target.closest("[data-plan],[data-regalo]");
  if (!bt) return;
  avisoPlan = { regalo: bt.dataset.regalo !== undefined, i: +(bt.dataset.plan ?? bt.dataset.regalo) };
  pintarAvisoPlan();
});
// cambio de idioma: vuelve a escribir todo lo que está en pantalla
function aplicarIdioma() {
  aplicarEstatico();
  construirMenus();
  textosOtroB();
  pintar(); pintarRecientes(); pintarIdx(); pintarBusqueda(); pintarApoyar(); pintarAvisoPlan(); pintarAvisoAcc();
  textoSeguir(); pintarCuenta(); pintarSesion();
  if (detalle.open) pintarDetalle();
  try { textosMk(); if (location.hash === "#mercado") pintarMercado(pintarMercado.pag); } catch {}
}
// INICIO: "Cómo se juega", "Nuevas en el Índice" y las membresías
var inPaso = 0;
const IN_PASOS = [
  { cmd: "/drop", canal: "drop", ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="3" width="11" height="16" rx="2.4" transform="rotate(-10 10.5 11)"/><path d="M15 6.5l3.5.9a2 2 0 0 1 1.4 2.4L17 20"/></svg>',
    n: ["Drop", "Drop"], p: ["Usa /drop en Discord y recibe una carta al azar de tus idols. Cada carta tiene su número de copia, así que la tuya es única.", "Use /drop on Discord and get a random card of your idols. Every card has its own copy number, so yours is unique."],
    msg: ["¡Conseguiste una carta nueva!", "You got a new card!"], a: ["Ver comandos", "See commands"], href: "#comandos" },
  { cmd: "/intercambiar", canal: "intercambios", ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg>',
    n: ["Intercambia", "Trade"], p: ["Cambia cartas con tus amigos para completar tus eras, o regálales cartas y Cowons desde su perfil.", "Swap cards with your friends to complete your eras, or gift them cards and Cowons from their profile."],
    msg: ["Intercambio listo: las dos partes aceptaron.", "Trade done: both sides accepted."], a: ["Ver tu inventario", "See your inventory"], href: "#inventario" },
  { cmd: "/index", canal: "colección", ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><path d="M14 16.5l2 2 4-4" stroke-linecap="round"/></svg>',
    n: ["Colecciona", "Collect"], p: ["Completa eras enteras para ganar su CC (Completion Card) y mira en el Index qué te falta.", "Complete whole eras to earn their CC (Completion Card) and check the Index for what you're missing."],
    msg: ["Te falta 1 carta para completar esta era.", "You're 1 card away from completing this era."], a: ["Abrir el Index", "Open the Index"], href: "#index" },
  { cmd: "/perfil", canal: "general", ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" stroke-linecap="round"/></svg>',
    n: ["Tu perfil", "Your profile"], p: ["Decora tu perfil en la página con tu banner, tu foto y tus cartas favoritas, y sigue a otras personas.", "Decorate your profile on the site with your banner, photo and favorite cards, and follow other people."],
    msg: ["Este es tu perfil de Martin.", "This is your Martin profile."], a: ["Ir a mi perfil", "Go to my profile"], href: "#perfil" },
];
function inCartaAzar() {
  const pool = catalogo.filter(c => !c[9] && c[7] && String(c[1]).toLowerCase() !== "staff");
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}
function pintarPasoInicio(k, sinCarta) {
  inPaso = k; const x = IN_PASOS[k], en = idioma === "en" ? 1 : 0;
  for (const b of campo("in-pasos").children) b.setAttribute("aria-pressed", +b.dataset.k === k);
  campo("in-paso-p").textContent = x.p[en];
  campo("in-paso-a").textContent = x.a[en]; campo("in-paso-a").href = x.href;
  campo("in-dc-canal").textContent = x.canal; campo("in-dc-cmd").textContent = x.cmd;
  const s = sesionDiscord(); campo("in-dc-quien").textContent = s ? s.usuario : ntx("tú", "you"); campo("in-dc-uso").textContent = ntx("usó", "used");
  campo("in-dc-hora").textContent = new Date().toLocaleTimeString(en ? "en" : "es-AR", { hour: "2-digit", minute: "2-digit" });
  campo("in-dc-texto").textContent = x.msg[en];
  if (sinCarta && campo("in-dc-carta").firstChild) return;
  const c = inCartaAzar(), caja = campo("in-dc-carta");
  if (!c) return caja.replaceChildren();
  const t = crearCarta({ nombre: c[0], r: c[3], a: c[5], b: c[6], img: c[7], evento: c[4], lineas: `<small class="grupo">${apEsc(c[1])}</small>` });
  const art = t.querySelector(".carta"); if (art && art._poner) { if (arteCarta.obs) arteCarta.obs.unobserve(art); art._poner(); art._poner = null; }
  caja.replaceChildren(t);
  caja.classList.remove("entra"); void caja.offsetWidth; caja.classList.add("entra");
}
function pintarInicio() {
  try { pintarPortada(); } catch {}
  if (!campo("in-pasos")) return;
  const en = idioma === "en" ? 1 : 0;
  campo("in-como-t").textContent = ntx("Cómo se juega", "How to play");
  if (!campo("in-pasos").children.length) {
    campo("in-pasos").replaceChildren(...IN_PASOS.map((x, k) => { const b = document.createElement("button"); b.type = "button"; b.dataset.k = k; b.innerHTML = x.ico + "<span></span>"; b.addEventListener("click", () => pintarPasoInicio(k)); return b; }));
  }
  [...campo("in-pasos").children].forEach((b, k) => { b.querySelector("span").textContent = IN_PASOS[k].n[en]; });
  pintarPasoInicio(inPaso, true);
  // nuevas en el Índice: las últimas cartas que se agregaron al bot
  campo("in-nuevas-chip").textContent = ntx("Recién agregadas", "Just added");
  campo("in-nuevas-t").textContent = ntx("Nuevas en el Index", "New in the Index");
  campo("in-ver-idx").textContent = ntx("Ver Index", "See Index");
  const nuevas = catalogo.filter(c => !c[9] && c[7] && String(c[1]).toLowerCase() !== "staff").slice(-18).reverse();
  campo("in-nuevas-p").textContent = catalogo.length ? ntx(`${fmtNum(catalogo.length)} cartas para coleccionar`, `${fmtNum(catalogo.length)} cards to collect`) : "";
  const fila = campo("in-fila");
  if (!nuevas.length) { if (!fila.children.length) fila.innerHTML = '<span class="carga"></span>'.repeat(6); }
  else {
    const firma = nuevas.map(c => c[8]).join("|") + en;
    if (fila.dataset.firma !== firma) {
      fila.dataset.firma = firma;
      fila.replaceChildren(...nuevas.map(c => {
        const t = crearCarta({ nombre: c[0], r: c[3], a: c[5], b: c[6], img: c[7], evento: c[4], lineas: `<small class="grupo">${apEsc(c[1])}</small>` });
        t.addEventListener("click", () => { location.hash = "index"; });
        // son pocas: se cargan ya (no esperan a aparecer en pantalla), así deslizar es instantáneo
        const art = t.querySelector(".carta"); if (art && art._poner) { if (arteCarta.obs) arteCarta.obs.unobserve(art); art._poner(); art._poner = null; }
        return t;
      }));
      fila.scrollLeft = 0;
    }
  }
  inFlechas();
  // membresías
  campo("in-planes-t").textContent = ntx("Hazte miembro", "Become a member");
  campo("in-planes-p").textContent = ntx("Apoya a Martin y sácale más jugo a cada drop.", "Support Martin and get more out of every drop.");
  campo("in-planes-a").textContent = ntx("Ver todas las ventajas", "See all perks");
  campo("in-planes").replaceChildren(...membresias.map((m, k) => {
    const a = document.createElement("a");
    a.href = "#membresias"; a.className = "in-plan" + (k === DESTACADA ? " dest" : "");
    a.style.setProperty("--c1", m[3]); a.style.setProperty("--c2", m[4]);
    const ventajas = (m[6] || []).slice(0, 3).map(v => `<li>${apEsc(L(v))}</li>`).join("");
    a.innerHTML = `<span class="in-plan-foto"${m[5] ? ` style="background-image:url('${String(m[5]).replace(/'/g, "%27")}')"` : ""}></span><b>${apEsc(m[0])}</b><span class="pr"><strong>${apEsc(m[1])}</strong> ${ntx("al mes", "per month")}</span><ul>${ventajas}</ul>`;
    return a;
  }));
}
function inFlechas() { const f = campo("in-fila"); campo("in-ant").disabled = f.scrollLeft < 8; campo("in-sig").disabled = f.scrollLeft + f.clientWidth >= f.scrollWidth - 8; }
campo("in-fila")?.addEventListener("scroll", inFlechas, { passive: true });
campo("in-ant")?.addEventListener("click", () => { const f = campo("in-fila"); f.scrollBy({ left: -f.clientWidth, behavior: "smooth" }); });
campo("in-sig")?.addEventListener("click", () => { const f = campo("in-fila"); f.scrollBy({ left: f.clientWidth, behavior: "smooth" }); });
addEventListener("resize", () => { try { inFlechas(); } catch {} }, { passive: true });
// color de la barra del navegador en el celu: el del fondo de la página (cambia con el modo claro/oscuro)
function pintarColorBarra() { try { const m = campo("color-barra"); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue("--noche").trim() || "#000000"; } catch {} }
new MutationObserver(pintarColorBarra).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
pintarColorBarra();
function cambiarIdioma(v) {
  idioma = v === "en" ? "en" : "es";
  try { localStorage.setItem("idioma", idioma); localStorage.setItem("idioma_t", String(Date.now())); } catch {}
  aplicarIdioma(); subirAjustes(); try { pintarInicio(); } catch {}
}
aplicarIdioma();
try { pintarInicio(); } catch (e) { console.warn(e); }

// el botón ✦ de Acciones: va pegado abajo (sticky, sin JS al scrollear) y se frena solo en la línea del pie.
// Queda siempre en el mismo lugar en todas las páginas: al lado de donde empieza el contenido más ancho (Index/Inventario, 1680 px), así nunca tapa cartas
