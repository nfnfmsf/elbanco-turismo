const T={es:{home:'Inicio',cr:'Créditos',h:'Rutas, sabores y tambores a orillas del Magdalena',p:'Una guía hecha en El Banco para quien quiera conocerlo de verdad: dónde comer, qué escuchar y por dónde caminar.',sec:'Secciones',exp:'Experiencias',map:'Mapa de rutas',all:'Todas las rutas',view:'Entrar',sub:'Subsecciones',foot:'El Banco, Magdalena · Proyecto UNAD 213026',l:'English',
crt:'Créditos y referencias',cri:'Imágenes: fotografías propias del autor, salvo que se indique otra fuente aquí abajo.',crc:'Mapa y librerías',cra:'Uso de IA',crai:'Parte del código y de los textos de este sitio fue elaborado con apoyo de IA y luego revisado, ajustado y verificado por el autor.',crp:'Fotografías (formato de ejemplo)'},
en:{home:'Home',cr:'Credits',h:'Routes, flavors and drums on the banks of the Magdalena',p:'A guide made in El Banco for anyone who wants to really know it: where to eat, what to listen to and where to walk.',sec:'Sections',exp:'Experiences',map:'Route map',all:'All routes',view:'Enter',sub:'Subsections',foot:'El Banco, Magdalena · UNAD project 213026',l:'Español',
crt:'Credits and references',cri:'Images: the author\'s own photographs unless another source is listed below.',crc:'Map and libraries',cra:'AI use',crai:'Part of the code and text on this site was drafted with AI support, then reviewed, adjusted and verified by the author.',crp:'Photographs (sample format)'}};
// [es, en, desc es, desc en, lat, lng, imagen]  -> coordenadas aproximadas: ajustar con Google Maps
const S=[
{id:'cultura',t:['Cultura','Culture'],subs:[
{t:['Cumbia y música','Cumbia & music'],x:[
['Festival Nacional de la Cumbia','National Cumbia Festival','Cada agosto El Banco se llena de tambores, gaitas y polleras. Es la fiesta grande del pueblo, con desfiles, concursos y orquestas.','Every August El Banco fills with drums, gaitas and swirling skirts. It is the town\'s big party, with parades, contests and live bands.',8.9985,-73.9745,'IMG_FESTIVAL_CUMBIA'],
['El legado de José Barros','The legacy of José Barros','El compositor de "La piragua" nació en El Banco. Su música sigue sonando en cada esquina y le da nombre al festival.','The composer of "La piragua" was born in El Banco. His music still plays on every corner and gives the festival its name.',9.0010,-73.9730,'IMG_JOSE_BARROS'],
['Noches de tambor y gaita','Drum and gaita nights','Fuera del festival, los grupos locales ensayan y tocan en patios y plazas. Acércate: seguro te sacan a bailar.','Outside the festival, local groups rehearse and play in courtyards and squares. Come closer: they will pull you into the dance.',8.9960,-73.9720,'IMG_NOCHE_TAMBOR']]},
{t:['Patrimonio y barrio','Heritage & neighborhood'],x:[
['Plaza y centro histórico','Main square and old town','El corazón del pueblo: andenes con sombra, tiendas de toda la vida y la charla de la tarde.','The heart of town: shaded sidewalks, long-standing shops and the evening chat.',9.0000,-73.9740,'IMG_PLAZA'],
['Malecón del río','Riverfront promenade','Un paseo junto al Magdalena donde la gente se sienta a ver pasar las lanchas y bajar el sol.','A walk beside the Magdalena where people sit to watch the boats go by and the sun go down.',9.0020,-73.9780,'IMG_MALECON'],
['Casa de la Cultura','Cultural center','Punto de encuentro de músicos, bailarines y artistas del municipio. Pregunta por la agenda del mes.','Meeting point for the town\'s musicians, dancers and artists. Ask about the month\'s schedule.',8.9990,-73.9760,'IMG_CASA_CULTURA']]}]},
{id:'naturaleza',t:['Naturaleza','Nature'],subs:[
{t:['El río Magdalena','The Magdalena River'],x:[
['Atardecer sobre el río','Sunset over the river','Cuando el sol cae, el Magdalena se vuelve cobre. Es la mejor hora para fotos y para quedarse callado un rato.','At dusk the Magdalena turns copper. It is the best time for photos and for a quiet moment.',9.0030,-73.9800,'IMG_ATARDECER'],
['Paseo en lancha','Boat ride','Un recorrido corto por el río con lancheros del pueblo que conocen cada vuelta y cada historia.','A short trip down the river with local boatmen who know every bend and every story.',9.0015,-73.9815,'IMG_LANCHA'],
['Pesca artesanal','Traditional fishing','Los pescadores salen de madrugada con atarraya y canoa. Verlos trabajar es entender de dónde viene el almuerzo.','Fishermen head out at dawn with cast nets and canoes. Watching them work shows you where lunch comes from.',9.0040,-73.9790,'IMG_PESCA']]},
{t:['Ciénagas y aves','Wetlands & birds'],x:[
['Ciénaga de Zapatosa','Zapatosa Wetland','Uno de los complejos de humedales más grandes del país, a corta distancia del pueblo. Agua, pájaros y calma.','One of the country\'s largest wetland systems, a short trip from town. Water, birds and calm.',9.0500,-73.9300,'IMG_ZAPATOSA'],
['Avistamiento de aves','Birdwatching','Garzas, cormoranes y martín pescadores se dejan ver temprano. Lleva binoculares y mucha paciencia.','Herons, cormorants and kingfishers show up early. Bring binoculars and plenty of patience.',9.0300,-73.9500,'IMG_AVES'],
['Humedales en tiempo de aguas','Wetlands in the rainy season','Con las lluvias el paisaje cambia por completo: playones inundados y caminos que se vuelven agua.','With the rains the landscape changes completely: flooded flats and paths that turn to water.',9.0200,-73.9600,'IMG_HUMEDALES']]}]},
{id:'gastronomia',t:['Gastronomía','Food'],subs:[
{t:['Platos del río','River dishes'],x:[
['Pescado frito con patacón','Fried fish with patacón','Pescado del Magdalena frito entero, con patacón, arroz de coco y suero. Se come con las manos.','Magdalena fish fried whole, with patacón, coconut rice and suero. Best eaten with your hands.',9.0005,-73.9755,'IMG_PESCADO_FRITO'],
['Sancocho de pescado','Fish sancocho','Caldo espeso con yuca, plátano y ñame. El plato de los domingos en muchas casas banqueñas.','A thick broth with yuca, plantain and yam. A Sunday staple in many local homes.',8.9995,-73.9735,'IMG_SANCOCHO'],
['Bocachico','Bocachico','El pez más típico del río, preparado asado, frito o en viudo. Pregunta cuál sacaron hoy.','The river\'s signature fish, grilled, fried or cooked "viudo" style. Ask which one came in today.',8.9975,-73.9750,'IMG_BOCACHICO']]},
{t:['Mesa costeña','Coastal table'],x:[
['Bollo y queso costeño','Bollo and coastal cheese','Bollo limpio caliente con queso costeño: el desayuno sencillo que nunca falla.','Hot bollo limpio with coastal cheese: the simple breakfast that never fails.',8.9980,-73.9770,'IMG_BOLLO'],
['Jugo de corozo','Corozo juice','Rojo oscuro, dulce y ácido a la vez. Se toma bien frío para espantar el calor.','Deep red, sweet and tart at once. Drink it ice cold to beat the heat.',9.0008,-73.9765,'IMG_COROZO'],
['Desayuno costeño','Coastal breakfast','Arepa de huevo, café y suero en la esquina. Se desayuna despacio y con conversación.','Egg arepa, coffee and suero on the corner. Breakfast here is slow and comes with conversation.',8.9970,-73.9738,'IMG_DESAYUNO']]}]},
{id:'eventos',t:['Eventos','Events'],subs:[
{t:['Festivales','Festivals'],x:[
['Gran desfile del festival','Grand festival parade','Comparsas, trajes de colores y bandas recorren las calles durante horas. Busca un andén con sombra.','Troupes, colorful costumes and bands fill the streets for hours. Find a shaded sidewalk.',9.0002,-73.9742,'IMG_DESFILE'],
['Concursos de música y baile','Music and dance contests','Parejas de baile y agrupaciones de todo el país compiten sobre la tarima principal.','Dance couples and groups from all over the country compete on the main stage.',8.9992,-73.9728,'IMG_CONCURSO'],
['Famtrip del festival','Festival famtrip','Durante el festival llegan operadores y periodistas a conocer el destino. Es buen momento para visitar.','During the festival, tour operators and journalists come to discover the destination. A good time to visit.',9.0012,-73.9752,'IMG_FAMTRIP']]},
{t:['Vida comunitaria','Community life'],x:[
['Fiestas patronales','Patron saint festivities','Misas, procesiones y verbena popular. El barrio entero sale a la calle.','Masses, processions and street parties. The whole neighborhood comes out.',8.9988,-73.9758,'IMG_PATRONALES'],
['Mercado y ferias locales','Local market and fairs','Frutas, pescado y artesanías directo de quien las produce. Llega temprano.','Fruit, fish and crafts straight from the people who make them. Arrive early.',8.9978,-73.9748,'IMG_MERCADO'],
['Navidad con música','Christmas with music','Las novenas se llenan de música, y "Navidad negra" de José Barros suena en todo el pueblo.','Novenas fill with music, and José Barros\'s "Navidad negra" plays all over town.',9.0006,-73.9738,'IMG_NAVIDAD']]}]}];
Object.assign(T.es,{back:'Volver',go:'Explorar experiencias',plan:'Antes de ir',pin:'Ver ubicación aproximada'});
Object.assign(T.en,{back:'Back',go:'Explore experiences',plan:'Plan your visit',pin:'Show approximate location'});
Object.assign(T.es,{h:'Aquí el río se oye, se come y se baila.',p:'Elige qué hacer en El Banco: recorre el malecón, descubre la cumbia o prueba un plato del río. Consulta cada experiencia y ubícala en el mapa.',k:'El Banco, Magdalena'});
Object.assign(T.en,{h:'Here the river is heard, tasted and danced.',p:'Choose what to do in El Banco: walk the riverfront, discover cumbia or try a local fish dish. Explore each experience and find it on the map.',k:'El Banco, Magdalena'});
const COL={cultura:'#C2185B',naturaleza:'#1B7F4B',gastronomia:'#D9620F',eventos:'#1F5FBF'};
const $=s=>document.querySelector(s),B=document.body.dataset;
let lang=localStorage.getItem('lang')||'es',map;
const i=()=>lang==='es'?0:1,t=k=>T[lang][k];
const sec=S.find(s=>s.id===B.page),sub=sec&&B.sub?sec.subs[B.sub-1]:null;
const url=(s,n)=>n?`${s.id}-${n}.html`:`${s.id}.html`;
const img=(k,a='')=>`<img src="img/${k}.jpg" alt="${a}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:'[${k}]'}))">`;
function drawMap(groups){if(map)map.remove();map=L.map('map',{scrollWheelZoom:false}).setView([9.0,-73.975],13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);
map.mk=[];const all=[];
groups.forEach(g=>{const pts=g.x.map(e=>[e[4],e[5]]);all.push(...pts);
L.polyline(pts,{color:g.c,weight:4,opacity:.85,dashArray:'8 8'}).addTo(map);
g.x.forEach((e,n)=>map.mk.push(L.marker(pts[n],{icon:L.divIcon({className:'',html:`<div class="num" style="background:${g.c}">${n+1}</div>`,iconSize:[30,30],iconAnchor:[15,15]})}).addTo(map).bindPopup('<b>'+e[i()]+'</b>')))});
map.fitBounds(all,{padding:[40,40],maxZoom:15});}
const tile=(href,c,k,h,p)=>`<a class="tile" href="${href}" style="--c:${c};--im:url(img/${k}.jpg)"><h3>${h}</h3><p>${p}</p></a>`;
const visitNotes = {
  IMG_FESTIVAL_CUMBIA: ["Consulta la programación de la edición que quieres visitar para elegir entre desfile, concurso o concierto.","Check the programme for the edition you plan to attend and choose a parade, competition or concert."],
  IMG_JOSE_BARROS: ["Escucha La piragua antes del recorrido y pregunta por actividades dedicadas al compositor durante tu visita.","Listen to La piragua before your walk and ask about activities dedicated to the composer during your stay."],
  IMG_NOCHE_TAMBOR: ["Pregunta a un grupo local qué ensayo está abierto al público y confirma el lugar antes de salir.","Ask a local group which rehearsal welcomes visitors and confirm the venue before setting out."],
  IMG_PLAZA: ["Elige esta caminata si quieres recorrer el centro a pie. Acuerda un punto de encuentro en la plaza.","Choose this walk to explore the town centre on foot. Agree on a meeting point in the square."],
  IMG_MALECON: ["Elige el malecón si prefieres contemplar el río desde tierra. Para ver el atardecer, llega con luz y ubica el acceso de regreso.","Choose the promenade to enjoy the river from shore. For sunset, arrive in daylight and locate your way back."],
  IMG_CASA_CULTURA: ["Consulta la agenda antes de ir para elegir un taller o una presentación y confirmar el acceso de visitantes.","Check the schedule before going to choose a workshop or performance and confirm visitor admission."],
  IMG_ATARDECER: ["Si buscas fotografiar el río desde la orilla, elige tu punto de vista antes de que baje el sol.","For river photographs from shore, choose your viewpoint before sunset."],
  IMG_LANCHA: ["Antes de reservar, acuerda con el lanchero el embarcadero, el recorrido, el precio total y el horario de regreso.","Before booking, agree on the landing, route, total fare and return time with the boat operator."],
  IMG_PESCA: ["Si quieres observar cómo se usa la atarraya, acuerda con un pescador el encuentro y pide permiso antes de fotografiar.","To watch a cast net in use, arrange a meeting with a fisher and ask before taking photographs."],
  IMG_ZAPATOSA: ["Define con tu guía desde dónde se accede a la ciénaga y cuánto tiempo tendrás para el regreso.","Ask your guide which access point to use for the wetland and how long the return trip takes."],
  IMG_AVES: ["Para observar aves, pregunta por un punto de observación accesible ese día y si necesitas llevar binoculares.","For birdwatching, ask which viewing spot is accessible that day and whether to bring binoculars."],
  IMG_HUMEDALES: ["Pregunta qué tramo está transitable en la temporada de tu visita antes de elegir un recorrido.","Ask which stretches are accessible during your visit before choosing a route."],
  IMG_PESCADO_FRITO: ["Al pedirlo, pregunta qué pescado se ofrece ese día, qué acompañamientos incluye y cuánto cuesta la porción.","When ordering, ask which fish is available, what sides are included and how much a portion costs."],
  IMG_SANCOCHO: ["Pregunta si sirven sancocho el día de tu visita y a qué hora empieza el almuerzo.","Ask if fish sancocho is on the menu that day and when lunch service starts."],
  IMG_BOCACHICO: ["Confirma si hay bocachico y compara las preparaciones disponibles antes de pedir.","Check whether bocachico is available and compare the preparations before ordering."],
  IMG_BOLLO: ["Para probar este desayuno, pregunta si venden el bollo y el queso juntos o por separado.","To try this breakfast, ask whether the bollo and cheese are sold together or separately."],
  IMG_COROZO: ["Si prefieres un sabor más ácido, pregunta si preparan el jugo al momento y si puedes elegir el dulzor.","If you prefer a tart drink, ask whether the juice is freshly mixed and whether you can choose the sweetness."],
  IMG_DESAYUNO: ["Si vas por arepa de huevo, confirma que la ofrezcan esa mañana y pregunta qué incluye el desayuno.","If you are looking for egg arepa, check morning availability and ask what the breakfast includes."],
  IMG_DESFILE: ["Consulta el recorrido y la hora de paso del desfile antes de elegir desde qué calle verlo.","Check the parade route and passing time before choosing a street to watch from."],
  IMG_CONCURSO: ["Escoge la modalidad que te interese y confirma la tarima y el horario en la programación de esa edición.","Choose a competition category and check its stage and time in the programme for that edition."],
  IMG_FAMTRIP: ["Pregunta al organizador si la visita admite público general o requiere invitación profesional.","Ask the organiser whether the visit is open to the public or requires a professional invitation."],
  IMG_PATRONALES: ["Confirma el barrio, la fecha y el punto de salida si quieres acompañar la procesión.","Confirm the neighbourhood, date and starting point if you plan to join the procession."],
  IMG_MERCADO: ["Para comprar artesanías o productos frescos, confirma dónde se instalará la feria el día que vayas.","To buy crafts or fresh produce, check where the fair will take place on the day of your visit."],
  IMG_NAVIDAD: ["Si quieres asistir a una novena con música, pregunta cuál está abierta a visitantes y dónde se reúne.","To attend a novena with music, ask which gathering welcomes visitors and where it meets."]
};
const card=(e,n)=>`<article class="exp" data-n="${n}">${img(e[6],e[i()])}<span class="n">${n+1}</span><div class="t"><h3>${e[i()]}</h3><p>${e[i()+2]}</p><p class="visit-note"><strong>${t('plan')}</strong> ${visitNotes[e[6]][i()]}</p><button class="pin">${t('pin')}</button></div></article>`;
Object.assign(T.es,{cri:'Todas las imágenes de este sitio fueron generadas con Gemini (Google) a partir de descripciones escritas por el autor. Son imágenes generadas por IA, no fotografías tomadas en el lugar.',crp:'Imágenes generadas por IA'});
Object.assign(T.en,{cri:'All images on this site were generated with Gemini (Google) from descriptions written by the author. They are AI-generated images, not photographs taken on location.',crp:'AI-generated images'});
const credits=()=>[['Atardecer sobre el río Magdalena (portada)','Sunset over the Magdalena River (cover)'],...S.flatMap(s=>s.subs.flatMap(u=>u.x))].map(e=>`<li>Google. (2026). <i>${e[i()]}</i> [${lang==='es'?'Imagen generada por IA':'AI-generated image'}]. Gemini. <a href="https://gemini.google.com">https://gemini.google.com</a></li>`).join('');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function reveal(){if(rm||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.tile,.exp,main h2').forEach((el,n)=>{el.classList.add('rv');el.style.animationDelay=(n%3)*90+'ms';io.observe(el)})}
function render(){document.documentElement.lang=lang;const here=B.page,es=lang==='es';
document.body.style.setProperty('--c',COL[here]||'#0E5A5F');
$('#nav').innerHTML=`<b>El Banco</b><a href="index.html" class="${here==='home'?'on':''}">${t('home')}</a>`+S.map(s=>`<a href="${url(s)}" class="${here===s.id?'on':''}">${s.t[i()]}</a>`).join('')+`<a href="creditos.html" class="${here==='cr'?'on':''}">${t('cr')}</a><button id="lang" aria-label="Español / English"><span class="${es?'on':''}">ES</span><span class="${es?'':'on'}">EN</span></button>`;
$('#lang').onclick=()=>{lang=es?'en':'es';localStorage.setItem('lang',lang);render()};
let crumbs='';
if(here!=='home'){const c=[`<a href="index.html">${t('home')}</a>`];
if(sec){c.push(sub?`<a href="${url(sec)}">${sec.t[i()]}</a>`:`<span>${sec.t[i()]}</span>`);if(sub)c.push(`<span>${sub.t[i()]}</span>`)}else c.push(`<span>${t('cr')}</span>`);
crumbs=`<div class="crumbs"><a class="back" href="${sub?url(sec):'index.html'}">← ${t('back')}</a>${c.join('<i>/</i>')}</div>`}
let h='',items=S.flatMap(s=>s.subs.flatMap(u=>u.x));
if(here==='home'){h=`<header class="hero" style="--bg:url(img/IMG_HERO.jpg)"><div><span class="k">${t('k')}</span><h1>${t('h')}</h1><p>${t('p')}</p><a class="btn" href="#sec">${t('go')}</a></div></header><main id="sec"><h2>${t('sec')}</h2><div class="tiles">${S.map(s=>tile(url(s),COL[s.id],s.subs[0].x[0][6],s.t[i()],s.subs.map(u=>u.t[i()]).join(' · '))).join('')}</div><h2>${t('map')}</h2><div id="map"></div></main>`}
else if(here==='cr'){h=crumbs+`<main class="cr"><h1>${t('crt')}</h1><p>${t('cri')}</p><h2>${t('crc')}</h2><ul>
<li>Agafonkin, V. (2023). <i>Leaflet</i> (Version 1.9.4) [Software]. https://leafletjs.com</li>
<li>OpenStreetMap contributors. (n.d.). <i>OpenStreetMap</i>. https://www.openstreetmap.org/copyright</li>
<li>Google. (n.d.). <i>Google Fonts: DM Serif Display, DM Sans</i>. https://fonts.google.com</li></ul>
<h2>${t('cra')}</h2><p>${t('crai')}</p><ul><li>Anthropic. (2026). <i>Claude</i> [Large language model]. https://claude.ai</li></ul>
<h2>${t('crp')}</h2><ul>${credits()}</ul></main>`}
else if(sub){h=crumbs+`<header class="band" style="--im:url(img/${sub.x[0][6]}.jpg)"><h1>${sub.t[i()]}</h1><p>${sec.t[i()]}</p></header><main><div class="split"><div class="list">${sub.x.map(card).join('')}</div><div class="side"><div id="map"></div></div></div></main>`}
else{items=sec.subs.flatMap(u=>u.x);h=crumbs+`<header class="band" style="--im:url(img/${sec.subs[0].x[0][6]}.jpg)"><h1>${sec.t[i()]}</h1></header><main><h2>${t('sub')}</h2><div class="tiles">${sec.subs.map((u,n)=>tile(url(sec,n+1),COL[sec.id],u.x[0][6],u.t[i()],u.x.map(e=>e[i()]).join(' · '))).join('')}</div><h2>${t('all')}</h2><div id="map"></div></main>`}
$('#app').innerHTML=h+`<footer><a href="creditos.html">${t('cr')}</a> · ${t('foot')} · <a href="#" aria-label="Arriba">↑</a></footer>`;document.title=(sub?sub.t[i()]+' · ':sec?sec.t[i()]+' · ':here==='cr'?t('cr')+' · ':'')+'El Banco, Magdalena';if(!rm)$('#app').animate([{opacity:0},{opacity:1}],{duration:380});reveal();
if($('#map')){drawMap(sub?[{c:COL[sec.id],x:sub.x}]:sec?sec.subs.map(u=>({c:COL[sec.id],x:u.x})):S.flatMap(s=>s.subs.map(u=>({c:COL[s.id],x:u.x}))));
document.querySelectorAll('.exp').forEach(c=>{const n=+c.dataset.n,go=()=>{if(innerWidth<860)$('#map').scrollIntoView({behavior:'smooth',block:'center'});map.flyTo([sub.x[n][4],sub.x[n][5]],16);map.mk[n].openPopup()};c.querySelector('.pin').onclick=go})}}
render();
