/* ============ PLAN ============ */
const PLAN = [
 {id:'A', name:'Torso · pecho primero', when:'Martes', focus:'Pecho, espalda, hombro lateral, tríceps y bíceps', exercises:[
  {id:'banca', name:'Press de banca con barra', sets:3, lo:6, hi:10, rir:'1–2', rest:150, unit:'kg', inc:2.5, start:50,
   hint:'Hoy hacés 55 kg × 6–8 al fallo. Empezá con 50 kg y andá sumando reps desde ahí.',
   cue:'Omóplatos juntos y hacia abajo, pies firmes en el piso. Bajá en 2 segundos hasta tocar el pecho, sin rebotar.',
   alts:[{id:'banca_mancuernas', name:'Press de banca con mancuernas', unit:'kg c/u', inc:2},{id:'press_pecho_maquina', name:'Press de pecho en máquina', unit:'kg', inc:5}]},
  {id:'dominadas', name:'Dominadas', sets:3, lo:6, hi:10, rir:'1–2', rest:150, unit:'kg extra', inc:2.5, start:0, bw:true,
   hint:'0 = solo tu peso. Si no llegás a 6, usá la máquina asistida y anotá la ayuda en negativo (ej: −15).',
   cue:'Agarre un poco más ancho que los hombros. Arrancá colgado con los brazos estirados y pensá en llevar los codos hacia los bolsillos.',
   alts:[{id:'jalon_unilateral', name:'Jalón a un brazo en polea', unit:'placas', inc:1},{id:'jalon_neutro', name:'Jalón con agarre neutro', unit:'kg', inc:5}]},
  {id:'inclinado_mancuernas', name:'Press inclinado con mancuernas', sets:3, lo:8, hi:12, rir:'1–2', rest:120, unit:'kg c/u', inc:2, start:18,
   hint:'Arrancá con 18 kg por mancuerna, banco a 30°.',
   cue:'Banco a 30°, no más. Bajá hasta sentir estiramiento en el pecho, codos a unos 45° del torso.',
   alts:[{id:'inclinado_maquina', name:'Press inclinado en máquina', unit:'kg', inc:5}]},
  {id:'remo_unilateral', name:'Remo en máquina a un brazo', sets:3, lo:8, hi:12, rir:'1–2', rest:120, unit:'kg', inc:2.5, start:25,
   hint:'El que ya hacés. 25 kg por lado, ahora con straps.',
   cue:'Llevá el codo hacia la cadera y apretá la espalda 1 segundo atrás. Usá straps para que el antebrazo no te frene.',
   alts:[{id:'remo_mancuerna', name:'Remo con mancuerna apoyado en banco', unit:'kg', inc:2}]},
  {id:'laterales', name:'Elevaciones laterales con mancuernas', sets:3, lo:12, hi:20, rir:'0–1', rest:90, unit:'kg c/u', inc:1, start:6,
   hint:'Liviano: 6–8 kg. Acá manda la técnica, no el kilo.',
   cue:'Subí hasta la altura de los hombros guiando con los codos, sin balancear el torso.',
   alts:[{id:'laterales_polea', name:'Elevaciones laterales en polea', unit:'placas', inc:1}]},
  {id:'triceps_polea', name:'Extensión de tríceps en polea', sets:3, lo:10, hi:15, rir:'0–1', rest:0, unit:'placas', inc:1, start:8, superset:'curl_inclinado',
   hint:'Arrancá con 8 placas.',
   cue:'Codos pegados al cuerpo y quietos. Estirá el brazo del todo abajo.'},
  {id:'curl_inclinado', name:'Curl con mancuernas en banco inclinado', sets:3, lo:10, hi:15, rir:'0–1', rest:90, unit:'kg c/u', inc:1, start:8,
   hint:'Arrancá con 8 kg por mancuerna.',
   cue:'Brazos colgando detrás del torso, sin adelantar los codos. Bajá lento.',
   alts:[{id:'curl_polea', name:'Curl a una mano en polea', unit:'placas', inc:1}]}
 ]},
 {id:'B', name:'Piernas y hombros', when:'Jueves', focus:'Cuádriceps, isquios, glúteos, hombros, gemelos y abdomen', exercises:[
  {id:'prensa', name:'Prensa 45°', sets:3, lo:8, hi:12, rir:'1–2', rest:150, unit:'kg', inc:10, start:null,
   hint:'Elegí un peso con el que hagas 10 reps y sientas que podrías hacer 2 más.',
   cue:'Pies al ancho de hombros, en el medio de la plataforma. Bajá hasta que las rodillas pasen los 90° sin que se despegue la cola del asiento.',
   alts:[{id:'hack', name:'Sentadilla hack', unit:'kg', inc:5},{id:'pendulo', name:'Sentadilla péndulo', unit:'kg', inc:5}]},
  {id:'rumano', name:'Peso muerto rumano', sets:3, lo:8, hi:10, rir:'2', rest:150, unit:'kg', inc:2.5, start:40,
   hint:'Arrancá con 40 kg y straps. Lo importante es sentir el estiramiento atrás del muslo.',
   cue:'Rodillas apenas flexionadas, llevá la cola hacia atrás con la espalda recta. Bajá hasta media canilla o hasta que la espalda empiece a curvarse.',
   alts:[{id:'rumano_mancuernas', name:'Rumano con mancuernas', unit:'kg c/u', inc:2},{id:'hip_thrust', name:'Hip thrust', unit:'kg', inc:5}]},
  {id:'bulgara', name:'Sentadilla búlgara con mancuernas', sets:3, lo:8, hi:12, rir:'1–2', rest:120, unit:'kg c/u', inc:2, start:8,
   hint:'Las reps son por pierna. Las primeras veces va a costar el equilibrio: empezá liviano, 8 kg.',
   cue:'Pie de atrás sobre un banco, el de adelante a un paso largo. Bajá recto hasta que la rodilla de atrás casi toque el piso.',
   alts:[{id:'zancadas', name:'Zancadas caminando', unit:'kg c/u', inc:2},{id:'stepup', name:'Subida al banco', unit:'kg c/u', inc:2}]},
  {id:'camilla_isquios', name:'Camilla de isquios (curl femoral)', sets:3, lo:10, hi:15, rir:'0–1', rest:90, unit:'kg', inc:5, start:45,
   hint:'Con las dos piernas. Hoy hacés 50 × 10; arrancá con 45 para entrar en el rango.',
   cue:'Cadera pegada a la camilla. Subí rápido, bajá en 2–3 segundos.',
   alts:[{id:'curl_femoral_sentado', name:'Curl femoral sentado', unit:'kg', inc:5}]},
  {id:'press_hombro', name:'Press de hombros con mancuernas, sentado', sets:3, lo:8, hi:12, rir:'1–2', rest:120, unit:'kg c/u', inc:2, start:14,
   hint:'Probá con 14 kg por mancuerna.',
   cue:'Respaldo casi vertical. Bajá hasta que las mancuernas queden a la altura de las orejas.',
   alts:[{id:'press_hombro_maquina', name:'Press de hombros en máquina', unit:'kg', inc:5},{id:'militar_barra', name:'Press militar con barra', unit:'kg', inc:2.5}]},
  {id:'gemelos', name:'Gemelos en camilla o prensa', sets:3, lo:10, hi:15, rir:'0–1', rest:90, unit:'kg', inc:5, start:30,
   hint:'Hacés 30 × 15. Ahora con pausa de 2 segundos abajo estirado: va a costar más.',
   cue:'Bajá hasta estirar del todo, pausa de 2 segundos, y subí lo más alto posible.'},
  {id:'crunch_polea', name:'Crunch en polea alta', sets:3, lo:10, hi:15, rir:'1', rest:60, unit:'placas', inc:1, start:null,
   hint:'Los abdominales van al final, no como calentamiento. Elegí un peso para 12 reps.',
   cue:'De rodillas, enrollá la columna llevando el pecho hacia la cadera. La cadera no se mueve.',
   alts:[{id:'elev_piernas', name:'Elevación de piernas colgado', unit:'kg extra', inc:1},{id:'rueda', name:'Rueda abdominal', unit:'kg extra', inc:1}]}
 ]},
 {id:'C', name:'Torso · espalda primero', when:'Viernes', focus:'Espalda, pecho alto, hombro posterior, bíceps y tríceps', exercises:[
  {id:'remo_apoyado', name:'Remo con mancuernas, pecho apoyado en banco', sets:3, lo:8, hi:12, rir:'1–2', rest:150, unit:'kg c/u', inc:2, start:null,
   hint:'Boca abajo en un banco inclinado a 30–45°, como en la foto. Elegí un peso con el que hagas 10 reps y sientas que podrías hacer 2 más. Con straps.',
   cue:'El pecho no se despega del apoyo. Tirá con los codos y apretá 1 segundo atrás.',
   alts:[{id:'remo_barra', name:'Remo con barra', unit:'kg', inc:2.5},{id:'remo_t', name:'Remo T', unit:'kg', inc:2.5}]},
  {id:'pullover_polea', name:'Pullover en polea alta', sets:3, lo:10, hi:15, rir:'0–1', rest:90, unit:'placas', inc:1, start:null,
   hint:'Este es para que sientas la espalda sin que te frenen bíceps ni antebrazo.',
   cue:'Brazos casi estirados todo el recorrido. Llevá la barra o la cuerda desde arriba de la cabeza hasta los muslos.',
   alts:[{id:'jalon_unilateral', name:'Jalón a un brazo en polea', unit:'placas', inc:1}]},
  {id:'inclinado_barra', name:'Press inclinado con barra', sets:3, lo:6, hi:10, rir:'1–2', rest:150, unit:'kg', inc:2.5, start:45,
   hint:'Hoy hacés 50 × 6–8 al fallo. Arrancá con 45 y andá sumando reps.',
   cue:'Banco a 30°. Bajá controlado a la parte alta del pecho.',
   alts:[{id:'inclinado_maquina', name:'Press inclinado en máquina', unit:'kg', inc:5}]},
  {id:'mariposa', name:'Mariposa en máquina', sets:3, lo:10, hi:15, rir:'0–1', rest:90, unit:'kg', inc:5, start:55,
   hint:'Hacés 60 × 12. Arrancá con 55 y pausa de 1 segundo cerrando.',
   cue:'Codos apenas flexionados. Abrí hasta sentir estiramiento, cerrá apretando el pecho.',
   alts:[{id:'cruce_poleas', name:'Cruce de poleas', unit:'placas', inc:1}]},
  {id:'facepull', name:'Face pull', sets:3, lo:12, hi:20, rir:'0–1', rest:60, unit:'placas', inc:1, start:null,
   hint:'Liviano. Anotá las placas que uses para poder compararlas.',
   cue:'Cuerda a la altura de la cara. Tirá separando las manos y llevándolas al lado de las orejas.'},
  {id:'curl_barra', name:'Curl con barra', sets:3, lo:8, hi:12, rir:'0–1', rest:0, unit:'kg', inc:2.5, start:25, superset:'frances',
   hint:'Hacés 30 × 8; arrancá con 25 para trabajar en el rango sin balancear.',
   cue:'Codos quietos al costado del cuerpo, sin balanceo. Bajá en 2 segundos.',
   alts:[{id:'curl_martillo', name:'Curl martillo', unit:'kg c/u', inc:1}]},
  {id:'frances', name:'Press francés con mancuernas', sets:3, lo:8, hi:12, rir:'0–1', rest:90, unit:'kg c/u', inc:1, start:10,
   hint:'Arrancá con 10 kg por mancuerna.',
   cue:'Codos apuntando al techo, quietos. Bajá las mancuernas al costado de la cabeza.',
   alts:[{id:'triceps_nuca_polea', name:'Extensión de tríceps sobre la cabeza en polea', unit:'placas', inc:1}]},
  {id:'laterales_polea', name:'Elevaciones laterales en polea', sets:2, lo:12, hi:20, rir:'0–1', rest:60, unit:'placas', inc:1, start:null,
   hint:'Dos series para terminar. Un brazo a la vez.',
   cue:'Cable por delante del cuerpo, subí hasta la altura del hombro.'}
 ]}
];
const EX = {};
PLAN.forEach(d => d.exercises.forEach(e => { EX[e.id] = {...e, day:d.id}; }));
PLAN.forEach(d => d.exercises.forEach(e => (e.alts||[]).forEach(a => {
  if (!EX[a.id]) EX[a.id] = {...e, ...a, alts:undefined, start:null, bw:!!a.bw, cue:a.cue||'', isAlt:true,
    hint:'Alternativa a ' + e.name.toLowerCase() + '. Elegí un peso con el que hagas unas 10 reps y sientas que podrías hacer 1 o 2 más.'};
})));
/* Cómo va la última serie según el tipo de ejercicio */
const KIND = {banca:'libre', dominadas:'libre', inclinado_mancuernas:'libre', remo_unilateral:'maq', prensa:'maq', rumano:'libre', bulgara:'libre',
  press_hombro:'libre', remo_apoyado:'libre', inclinado_barra:'libre', banca_mancuernas:'libre', press_pecho_maquina:'maq', jalon_unilateral:'maq',
  jalon_neutro:'maq', inclinado_maquina:'maq', remo_mancuerna:'libre', hack:'maq', pendulo:'maq', rumano_mancuernas:'libre', hip_thrust:'libre',
  zancadas:'libre', stepup:'libre', press_hombro_maquina:'maq', militar_barra:'libre', remo_barra:'libre', remo_t:'libre'};
const LAST = {
  iso:  {rir:'1',   short:'al fallo', first:'1 rep de sobra.',
         last:'al fallo (hasta que no salga ni una más).'},
  maq:  {rir:'1–2', short:'hasta la última rep perfecta', first:'1 o 2 reps de sobra.',
         last:'hasta la última rep con técnica perfecta.'},
  libre:{rir:'1–2', short:'dejando 1 rep', first:'1 o 2 reps de sobra.',
         last:'1 rep de sobra (nunca al fallo).'}
};
Object.values(EX).forEach(e => { e.kind = KIND[e.id] || 'iso'; e.rir = LAST[e.kind].rir; e.lastSet = LAST[e.kind].short; e.firstTip = LAST[e.kind].first; e.lastTip = LAST[e.kind].last; });
function effortHtml(ex, n){
  const firstLbl = n <= 1 ? '' : n === 2 ? 'Serie 1' : n === 3 ? 'Series 1 y 2' : `Series 1 a ${n-1}`;
  return `<div class="effort">${firstLbl ? `<p><b>${firstLbl}:</b> ${esc(ex.firstTip)}</p>` : ''}<p><b>Serie ${n}:</b> ${esc(ex.lastTip)}</p></div>`;
}
const ORDER = Object.keys(EX);

/* Fotos (free-exercise-db, dominio público): fotos/<id>-0.jpg y -1.jpg */
const HAS_PHOTO = new Set(['banca','dominadas','inclinado_mancuernas','laterales','triceps_polea','curl_inclinado',
  'prensa','rumano','bulgara','camilla_isquios','press_hombro','crunch_polea',
  'remo_apoyado','pullover_polea','inclinado_barra','mariposa','facepull','curl_barra','frances']);
const PHOTO_NOTE = { pullover_polea:'Se puede hacer con barra o con cuerda.' };

/* Esquemas dibujados para los ejercicios sin foto exacta (vista simple, dos posiciones) */
const FLOOR = '<line class="m thin" x1="6" y1="95" x2="144" y2="95"/>';
const ROW_BASE = FLOOR + '<line class="m" x1="140" y1="12" x2="140" y2="95"/><line class="m" x1="40" y1="80" x2="75" y2="80"/><line class="m" x1="57" y1="80" x2="57" y2="95"/>'
  + '<line class="b" x1="55" y1="76" x2="66" y2="40"/><circle class="h" cx="69" cy="29" r="7"/><polyline class="b" points="55,76 88,74 92,93"/>';
const LAT_BASE = FLOOR + '<line class="m" x1="20" y1="10" x2="20" y2="95"/><circle class="c" cx="25" cy="88" r="3"/>'
  + '<circle class="h" cx="80" cy="20" r="8"/><line class="b" x1="80" y1="28" x2="80" y2="64"/><line class="b" x1="68" y1="34" x2="92" y2="34"/>'
  + '<polyline class="b" points="80,64 72,94"/><polyline class="b" points="80,64 88,94"/><polyline class="b" points="68,34 62,50 70,60"/>';
const CALF_BASE = FLOOR + '<rect class="s" x="62" y="70" width="80" height="25"/>';
const SCHEMA = {
  remo_unilateral: {
    note:'Vista de costado. Sentado en la máquina con el pecho contra el apoyo, tirás con un solo brazo y después cambiás.',
    a:['Brazo estirado', ROW_BASE + '<polyline class="b" points="66,40 90,45 114,48"/><line class="c" x1="114" y1="48" x2="140" y2="48"/><line class="c thick" x1="114" y1="42" x2="114" y2="54"/>'],
    b:['Codo atrás, pegado al cuerpo', ROW_BASE + '<polyline class="b" points="66,40 46,50 70,49"/><line class="c" x1="70" y1="49" x2="140" y2="48"/><line class="c thick" x1="70" y1="43" x2="70" y2="55"/>'],
    grip:['Agarre, mirando la manija de frente',
      '<line class="c thick" x1="75" y1="8" x2="75" y2="92"/>'
      + '<rect class="hand" x="61" y="36" width="28" height="34" rx="9"/><rect class="hand" x="67" y="26" width="13" height="13" rx="5"/>'
      + '<line class="b thin" x1="62" y1="47" x2="88" y2="47"/><line class="b thin" x1="62" y1="55" x2="88" y2="55"/><line class="b thin" x1="62" y1="63" x2="88" y2="63"/>'
      + '<line class="m thin" x1="82" y1="28" x2="98" y2="22"/><text class="lbl" x="100" y="20">pulgar</text><text class="lbl" x="100" y="31">arriba</text>'
      + '<line class="m thin" x1="90" y1="55" x2="98" y2="58"/><text class="lbl" x="100" y="56">dedos</text><text class="lbl" x="100" y="67">rodeando</text>'
      + '<line class="m thin" x1="73" y1="84" x2="52" y2="84"/><text class="lbl" x="6" y="81">manija</text><text class="lbl" x="6" y="92">vertical</text>',
      'Manija vertical: pulgar arriba y palma mirando hacia tu cuerpo. Así el codo va pegado al costado y trabaja el dorsal. Si la máquina tiene manijas verticales y horizontales, usá las verticales.']
  },
  laterales_polea: {
    note:'Vista de frente. De pie al costado de la polea baja, agarrás el cable con la mano más lejana, que cruza por delante del cuerpo.',
    a:['Mano abajo, cruzando por delante', LAT_BASE + '<polyline class="b" points="92,34 90,52 76,66"/><line class="c" x1="28" y1="88" x2="76" y2="66"/>'],
    b:['Brazo al costado, a la altura del hombro', LAT_BASE + '<polyline class="b" points="92,34 112,35 132,37"/><line class="c" x1="28" y1="88" x2="132" y2="37"/>']
  },
  gemelos: {
    note:'Vista de costado del pie. Sirve para cualquier máquina de gemelos (camilla, prensa o de pie): lo que importa es este recorrido del tobillo.',
    a:['Talón abajo, bien estirado (pausa de 2 s)', CALF_BASE + '<line class="b w" x1="45" y1="2" x2="48" y2="71"/><polyline class="b w" points="42,80 62,70 84,70"/><polyline class="c" points="28,48 28,80"/><polyline class="c" points="22,72 28,80 34,72"/>'],
    b:['Arriba, en punta de pie', CALF_BASE + '<line class="b w" x1="53" y1="2" x2="57" y2="54"/><polyline class="b w" points="50,52 62,70 84,70"/><polyline class="c" points="28,80 28,48"/><polyline class="c" points="22,56 28,48 34,56"/>']
  }
};
const GRIP = {
  banca:'barra con las palmas hacia tus pies, manos un poco más abiertas que los hombros y el pulgar rodeando la barra.',
  dominadas:'palmas mirando hacia adelante, un poco más abierto que los hombros.',
  inclinado_mancuernas:'palmas hacia tus pies, con las dos mancuernas en la misma línea.',
  remo_unilateral:'manija vertical, pulgar arriba y palma mirando hacia tu cuerpo (agarre neutro).',
  laterales:'palmas hacia abajo, mancuerna horizontal.',
  triceps_polea:'barra con las palmas hacia abajo. Si usás cuerda, palmas enfrentadas.',
  curl_inclinado:'palmas hacia adelante todo el recorrido (al subir miran al techo).',
  prensa:'manos en las manijas del costado del asiento.',
  rumano:'barra con las palmas hacia vos, manos al ancho de los hombros y straps.',
  bulgara:'una mancuerna en cada mano, brazos colgando y palmas hacia el cuerpo.',
  camilla_isquios:'agarrate de las manijas de adelante para que la cadera no se levante.',
  press_hombro:'palmas hacia adelante, mancuernas a la altura de las orejas.',
  gemelos:'si la máquina tiene manijas, solo apoyate: no empujes con los brazos.',
  crunch_polea:'cuerda tomada a los costados de la cabeza; las manos no se mueven.',
  remo_apoyado:'palmas enfrentadas (pulgares hacia adelante), brazos colgando al empezar.',
  pullover_polea:'barra recta con las palmas hacia abajo, o cuerda con las palmas enfrentadas.',
  inclinado_barra:'barra con las palmas hacia tus pies, manos un poco más abiertas que los hombros.',
  mariposa:'manijas verticales, palmas mirando hacia adelante.',
  facepull:'cuerda con las palmas hacia abajo y los pulgares apuntando hacia vos.',
  curl_barra:'palmas hacia adelante, manos al ancho de los hombros.',
  frances:'palmas enfrentadas, mancuernas casi juntas.',
  laterales_polea:'manija en la mano más lejana a la polea, palma hacia abajo.'
};
function howTo(ex){
  const photo = HAS_PHOTO.has(ex.id), sch = SCHEMA[ex.id];
  if (!photo && !sch && !ex.cue) return '';
  const fig = ([cap, svg], k) => `<figure><svg class="schema" viewBox="0 0 150 100" role="img" aria-label="${esc(ex.name)}: ${esc(cap)}">${svg}</svg><figcaption>${k ? k + '. ' : ''}${esc(cap)}</figcaption></figure>`;
  const grip = sch && sch.grip ? `<div class="gripbox">${fig(sch.grip, 0)}<p class="grip"><b>Agarre:</b> ${esc(sch.grip[2])}</p></div>`
    : GRIP[ex.id] ? `<p class="grip"><b>Agarre:</b> ${esc(GRIP[ex.id])}</p>` : '';
  return `<details class="cue"><summary>${photo || sch ? 'Ver cómo es y técnica' : 'Técnica'}</summary>
    ${photo ? `<div class="photos"><img src="fotos/${ex.id}-0.jpg" alt="${esc(ex.name)}, posición 1" loading="lazy"><img src="fotos/${ex.id}-1.jpg" alt="${esc(ex.name)}, posición 2" loading="lazy"></div>` : ''}
    ${sch ? `<div class="photos">${fig(sch.a, 1)}${fig(sch.b, 2)}</div><p class="small muted">${esc(sch.note)}</p>` : ''}
    ${grip}
    ${photo && PHOTO_NOTE[ex.id] ? `<p class="small muted">${esc(PHOTO_NOTE[ex.id])}</p>` : ''}
    ${ex.cue ? `<p>${esc(ex.cue)}</p>` : ''}</details>`;
}

/* Superseries: numeración 6A / 6B y quién va con quién (por posición en el día) */
function labels(slots){
  const out = []; let n = 0;
  slots.forEach((id, i) => {
    if (i > 0 && EX[slots[i-1]].superset === id) { out.push(n + 'B'); return; }
    n++;
    out.push(EX[id].superset && slots[i+1] === EX[id].superset ? n + 'A' : String(n));
  });
  return out;
}
function ssInfo(slots, i){
  const id = slots[i];
  if (EX[id].superset && slots[i+1] === EX[id].superset) return {role:'A', p:i+1};
  if (i > 0 && EX[slots[i-1]].superset === id) return {role:'B', p:i-1};
  return null;
}
function ssTag(slots, lb, i){ const s = ssInfo(slots, i); return s ? `<span class="ss">superserie con ${lb[s.p]}</span>` : ''; }
function ssHead(lb, i, restB){
  return `<p class="ssgroup-h"><b>Superserie ${lb[i]} + ${lb[i+1]}</b>Hacé una serie de ${lb[i]}, enseguida y sin descansar una serie de ${lb[i+1]}, y recién ahí descansá ${restTxt(restB)}. Repetí hasta completar las series de los dos.</p>`;
}

/* ============ UTILIDADES ============ */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toLocaleDateString('sv-SE');
const fmtDate = iso => { const [y,m,d] = String(iso).split('-').map(Number); if(!y) return iso; return new Date(y,m-1,d).toLocaleDateString('es-AR',{weekday:'short', day:'numeric', month:'short'}); };
const num = v => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.').replace('−','-')); return Number.isFinite(n) ? n : null; };
const fmtN = n => n == null ? '—' : String(Math.round(n*100)/100).replace('.', ',');
const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
const restTxt = s => s >= 60 ? (s % 60 ? mmss(s) : (s/60) + ' min') : s + ' s';
const rnd = () => Math.random().toString(36).slice(2,7);
const dayOf = id => PLAN.find(d => d.id === id);
const daysBetween = (a,b) => Math.round((new Date(b) - new Date(a)) / 864e5);

/* ============ DATOS (todo queda guardado en este dispositivo) ============ */
const LK = 'libreta-gym-v1';
function emptyStore(){ return {formato:2, sessions:{}, weights:{}, meta:{lastExport:null, created:Date.now()}}; }
function loadStore(){
  try {
    const v = JSON.parse(localStorage.getItem(LK));
    if (v && v.sessions && v.weights) { v.meta = v.meta || {lastExport:null}; return v; }
  } catch {}
  return emptyStore();
}
const store = loadStore();
let cur = null;            // sesión en curso (copia editable)
let tab = 'hoy';
let pickDay = null;

function setSync(state){
  const el = $('#sync'); if (!el) return;
  const map = {saving:['Guardando…',''], ok:['Guardado','ok'], err:['No se pudo guardar','err']};
  const [t,c] = map[state] || map.ok;
  el.textContent = t; el.className = 'sync ' + c;
}
function persist(){
  try { localStorage.setItem(LK, JSON.stringify(store)); setSync('ok'); return true; }
  catch (e) { setSync('err'); toast('No se pudo guardar. Exportá tus datos desde Progreso.'); return false; }
}
function write(coll, id, data){
  if (data) store[coll][id] = JSON.parse(JSON.stringify(data)); else delete store[coll][id];
  return persist();
}
let saveT = null;
function saveCurSoon(){ clearTimeout(saveT); setSync('saving'); saveT = setTimeout(saveCurNow, 400); }
function saveCurNow(){ clearTimeout(saveT); saveT = null; if (cur) write('sessions', cur.id, cur); }
/* Si la app se minimiza o se cierra con algo sin guardar, se guarda en ese momento */
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveT) saveCurNow(); });
addEventListener('pagehide', () => { if (saveT) saveCurNow(); });

const doneSessions = () => Object.entries(store.sessions).map(([id,s]) => ({...s, id})).filter(s => s.status === 'hecho')
  .sort((a,b) => (a.date+String(a.startedAt||0)).localeCompare(b.date+String(b.startedAt||0)));

function historyOf(id){
  const out = [];
  for (const s of doneSessions()) for (const e of (s.exercises||[])) {
    if (e.id !== id) continue;
    const sets = (e.sets||[]).filter(x => x.done && x.r > 0);
    if (sets.length) out.push({date:s.date, sets, note:(e.note || '').trim()});
  }
  return out;
}
/* Lo último que hiciste en ese lugar del plan: el mismo ejercicio o, si no hay, la alternativa que usaste */
function lastDone(id, slot){
  const own = historyOf(id).at(-1);
  if (own) return {last: own, ex: EX[id], other: false};
  for (const s of doneSessions().reverse()) for (const e of (s.exercises || [])) {
    if (e.slot !== (slot || id) || e.id === id) continue;
    const sets = (e.sets || []).filter(x => x.done && x.r > 0);
    if (sets.length && EX[e.id]) return {last: {date: s.date, sets, note: (e.note || '').trim()}, ex: EX[e.id], other: true};
  }
  return null;
}
const rirTxt = v => v == null ? '' : 'quedaban ' + (v >= 3 ? '3+' : v);
function lastBox(id, slot){
  const L = lastDone(id, slot); if (!L) return '';
  const {last, ex, other} = L, sameW = last.sets.every(x => x.w === last.sets[0].w);
  return `<div class="lastbox">
    <div class="lastbox-h"><span>La última vez${other ? ' hiciste' : ''}</span><span>${esc(fmtDate(last.date))}</span></div>
    ${other ? `<p class="lastbox-alt">${esc(ex.name)}</p>` : ''}
    ${sameW ? `<span class="lastw">${esc(wTxt(ex, last.sets[0].w ?? 0))}</span>` : ''}
    <div class="lastsets">${last.sets.map(x => `<span class="ls"><b>${sameW ? x.r + ' reps' : fmtN(x.w) + ' × ' + x.r}</b>${x.rir != null ? `<small>${rirTxt(x.rir)}</small>` : ''}</span>`).join('')}</div>
    ${sameW ? '' : `<p class="lastbox-n">Peso en ${esc(ex.unit)} × reps</p>`}
    ${last.note ? `<p class="lastbox-n">Nota: ${esc(last.note)}</p>` : ''}
  </div>`;
}
function lastLine(id){
  const L = lastDone(id, id); if (!L) return '';
  const {last, ex, other} = L, sameW = last.sets.every(x => x.w === last.sets[0].w);
  const txt = sameW ? wTxt(ex, last.sets[0].w ?? 0) + ' × ' + last.sets.map(x => x.r).join(' · ') : last.sets.map(x => fmtN(x.w) + '×' + x.r).join(' · ');
  return `<span class="prev-last">Última vez${other ? ' (' + esc(ex.name) + ')' : ''}: ${esc(txt)}</span>`;
}
function lastBodyweight(){
  const w = Object.values(store.weights).sort((a,b) => a.date.localeCompare(b.date)).at(-1);
  return w ? w.kg : 60;
}
function e1(ex, w, r){ const load = (w||0) + (ex.bw ? lastBodyweight() : 0); return load * (1 + r/30); }
function bestE1(ex, sets){ return Math.max(...sets.map(s => e1(ex, s.w, s.r))); }

function suggest(id){
  const ex = EX[id]; const h = historyOf(id); const last = h.at(-1);
  if (!last) return {w: ex.start ?? null, kind:'new', text: ex.hint || 'Elegí un peso con el que hagas unas 10 reps y sientas que podrías hacer 1 o 2 más.'};
  const w = Math.max(...last.sets.map(s => s.w ?? 0));
  const work = last.sets.filter(s => (s.w ?? 0) === w);
  const u = ex.unit;
  if (work.length >= ex.sets && work.every(s => s.r >= ex.hi)) {
    const nw = Math.round((w + ex.inc)*100)/100;
    return {w:nw, kind:'up', text:`Subí ${incTxt(ex)}: hoy usá ${wTxt(ex, nw)}. La última vez llegaste a ${ex.hi} reps en todas las series.`};
  }
  if (work.some(s => s.r < ex.lo)) {
    const prev = h.at(-2); const prevLow = prev && Math.max(...prev.sets.map(s=>s.w??0)) === w && prev.sets.some(s => s.r < ex.lo);
    if (prevLow) { const nw = Math.round((w - ex.inc)*100)/100; return {w:nw, kind:'down', text:`Bajá ${incTxt(ex)}: hoy usá ${wTxt(ex, nw)}. Dos sesiones seguidas quedaste por debajo de ${ex.lo} reps.`}; }
  }
  return {w, kind:'same', text:''};
}
function trend(id){
  const ex = EX[id]; const pts = historyOf(id).map(h => bestE1(ex, h.sets));
  if (pts.length < 2) return {kind:'neutral', label:'Recién empieza', pts};
  const last = pts.at(-1), prevBest = Math.max(...pts.slice(0,-1));
  if (last > prevBest + 0.01) return {kind:'up', label:'Subiendo', pts};
  if (pts.length >= 3) {
    const best = Math.max(...pts.slice(0,-2));
    if (pts.at(-1) < best*0.95 && pts.at(-2) < best*0.95) return {kind:'drop', label:'Bajando', pts, msg:'Rendiste menos que tu mejor marca dos sesiones seguidas. Avisale a Claude.'};
  }
  if (pts.length >= 4) {
    const recent = Math.max(...pts.slice(-3)), before = Math.max(...pts.slice(0,-3));
    if (recent <= before + 0.01) return {kind:'stall', label:'Trabado', pts, msg:'Trabado: 3 sesiones seguidas sin superar tu mejor marca. Avisale a Claude.'};
  }
  return {kind:'hold', label:'Estable', pts};
}
/* Peso único del ejercicio: e.w; en sesiones viejas sin e.w, el de la primera serie */
function curW(e){ return e.w !== undefined ? e.w : (e.sets.find(s => !s.done) || e.sets[0] || {}).w ?? null; }
function wTxt(ex, w){
  if (ex.bw) return w === 0 ? 'solo tu peso' : w < 0 ? fmtN(-w) + ' kg de asistencia' : fmtN(w) + ' kg de lastre';
  return fmtN(w) + ' ' + ex.unit;
}
function incTxt(ex){
  if (ex.unit === 'placas') return ex.inc === 1 ? '1 placa' : ex.inc + ' placas';
  return fmtN(ex.inc) + (ex.unit === 'kg c/u' ? ' kg por mancuerna' : ' kg');
}
function alertsList(){
  const out = [];
  const ids = ORDER.filter(id => historyOf(id).length);
  const st = ids.filter(id => trend(id).kind === 'stall').map(id => EX[id].name);
  const dr = ids.filter(id => trend(id).kind === 'drop').map(id => EX[id].name);
  if (st.length) out.push(`Trabado (3 sesiones sin superar tu marca): ${st.join(', ')}.`);
  if (dr.length) out.push(`Rindiendo menos que antes: ${dr.join(', ')}.`);
  if (st.length + dr.length >= 3) out.push('Son varios ejercicios a la vez: puede ser cansancio, poco sueño o poca comida. Pesate (en casa o en la farmacia) y anotalo en Progreso.');
  const ds = doneSessions(), rec = ds.slice(-3);
  if (rec.filter(s => s.energy && s.energy <= 2).length >= 2) out.push('Llegaste con poca energía a varios de los últimos entrenamientos.');
  const sl = rec.map(s => s.sleep).filter(x => x != null);
  if (sl.length >= 2 && sl.reduce((a,b) => a+b, 0)/sl.length < 6.5) out.push('Estás durmiendo menos de 6,5 horas antes de entrenar.');
  const last = ds.at(-1);
  if (last) { const gap = daysBetween(last.date, today()); if (gap >= 8) out.push(`Hace ${gap} días que no entrenás.`); }
  return out;
}
function viewAlerts(){
  const a = alertsList(); if (!a.length) return '';
  return `<section class="card alertcard stack"><span class="eyebrow">Hay algo para revisar</span>
    <ul class="small">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="small">Exportá tus datos y mandáselos a Claude con un <b>"revisá mi libreta"</b>, y lo vemos.</p>
    <button class="btn" data-act="gobackup">Ir a exportar</button></section>`;
}
function nextDayId(){
  const s = doneSessions().at(-1);
  if (!s) return 'A';
  const i = PLAN.findIndex(d => d.id === s.day);
  return PLAN[(i + 1) % PLAN.length].id;
}

/* ============ RENDER ============ */
function render(){
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  const m = $('#main');
  m.innerHTML = tab === 'hoy' ? (cur ? viewSession() : viewNext())
    : tab === 'plan' ? viewPlan() : viewProgress();
}

function viewNext(){
  const id = pickDay || nextDayId(); const d = dayOf(id);
  const slots = d.exercises.map(x => x.id), lb = labels(slots);
  const last = doneSessions().at(-1);
  const lastTxt = last ? `Último entrenamiento: ${fmtDate(last.date)}, día ${esc(last.day)}.` : 'Todavía no cargaste ningún entrenamiento. Arrancamos por el día A.';
  return `${viewInstall()}${viewAlerts()}${viewExportNag()}
  <section class="card stack">
    <span class="eyebrow">Te toca</span>
    <div class="dayhead"><span class="dayletter">${d.id}</span><h2>${esc(d.name)}</h2></div>
    <p class="muted small">${esc(d.focus)}. ${lastTxt}</p>
    <div class="row"><span class="small muted">Cambiar día:</span>
      <div class="chips">${PLAN.map(p => `<button class="chip" data-act="pick" data-day="${p.id}" aria-pressed="${p.id===id}">Día ${p.id}</button>`).join('')}</div>
    </div>
    <button class="btn primary big" data-act="start" data-day="${d.id}">Empezar entrenamiento</button>
  </section>
  <section class="card">
    <span class="eyebrow">Qué vas a hacer</span>
    <ul class="prev-list" style="margin-top:6px">
      ${d.exercises.map((e,i) => { const sg = suggest(e.id); return `
      <li><span class="prev-n">${lb[i]}</span><span class="prev-name">${esc(e.name)}${ssTag(slots, lb, i)}</span>
      ${lastLine(e.id)}<span class="prev-sub">${e.sets} series de ${e.lo} a ${e.hi} reps · ${sg.w!=null ? 'peso: '+esc(wTxt(EX[e.id], sg.w)) : 'peso a elegir'}${sg.kind==='up' ? ' · <b style="color:var(--good)">subís ' + incTxt(EX[e.id]) + '</b>' : sg.kind==='down' ? ' · <b style="color:var(--warn)">bajás ' + incTxt(EX[e.id]) + '</b>' : ''}${['stall','drop'].includes(trend(e.id).kind) ? ' · <b style="color:var(--bad)">' + trend(e.id).label.toLowerCase() + '</b>' : ''}</span>${howTo(EX[e.id])}</li>`; }).join('')}
    </ul>
  </section>
  <section class="card stack">
    <span class="eyebrow">Antes de empezar</span>
    <p class="small">5 minutos de bici o cinta suave. En el primer ejercicio hacé 2–3 series de aproximación que no se anotan: 50% × 8, 70% × 5, 85% × 2.</p>
  </section>`;
}

function viewSession(){
  const d = dayOf(cur.day);
  const total = cur.exercises.reduce((a,e) => a + e.sets.length, 0);
  const done = cur.exercises.reduce((a,e) => a + e.sets.filter(s => s.done).length, 0);
  const startT = hhmm(cur.startedAt);
  return `
  <section class="card stack">
    <div class="dayhead"><span class="dayletter">${d.id}</span><h2>${esc(d.name)}</h2></div>
    <p class="small muted">Empezaste a las ${startT} · ${done} de ${total} series</p>
    <div class="progress"><i style="width:${total ? Math.round(done/total*100) : 0}%"></i></div>
    ${notifAsk()}
  </section>
  ${(() => {
    const slots = cur.exercises.map(x => x.slot), lb = labels(slots); let h = '';
    for (let i = 0; i < cur.exercises.length; i++) {
      const s = ssInfo(slots, i);
      if (s && s.role === 'A') {
        h += `<div class="ssgroup">${ssHead(lb, i, EX[slots[i+1]].rest)}${viewEx(cur.exercises[i], i, lb, slots)}${viewEx(cur.exercises[i+1], i+1, lb, slots)}</div>`;
        i++;
      } else h += viewEx(cur.exercises[i], i, lb, slots);
    }
    return h;
  })()}
  <section class="card stack" id="finish">
    <span class="eyebrow">Para cerrar</span>
    <div class="field"><label>¿Cómo te sentiste? (energía)</label>
      <div class="chips">${[1,2,3,4,5].map(n => `<button class="chip" data-act="energy" data-v="${n}" aria-pressed="${cur.energy===n}">${n}</button>`).join('')}</div>
      <span class="small muted">1 = sin nafta · 5 = volando</span></div>
    <div class="field"><label for="f-sleep">Horas que dormiste anoche</label><input id="f-sleep" data-sf="sleep" inputmode="decimal" value="${esc(cur.sleep ?? '')}" placeholder="ej: 7,5"></div>
    <div class="field"><label for="f-note">Nota (dolores, técnica, lo que sea)</label><textarea id="f-note" rows="2" data-sf="note">${esc(cur.note || '')}</textarea></div>
    <p class="err-msg" id="finish-err" hidden></p>
    <button class="btn primary big" data-act="finish">Terminar y guardar</button>
    <button class="btn danger ghost" data-act="discard">Descartar este entrenamiento</button>
  </section>`;
}

function viewEx(e, i, lb, slots){
  const ex = EX[e.id] || EX[e.slot]; const slot = EX[e.slot] || ex;
  const ss = ssInfo(slots, i);
  const restLine = ss && ss.role === 'A' ? `sin descanso: pasá a ${lb[ss.p]}`
    : ss && ss.role === 'B' ? `después descansá ${restTxt(slot.rest)} y volvé a ${lb[ss.p]}`
    : 'descanso ' + restTxt(slot.rest);
  const sg = suggest(e.id); const tr = trend(e.id);
  const allDone = e.sets.length && e.sets.every(s => s.done);
  const options = [slot.id, ...((slot.alts||[]).map(a => a.id))];
  return `
  <article class="card ex ${allDone?'alldone':''}" data-i="${i}">
    <div class="ex-h"><span class="ex-num">${lb[i]}</span><h3>${esc(e.name)}${ssTag(slots, lb, i)}</h3>
      <span class="ex-tgt">${slot.sets} series de ${slot.lo} a ${slot.hi} reps · ${restLine}</span></div>
    ${lastBox(e.id, e.slot)}
    ${sg.kind === 'up' || sg.kind === 'down' ? `<p class="sug ${sg.kind}">${sg.kind === 'up' ? '⬆' : '⬇'} ${esc(sg.text)}</p>`
      : sg.kind === 'new' ? `<p class="first">Primera vez: ${esc(sg.text)}</p>` : ''}
    ${tr.msg ? `<p class="sug alert">⚠ ${esc(tr.msg)}</p>` : ''}
    ${effortHtml(ex, e.sets.length)}
    ${howTo(ex)}
    <div class="wrow">
      <label for="ew-${i}">Peso para todas las series</label>
      <span class="wrow-in"><input id="ew-${i}" data-i="${i}" data-f="ew" inputmode="decimal" value="${esc(curW(e) ?? '')}" placeholder="—"><span class="muted">${esc(e.unit)}</span></span>
    </div>
    <div class="sets">
      <div class="set set-h"><span>#</span><span>Reps</span><span>Quedaban</span><span></span></div>
      ${e.sets.map((s,j) => `
      <div class="set ${s.done?'done':''} ${j===e.sets.length-1?'final':''}">
        <span class="set-n">${j+1}</span>
        <input aria-label="Reps serie ${j+1}" data-i="${i}" data-s="${j}" data-f="r" inputmode="numeric" value="${esc(s.r ?? '')}" placeholder="${slot.lo}–${slot.hi}">
        <select aria-label="Reps en reserva serie ${j+1}" data-i="${i}" data-s="${j}" data-f="rir">
          ${['','0','1','2','3'].map(v => `<option value="${v}" ${String(s.rir ?? '')===v?'selected':''}>${v===''?'—':v==='3'?'3+':v}</option>`).join('')}
        </select>
        <button class="tick" data-act="tick" data-i="${i}" data-s="${j}" aria-label="Marcar serie ${j+1} hecha">${s.done?'✓':''}</button>
      </div>`).join('')}
    </div>
    <div class="ex-f">
      <button class="btn" data-act="addset" data-i="${i}">+ Serie</button>
      ${options.length > 1 ? `<select aria-label="Cambiar ejercicio" data-act="swap" data-i="${i}">
        ${options.map(o => `<option value="${o}" ${o===e.id?'selected':''}>${o===e.id?'Cambiar por…':esc(EX[o].name)}</option>`).join('')}</select>` : ''}
      <input aria-label="Nota del ejercicio" data-i="${i}" data-f="note" value="${esc(e.note||'')}" placeholder="Nota (opcional)">
    </div>
  </article>`;
}

function spark(pts, w=110, h=36){
  if (pts.length < 2) return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"></svg>`;
  const mn = Math.min(...pts), mx = Math.max(...pts), span = mx - mn || 1;
  const xy = pts.map((p,i) => [4 + i*(w-8)/(pts.length-1), h-4 - (p-mn)/span*(h-8)]);
  const [lx,ly] = xy.at(-1);
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline class="spark" points="${xy.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ')}"/><circle class="spark-dot" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3"/></svg>`;
}

let histOpen = false;   // el historial arranca cerrado cada vez que abrís la app
function viewProgress(){
  const ds = doneSessions();
  const cutoff = new Date(Date.now() - 28*864e5).toLocaleDateString('sv-SE');
  const last28 = ds.filter(s => s.date >= cutoff).length;
  const ids = ORDER.filter(id => historyOf(id).length);
  const tr = Object.fromEntries(ids.map(id => [id, trend(id)]));
  const stalled = ids.filter(id => tr[id].kind === 'stall');
  const rows = ids.map(id => {
    const ex = EX[id], h = historyOf(id), l = h.at(-1), t = tr[id];
    const topW = Math.max(...l.sets.map(s => s.w ?? 0)); const topR = Math.max(...l.sets.filter(s => (s.w??0)===topW).map(s => s.r));
    return `<div class="exrow"><span class="nm">${esc(ex.name)} <span class="pill ${t.kind}">${t.label}</span></span>${spark(t.pts)}
      <span class="meta">Última: ${fmtN(topW)} ${esc(ex.unit)} × ${topR} · ${h.length} ${h.length===1?'sesión':'sesiones'}</span></div>`;
  }).join('');
  const hist = ds.slice().reverse().map(s => {
    const n = (s.exercises||[]).reduce((a,e) => a + (e.sets||[]).filter(x => x.done).length, 0);
    const dur = s.finishedAt && s.startedAt ? Math.round((s.finishedAt - s.startedAt)/60000) : null;
    return `<details class="sess"><summary><span><b>${fmtDate(s.date)}</b> · Día ${esc(s.day)}</span><span class="small muted">${n} series${dur?' · '+dur+' min':''}${s.energy?' · energía '+s.energy+'/5':''}</span></summary>
      <div class="body">
        ${(s.exercises||[]).filter(e => (e.sets||[]).some(x => x.done)).map(e => `<div class="ln"><span>${esc(e.name)}</span><span>${e.sets.filter(x=>x.done).map(x => fmtN(x.w)+'×'+x.r).join(' · ')}</span></div>`).join('')}
        ${s.note ? `<p class="small muted">Nota: ${esc(s.note)}</p>` : ''}
        <div><button class="btn danger" data-act="delsess" data-id="${esc(s.id)}">Borrar entrenamiento</button></div>
      </div></details>`;
  }).join('');
  return `${viewAlerts()}
  <div class="stats">
    <div class="stat"><b>${ds.length}</b><span>entrenamientos</span></div>
    <div class="stat"><b>${last28}<small class="muted" style="font-size:1rem">/12</small></b><span>últimos 28 días</span></div>
    <div class="stat"><b style="color:${stalled.length?'var(--bad)':'inherit'}">${stalled.length}</b><span>trabados</span></div>
  </div>
  <section class="card">
    <span class="eyebrow">Ejercicios</span>
    <p class="small muted" style="margin:4px 0 6px">La línea es tu fuerza estimada en cada sesión (peso y reps combinados). "Trabado" = 3 sesiones seguidas sin superar tu mejor marca. "Bajando" = dos sesiones seguidas claramente por debajo de tu mejor marca.</p>
    ${rows || '<p class="muted small" style="padding:8px 0">Cuando termines tu primer entrenamiento vas a ver acá cómo evoluciona cada ejercicio.</p>'}
  </section>
  <details class="card histbox" id="hist" ${histOpen ? 'open' : ''}>
    <summary><span class="eyebrow">Historial</span><span class="hist-n">${ds.length} entrenamiento${ds.length === 1 ? '' : 's'}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></summary>
    <div style="margin-top:4px">${hist || '<p class="muted small" style="padding:8px 0">Sin entrenamientos cargados todavía.</p>'}</div>
  </details>
  ${viewWeight()}
  ${viewBackup()}`;
}

/* ============ EXPORTAR E IMPORTAR ============ */
const isoLocal = ms => {
  if (ms == null) return null;
  const d = new Date(ms), off = -d.getTimezoneOffset(), p = n => String(Math.floor(Math.abs(n))).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${off >= 0 ? '+' : '-'}${p(off/60)}:${p(off%60)}`;
};
const hhmm = ms => { if (ms == null) return ''; const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const durMin = s => s.finishedAt && s.startedAt ? Math.round((s.finishedAt - s.startedAt) / 60000) : null;
const bySessionDate = (a, b) => (a.date + String(a.startedAt || 0)).localeCompare(b.date + String(b.startedAt || 0));
const weightList = () => Object.entries(store.weights).map(([id, w]) => ({...w, id})).filter(w => w.kg).sort((a, b) => a.date.localeCompare(b.date));

/* Un solo archivo con todo: sirve para pasárselo a Claude y también como copia para restaurar */
function exportData(){
  return {
    app: 'Libreta de gimnasio',
    formato: 2,
    exportado: isoLocal(Date.now()),
    zona_horaria: Intl.DateTimeFormat().resolvedOptions().timeZone,
    leyenda: {
      sessions: 'Entrenamientos. date = fecha; day = día del plan (A, B o C); status = hecho o en_curso; inicio y fin = hora local de comienzo y final (startedAt y finishedAt son lo mismo en milisegundos); duracion_min = duración; energy = energía de 1 a 5; sleep = horas dormidas la noche anterior; note = nota del entrenamiento.',
      exercises: 'slot = ejercicio del plan; id y name = el que se hizo de verdad (puede ser una alternativa); unit = unidad del peso (kg c/u = por mancuerna, placas = placas de la polea, kg extra = lastre en dominadas, con negativo = asistencia); w = peso elegido para el ejercicio; note = nota del ejercicio.',
      sets: 'w = peso; r = reps; rir = reps que quedaban en reserva (0 = al fallo); done = serie hecha; hora = momento en que se marcó la serie (t es lo mismo en milisegundos). Los entrenamientos cargados en el artefacto de Claude no tienen hora por serie.',
      weights: 'Peso corporal: date = fecha, kg = kilos, hora = cuándo se anotó.'
    },
    plan: PLAN.map(d => ({dia: d.id, nombre: d.name, cuando: d.when, ejercicios: d.exercises.map(e => ({
      id: e.id, nombre: e.name, series: e.sets, reps: e.lo + '-' + e.hi, descanso_s: e.rest, unidad: e.unit,
      superserie_con: e.superset || null, alternativas: (e.alts || []).map(a => a.id)}))})),
    sessions: Object.values(store.sessions).slice().sort(bySessionDate).map(s => {
      const {exercises, ...rest} = s;
      return {...rest, inicio: isoLocal(s.startedAt), fin: isoLocal(s.finishedAt), duracion_min: durMin(s),
        exercises: (exercises || []).map(e => ({...e, sets: (e.sets || []).map(x => x.t ? {...x, hora: hhmm(x.t)} : x)}))};
    }),
    weights: weightList().map(({id, ...w}) => w.t ? {...w, hora: isoLocal(w.t)} : w)
  };
}
function importData(obj){
  const sess = obj && obj.sessions, wts = obj && obj.weights;
  if (!sess && !wts) throw new Error('formato');
  const sl = Array.isArray(sess) ? sess : Object.entries(sess || {}).map(([id, s]) => ({...s, id: s.id || id}));
  const wl = Array.isArray(wts) ? wts : Object.entries(wts || {}).map(([id, w]) => ({...w, date: w.date || id}));
  let nS = 0, nW = 0;
  for (const s of sl) {
    if (!s || !s.id || !s.date || !Array.isArray(s.exercises)) continue;
    const c = JSON.parse(JSON.stringify(s));
    delete c.inicio; delete c.fin; delete c.duracion_min;
    c.exercises.forEach(e => (e.sets || []).forEach(x => { delete x.hora; }));
    if (cur && cur.id === c.id) continue;          // no pisar el entrenamiento que está en curso
    store.sessions[c.id] = c; nS++;
  }
  for (const w of wl) {
    const kg = num(w && w.kg);
    if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(String(w.date)) || !kg) continue;
    store.weights[w.date] = w.t ? {date: w.date, kg, t: w.t} : {date: w.date, kg}; nW++;
  }
  persist();
  return {nS, nW};
}

/* CSV con ; y coma decimal, para Excel en español */
const csvCell = v => { let s = v == null ? '' : String(v); if (/^[=+@-]/.test(s) && !/^-?\d/.test(s)) s = "'" + s; return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const csvNum = n => n == null ? '' : String(n).replace('.', ',');
const toCsv = rows => '\ufeff' + rows.map(r => r.map(csvCell).join(';')).join('\r\n');
function sessionsCsv(){
  const rows = [['Fecha','Día','Inicio','Fin','Duración (min)','Ejercicio','Ejercicio del plan','Serie','Hora de la serie','Peso','Unidad','Reps','Quedaban (reps)','Energía (1-5)','Sueño (h)','Nota del ejercicio','Nota del entrenamiento']];
  for (const s of doneSessions()) for (const e of (s.exercises || [])) (e.sets || []).forEach((x, j) => {
    if (x.done) rows.push([s.date, s.day, hhmm(s.startedAt), hhmm(s.finishedAt), durMin(s) ?? '', e.name, (EX[e.slot] || {}).name || '', j + 1, hhmm(x.t),
      csvNum(x.w), e.unit, x.r, x.rir ?? '', s.energy ?? '', csvNum(s.sleep), e.note || '', s.note || '']);
  });
  return toCsv(rows);
}
function weightsCsv(){
  const rows = [['Fecha','Hora','Peso (kg)']];
  weightList().forEach(w => rows.push([w.date, hhmm(w.t), csvNum(w.kg)]));
  return toCsv(rows);
}
function downloadFile(name, text, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type}));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
/* Abre el menú Compartir del celu. Chrome en Android no comparte archivos .json, así que si hace falta va como .txt (adentro es lo mismo). */
async function shareFile(name, text, title = 'Libreta de gimnasio'){
  const files = [new File([text], name, {type: 'application/json'}), new File([text], name.replace(/\.json$/, '.txt'), {type: 'text/plain'})];
  if (navigator.canShare && navigator.share) for (const f of files) {
    let ok = false; try { ok = navigator.canShare({files: [f]}); } catch {}
    if (!ok) continue;
    try { await navigator.share({files: [f], title}); return 'shared'; }
    catch (e) { if (e && e.name === 'AbortError') return 'cancel'; break; }
  }
  downloadFile(name, text, 'application/json'); return 'downloaded';
}
function markExported(){ store.meta.lastExport = Date.now(); persist(); }
const exportName = ext => 'libreta-gym-' + today() + '.' + ext;

const CLAUDE_DAYS = 91;   // unos 3 meses
const claudeSince = () => new Date(Date.now() - CLAUDE_DAYS * 864e5).toLocaleDateString('sv-SE');
/* Resumen liviano para Claude: solo los últimos 3 meses y solo lo que sirve para analizar.
   No sirve para restaurar: para eso está la copia completa. */
function claudeData(){
  const desde = claudeSince();
  return {
    app: 'Libreta de gimnasio',
    tipo: 'Para Claude: últimos 3 meses (no es una copia completa)',
    exportado: isoLocal(Date.now()),
    zona_horaria: Intl.DateTimeFormat().resolvedOptions().timeZone,
    desde, hasta: today(),
    leyenda: 'Entrenamientos: fecha, dia = día del plan (A, B o C), inicio y fin = hora local, min = duración en minutos, energia = de 1 a 5, sueno = horas dormidas la noche anterior, nota. Ejercicios: nombre = el que se hizo de verdad; en_lugar_de = el ejercicio del plan, si se cambió por una alternativa; unidad = unidad del peso (kg c/u = por mancuerna, placas = placas de la polea, kg extra = lastre en dominadas, negativo = asistencia); series = lista de [peso, reps, reps que quedaban en reserva (0 = al fallo, null = no anotado), hora en que se marcó la serie (null en las cargadas antes de la app)]; sin_hacer = series del plan que no se hicieron; nota. peso_corporal = lista de [fecha, kg]. plan = el plan actual con series, rango de reps y descanso.',
    plan: PLAN.map(d => ({dia: d.id, nombre: d.name, ejercicios: d.exercises.map(e => ({ejercicio: e.name, series: e.sets, reps: e.lo + '-' + e.hi, descanso_s: e.rest, ...(e.superset ? {superserie_con: EX[e.superset].name} : {})}))})),
    entrenamientos: doneSessions().filter(x => x.date >= desde).map(x => {
      const o = {fecha: x.date, dia: x.day, inicio: hhmm(x.startedAt) || null, fin: hhmm(x.finishedAt) || null, min: durMin(x), energia: x.energy ?? null, sueno: x.sleep ?? null};
      if ((x.note || '').trim()) o.nota = x.note.trim();
      o.ejercicios = (x.exercises || []).map(e => {
        const done = (e.sets || []).filter(z => z.done), r = {nombre: e.name};
        if (e.slot && e.slot !== e.id && EX[e.slot]) r.en_lugar_de = EX[e.slot].name;
        r.unidad = e.unit;
        r.series = done.map(z => [z.w ?? null, z.r ?? null, z.rir ?? null, z.t ? hhmm(z.t) : null]);
        if ((e.sets || []).length > done.length) r.sin_hacer = e.sets.length - done.length;
        if ((e.note || '').trim()) r.nota = e.note.trim();
        return r;
      });
      return o;
    }),
    peso_corporal: weightList().filter(w => w.date >= desde).map(w => [w.date, w.kg])
  };
}
const agoTxt = ms => { const n = daysBetween(new Date(ms).toLocaleDateString('sv-SE'), today()); return n === 0 ? 'hoy' : n === 1 ? 'ayer' : 'hace ' + n + ' días'; };

function viewBackup(){
  const n = Object.keys(store.sessions).length + Object.keys(store.weights).length;
  const desde = claudeSince();
  const nClaude = doneSessions().filter(x => x.date >= desde).length;
  const le = store.meta.lastExport, lc = store.meta.lastClaude;
  return `<section class="card stack" id="backup">
    <span class="eyebrow">Mandar a Claude</span>
    <p class="small">Un archivo liviano con tus últimos 3 meses: cada serie con peso, reps, reservas y hora, más energía, sueño, notas y peso corporal. Mandáselo a Claude con un <b>"revisá mi libreta"</b>.</p>
    <p class="small muted">${nClaude} entrenamiento${nClaude === 1 ? '' : 's'} desde el ${esc(fmtDate(desde))}.${lc ? ' Último envío: ' + agoTxt(lc) + '.' : ''}</p>
    <button class="btn primary big" data-act="claude" ${nClaude || Object.values(store.weights).some(w => w.date >= desde) ? '' : 'disabled'}>Exportar para Claude</button>
  </section>
  <section class="card stack">
    <span class="eyebrow">Copia completa</span>
    <p class="small">Todo se guarda solamente en este ${isPhone() ? 'celu' : 'dispositivo'}. La copia completa tiene todo tu historial: guardala en Drive o mandátela por WhatsApp, y si cambiás de celu la importás y recuperás todo.</p>
    <p class="small muted">${le ? 'Última copia: ' + agoTxt(le) + '.' : 'Todavía no hiciste ninguna copia.'}</p>
    <div class="row">
      <button class="btn" data-act="share" ${n ? '' : 'disabled'}>Compartir copia</button>
      <button class="btn" data-act="dljson" ${n ? '' : 'disabled'}>Descargar copia</button>
    </div>
    <div class="row">
      <button class="btn" data-act="dlcsv" ${doneSessions().length ? '' : 'disabled'}>Planilla para Excel</button>
      ${Object.keys(store.weights).length ? '<button class="btn" data-act="dlw">Peso corporal (Excel)</button>' : ''}
    </div>
    <div class="row"><button class="btn ghost" data-act="import">Importar una copia…</button></div>
    <input type="file" id="imp-file" accept=".json,.txt,application/json,text/plain" hidden>
  </section>`;
}

/* ============ INSTALAR ============ */
let installEvt = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isPhone = () => /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent) || isIOS();
function viewInstall(){
  if (standalone()) return '';
  const card = body => `<section class="card stack"><span class="eyebrow">Instalar la app</span>${body}</section>`;
  if (installEvt) return card(`<p class="small">Instalala para abrirla desde la pantalla de inicio, a pantalla completa y sin internet.</p><button class="btn primary" data-act="install">Instalar</button>`);
  if (isIOS()) return card(`<p class="small">En Safari tocá <b>Compartir</b> (el cuadrado con la flecha para arriba) y después <b>Agregar a inicio</b>. Así se abre a pantalla completa y anda sin internet.</p>`);
  if (/android/i.test(navigator.userAgent)) return card(`<p class="small">En Chrome tocá el menú <b>⋮</b> y después <b>Instalar app</b> (o <b>Agregar a la pantalla principal</b>). Así se abre a pantalla completa y anda sin internet.</p>`);
  return '';
}
function viewExportNag(){
  const ds = doneSessions(); if (!ds.length) return '';
  const le = store.meta.lastExport;
  const since = le ? daysBetween(new Date(le).toLocaleDateString('sv-SE'), today()) : daysBetween(ds[0].date, today());
  if (since < 30) return '';
  return `<section class="card stack"><span class="eyebrow">Copia de tus datos</span>
    <p class="small">${le ? `Hace ${since} días que no hacés una copia completa.` : 'Todavía no hiciste ninguna copia completa.'} Tus datos están guardados solamente en este ${isPhone() ? 'celu' : 'dispositivo'}: si se pierde o se borra, se pierden.</p>
    <button class="btn" data-act="gobackup">Ir a hacer la copia</button></section>`;
}

function weightStatus(list){
  if (list.length < 2) return {kind:'neutral', title:'Cargá tu peso', text:'Pesate 3 mañanas por semana, en ayunas y después de ir al baño. Con 2 semanas de datos te digo si estás comiendo suficiente.'};
  const lastD = list.at(-1).date;
  const span = daysBetween(list[0].date, lastD);
  if (span < 10) return {kind:'neutral', title:'Juntando datos', text:`Llevás ${span} días de registros. Con 2 semanas ya se ve la tendencia.`};
  const ago = n => new Date(new Date(lastD).getTime() - n*864e5).toISOString().slice(0,10);
  const a = list.filter(x => x.date > ago(7)), b = list.filter(x => x.date > ago(14) && x.date <= ago(7));
  if (!a.length || !b.length) return {kind:'neutral', title:'Faltan pesajes', text:'Necesito al menos un pesaje en cada una de las últimas dos semanas.'};
  const avg = l => l.reduce((s,x) => s + x.kg, 0) / l.length;
  const r = avg(a) - avg(b);
  const t = `${r>=0?'+':''}${fmtN(Math.round(r*100)/100)} kg por semana`;
  if (r < 0.1) return {kind:'bad', title:t, text:'Muy lento. Sumá unas 250 kcal por día: por ejemplo el licuado de leche, banana, avena y maní.'};
  if (r > 0.6) return {kind:'warn', title:t, text:'Más rápido de lo necesario. Sacá unas 150 kcal por día para que sea más músculo y menos grasa.'};
  return {kind:'good', title:t, text:'Vas bien. Mantené lo que estás comiendo.'};
}
function weightChart(list){
  if (list.length < 2) return '';
  const W = 320, H = 140, L = 34, R = 8, T = 10, B = 22;
  const kgs = list.map(x => x.kg); let mn = Math.floor(Math.min(...kgs) - 0.5), mx = Math.ceil(Math.max(...kgs) + 0.5);
  const d0 = list[0].date, span = Math.max(1, daysBetween(d0, list.at(-1).date));
  const X = d => L + daysBetween(d0, d)/span*(W-L-R), Y = k => T + (mx-k)/(mx-mn)*(H-T-B);
  const avg = list.map(p => { const pts = list.filter(q => q.date <= p.date && daysBetween(q.date, p.date) < 7); return [X(p.date), Y(pts.reduce((s,q)=>s+q.kg,0)/pts.length)]; });
  const ticks = [mn, (mn+mx)/2, mx];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso corporal en el tiempo">
    ${ticks.map(t => `<line class="grid" x1="${L}" x2="${W-R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="lbl" x="${L-6}" y="${(Y(t)+3).toFixed(1)}" text-anchor="end">${fmtN(t)}</text>`).join('')}
    <text class="lbl" x="${L}" y="${H-6}">${esc(fmtDate(d0))}</text><text class="lbl" x="${W-R}" y="${H-6}" text-anchor="end">${esc(fmtDate(list.at(-1).date))}</text>
    ${list.map(p => `<circle class="pt" cx="${X(p.date).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}" r="2.5"/>`).join('')}
    <polyline class="avg" points="${avg.map(p => p.map(n=>n.toFixed(1)).join(',')).join(' ')}"/>
  </svg>`;
}
function viewWeight(){
  const list = weightList();
  const st = weightStatus(list);
  return `
  <section class="card stack" id="peso">
    <span class="eyebrow">Peso corporal</span>
    <div class="row" style="align-items:flex-end">
      <div class="field" style="flex:1 1 140px"><label for="w-date">Fecha</label><input id="w-date" type="date" value="${today()}"></div>
      <div class="field" style="flex:1 1 100px"><label for="w-kg">Kilos</label><input id="w-kg" inputmode="decimal" placeholder="60,0"></div>
      <button class="btn primary" data-act="addw" style="flex:0 0 auto">Guardar</button>
    </div>
    <p class="err-msg" id="w-err" hidden></p>
    ${list.length ? `
    <div class="row"><b style="font-family:var(--f-display);font-size:1.4rem">${esc(st.title)}</b><span class="pill ${st.kind}">${st.kind==='good'?'En objetivo':st.kind==='bad'?'Comé más':st.kind==='warn'?'Bajá un poco':'Sin datos suficientes'}</span></div>
    <p class="small">${esc(st.text)}</p>
    ${weightChart(list)}
    <p class="small muted">Objetivo: subir entre 0,25 y 0,5 kg por semana. Los puntos son cada pesaje; la línea es el promedio de 7 días, que es lo que importa.</p>
    <details class="cue"><summary>Registros (${list.length})</summary>
      <div class="wlist" style="margin-top:4px">${list.slice().reverse().map(w => `<div class="w"><span>${esc(fmtDate(w.date))}</span><span><b>${fmtN(w.kg)} kg</b> <button class="x" data-act="delw" data-id="${esc(w.id)}" aria-label="Borrar">✕</button></span></div>`).join('')}</div>
    </details>` : `<p class="small muted">Cuando te peses (en casa o en la farmacia), anotalo acá. Sirve para saber si estás comiendo suficiente.</p>`}
  </section>`;
}

function viewPlan(){
  return `
  <section class="card stack">
    <span class="eyebrow">Cómo progresar</span>
    <ol class="rules small">
      <li><b>Doble progresión.</b> Cada ejercicio tiene un rango (ej. 6–10). Mismo peso en todas las series. Cuando llegás al tope del rango en todas, subís el mínimo de peso y volvés a construir reps desde abajo. La app te avisa.</li>
      <li><b>Cuándo parar cada serie.</b> En las primeras series no vas al límite: parás cuando sentís que podrías hacer 1 o 2 reps más con buena técnica (en los ejercicios chicos, 1). Eso se llama "dejar reps en reserva".</li>
      <li><b>La última serie depende del ejercicio.</b> <b>Al fallo</b> en los chicos (laterales, curl, tríceps, mariposa, isquios, gemelos): hasta que no salga ni una más. <b>Hasta la última rep perfecta</b> en los pesados en máquina (prensa, remo en máquina). <b>Dejando 1 rep</b> en los pesados con peso libre (banca, rumano, búlgara, press de hombros, dominadas). Nunca al fallo en banca sin alguien que te asista. En la columna "Quedaban" anotá cuántas reps más podrías haber hecho (0 si llegaste al fallo).</li>
      <li><b>Técnica fija.</b> Mismo recorrido completo y bajada de 2 segundos siempre. Una rep con rebote o a medias no cuenta.</li>
      <li><b>Straps</b> en remos, pullover y peso muerto rumano. Así trabaja la espalda y no el antebrazo.</li>
      <li><b>Superseries (ej. 6A + 6B).</b> Los dos ejercicios con el mismo número van encadenados: una serie de 6A, enseguida una de 6B sin descansar, descanso, y repetís. Solo bíceps con tríceps, al final. Nunca bíceps antes de espalda.</li>
      <li><b>Descansos completos</b> en los pesados (2–3 min). La app te pone el reloj al marcar cada serie.</li>
      <li><b>Abdominales al final</b> del día B, no como calentamiento.</li>
      <li><b>Descarga.</b> Cada 6–8 semanas, o si te estancás en varios ejercicios a la vez y estás cansado: una semana con 2 series por ejercicio parando cuando sientas que podrías hacer 3 reps más.</li>
      <li><b>Rotación, no días fijos.</b> Hacé A → B → C → A… Si faltás un día, seguís con el que sigue. Ideal: martes A, jueves B, viernes C (vóley lunes y miércoles).</li>
    </ol>
  </section>
  ${PLAN.map(d => `
  <section class="card stack">
    <div class="dayhead"><span class="dayletter">${d.id}</span><h2>${esc(d.name)}</h2><span class="small muted">${esc(d.when)}</span></div>
    <table class="ptable"><tbody>
      ${(() => { const sl = d.exercises.map(x => x.id), lb = labels(sl); return d.exercises.map((e, i) => `<tr><td><b>${lb[i]}.</b> ${esc(e.name)}${ssTag(sl, lb, i)}<span class="plast">Última serie: ${EX[e.id].lastSet}</span></td><td class="r">${e.sets} × ${e.lo}–${e.hi}<br><span class="small">${e.rest?restTxt(e.rest):'sin descanso'}</span></td></tr>`).join(''); })()}
    </tbody></table>
  </section>`).join('')}
  <section class="card stack">
    <span class="eyebrow">Comida y descanso</span>
    <div class="kv">
      <b>~2.900</b><span>kcal por día (estimado: se ajusta según cómo suban tus pesos en el gimnasio)</span>
      <b>110–130 g</b><span>de proteína por día: una porción grande en cada comida</span>
      <b>5</b><span>comidas: tus 4 de siempre más un licuado</span>
      <b>8 h</b><span>de sueño cuando puedas</span>
    </div>
    <p class="small"><b>Licuado de ejemplo (~600 kcal, ~25 g de proteína):</b> 400 ml de leche, 1 banana, 40 g de avena y una cucharada de pasta de maní.</p>
    <p class="small muted">Creatina monohidrato 3–5 g por día es opcional, segura y efectiva. No hace falta cargarla.</p>
  </section>
  ${viewAvisos()}
  <p class="small muted" style="text-align:center">Fotos de los ejercicios: free-exercise-db, de dominio público.</p>`;
}

/* ============ DESCANSO ============ */
const rest = {end:0, iv:null, label:'', body:''};
let wakeLock = null;
const avisos = () => Object.assign({sonido: true, vibrar: true, notif: true}, store.meta.avisos);
const notifOK = () => 'Notification' in window && 'serviceWorker' in navigator;
const notifOn = () => notifOK() && Notification.permission === 'granted' && avisos().notif;

/* Le pasa al service worker la hora en que termina el descanso, para que te avise
   aunque la app quede de fondo o el celu se bloquee. end 0 = cancelar. */
function restToSW(){
  if (!('serviceWorker' in navigator)) return;
  const msg = notifOn() && rest.end ? {type: 'descanso', end: rest.end, title: 'Terminó el descanso', body: rest.body} : {type: 'descanso', end: 0};
  navigator.serviceWorker.ready.then(r => r.active && r.active.postMessage(msg)).catch(() => {});
}
function closeRestNotif(){
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.ready.then(r => r.getNotifications({tag: 'descanso'})).then(ns => ns.forEach(n => n.close())).catch(() => {});
}

/* Pitido: el navegador solo deja sonar si antes tocaste la pantalla, así que se prepara al marcar la serie */
let actx = null, actxT;
function audioUnlock(){
  try {
    if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); actx.suspend(); }
  } catch { actx = null; }
}
function beep(){
  audioUnlock(); if (!actx) return;
  actx.resume();
  const t0 = actx.currentTime + 0.06;
  [[0, 1175, .16], [.25, 1175, .16], [.5, 1568, .55]].forEach(([d, f, len]) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0 + d);
    g.gain.exponentialRampToValueAtTime(0.8, t0 + d + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + len);
    o.connect(g); g.connect(actx.destination);
    o.start(t0 + d); o.stop(t0 + d + len + 0.05);
  });
  clearTimeout(actxT); actxT = setTimeout(() => { try { actx.suspend(); } catch {} }, 1800);   // no dejar el audio abierto gastando batería
}
function restAlarm(){
  const a = avisos();
  if (a.vibrar) { try { navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400]); } catch {} }
  if (a.sonido && (document.visibilityState === 'visible' || !notifOn())) beep();
}

function startRest(sec, label, body){
  rest.end = Date.now() + sec*1000; rest.label = label; rest.body = body || '';
  $('#restbar').hidden = false; $('#restbar').classList.remove('over');
  clearInterval(rest.iv); rest.iv = setInterval(tickRest, 250); tickRest();
  audioUnlock(); restToSW();
}
function tickRest(){
  const left = (rest.end - Date.now())/1000;
  $('#rest-t').textContent = mmss(left);
  if (left <= 0) {
    if (!$('#restbar').classList.contains('over')) {
      $('#restbar').classList.add('over');
      if (left > -3) restAlarm();   // si volvés a la app mucho después, ya te avisó la notificación
    }
    $('#rest-l').textContent = 'A la siguiente serie' + (rest.label ? ': ' + rest.label : '');
    if (left < -60) stopRest(true);
  } else $('#rest-l').textContent = 'Descanso' + (rest.label ? ' · sigue ' + rest.label : '');
}
/* keepNotif: al esconder la barra sola después de un minuto, la notificación queda */
function stopRest(keepNotif){
  const was = rest.end; clearInterval(rest.iv); rest.end = 0; $('#restbar').hidden = true;
  if (was && keepNotif !== true) restToSW();
}
$('#rest-plus').onclick = () => { rest.end = Math.max(rest.end, Date.now()) + 30000; $('#restbar').classList.remove('over'); tickRest(); restToSW(); };
$('#rest-skip').onclick = () => stopRest();
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') closeRestNotif(); });

function notifAsk(){
  if (!notifOK() || Notification.permission !== 'default' || !avisos().notif) return '';
  return `<button class="btn" data-act="notif-on">🔔 Avisarme cuando termine el descanso</button>`;
}
function viewAvisos(){
  const a = avisos();
  const yn = k => `<div class="chips"><button class="chip" data-act="av" data-k="${k}" data-v="1" aria-pressed="${a[k]}">Sí</button><button class="chip" data-act="av" data-k="${k}" data-v="0" aria-pressed="${!a[k]}">No</button></div>`;
  let notif;
  if (!notifOK()) notif = `<p class="small muted">${isIOS() && !standalone() ? 'En iPhone las notificaciones andan solo con la app instalada en la pantalla de inicio.' : 'Este navegador no permite notificaciones.'}</p>`;
  else if (Notification.permission === 'default') notif = `<button class="btn" data-act="notif-on">Activar</button>`;
  else if (Notification.permission === 'denied') notif = `<p class="small muted">Están bloqueadas. Para activarlas, mantené apretado el ícono de la app, tocá <b>Información de la app</b> y después <b>Notificaciones</b>.</p>`;
  else notif = yn('notif');
  return `<section class="card stack" id="avisos">
    <span class="eyebrow">Aviso al terminar el descanso</span>
    <p class="small">Con la app en pantalla suena y vibra. Si la dejás de fondo o bloqueás el celu, te llega una notificación.</p>
    <div class="avrow"><span>Notificación</span>${notif}</div>
    <div class="avrow"><span>Sonido</span>${yn('sonido')}</div>
    <div class="avrow"><span>Vibración</span>${yn('vibrar')}</div>
    <button class="btn" data-act="av-test">Probar: avisar en 10 segundos</button>
  </section>`;
}
async function keepAwake(){ try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (cur && document.visibilityState === 'visible') keepAwake(); });

let toastT;
function toast(t){ const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2600); }

/* ============ ACCIONES ============ */
function startSession(dayId){
  const d = dayOf(dayId);
  cur = { id: 's-' + today() + '-' + rnd(), date: today(), day: d.id, status:'en_curso', startedAt: Date.now(), energy:null, sleep:null, note:'',
    exercises: d.exercises.map(e => { const sg = suggest(e.id); return { slot:e.id, id:e.id, name:e.name, unit:e.unit,
      w: sg.w, sets: Array.from({length:e.sets}, () => ({w: sg.w, r:null, rir:null, done:false})), note:'' }; }) };
  pickDay = null; saveCurNow(); keepAwake(); render(); window.scrollTo(0,0);
}
const armed = new Map();
function arm(btn, key, label){
  if (armed.get(key)) return true;
  const orig = btn.textContent; btn.textContent = label; btn.classList.add('armed');
  armed.set(key, true);
  setTimeout(() => { armed.delete(key); if (btn.isConnected) { btn.textContent = orig; btn.classList.remove('armed'); } }, 4000);
  return false;
}

document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-tab],[data-act]'); if (!t) return;
  if (t.dataset.tab) { tab = t.dataset.tab; render(); window.scrollTo(0,0); return; }
  const act = t.dataset.act;
  if (act === 'pick') { pickDay = t.dataset.day; render(); }
  else if (act === 'start') startSession(t.dataset.day);
  else if (act === 'tick') {
    const i = +t.dataset.i, j = +t.dataset.s, e = cur.exercises[i], s = e.sets[j];
    if (!s.done && !(s.r > 0)) { const inp = document.querySelector(`input[data-i="${i}"][data-s="${j}"][data-f="r"]`); inp.classList.add('invalid'); inp.focus(); return; }
    s.done = !s.done;
    if (s.done) s.t = Date.now(); else delete s.t;   // hora en que se marcó la serie
    if (s.done) {
      if (e.w !== undefined) s.w = e.w;
      const slot = EX[e.slot];
      const nextEx = (j === e.sets.length - 1) ? cur.exercises[i+1] : null;
      const slots = cur.exercises.map(x => x.slot), lb = labels(slots), ss = ssInfo(slots, i);
      if (ss && ss.role === 'A') { stopRest(); toast(`Sin descanso: pasá a ${lb[ss.p]} · ${cur.exercises[ss.p].name}`); }
      else {
        const back = ss && ss.role === 'B' && cur.exercises[ss.p].sets.some(x => !x.done);
        const lastOfEx = j === e.sets.length - 1;
        const label = back ? lb[ss.p] + ' · ' + cur.exercises[ss.p].name : nextEx ? lb[i+1] + ' · ' + nextEx.name : lastOfEx ? 'lo que te quedó' : 'serie ' + (j+2);
        const body = back ? `Volvé a ${lb[ss.p]} · ${cur.exercises[ss.p].name}` : nextEx ? `Seguí con ${lb[i+1]} · ${nextEx.name}` : lastOfEx ? 'Seguí con lo que te quedó pendiente' : `Serie ${j+2} de ${e.sets.length} · ${e.name}`;
        if (cur.exercises.every(x => x.sets.every(z => z.done))) stopRest();   // terminaste todo: no hace falta descanso
        else if (slot.rest > 0) startRest(slot.rest, label, body);
      }
    }
    saveCurNow(); render();
  }
  else if (act === 'addset') { const e = cur.exercises[+t.dataset.i]; const l = e.sets.at(-1); e.sets.push({w: e.w !== undefined ? e.w : (l ? l.w : null), r:null, rir:null, done:false}); saveCurNow(); render(); }
  else if (act === 'energy') { cur.energy = +t.dataset.v; saveCurSoon(); render(); }
  else if (act === 'finish') {
    const n = cur.exercises.reduce((a,e) => a + e.sets.filter(s => s.done).length, 0);
    const err = $('#finish-err');
    if (!n) { err.textContent = 'Marcá con ✓ al menos una serie antes de guardar.'; err.hidden = false; return; }
    cur.status = 'hecho'; cur.finishedAt = Date.now();
    const d = cur.day; write('sessions', cur.id, cur); cur = null; stopRest();
    try { wakeLock && wakeLock.release(); } catch {}
    toast('Entrenamiento guardado. Próximo: día ' + nextDayId()); render(); window.scrollTo(0,0);
  }
  else if (act === 'discard') { if (!arm(t, 'discard', 'Tocá de nuevo para descartar')) return; write('sessions', cur.id, null); cur = null; stopRest(); render(); window.scrollTo(0,0); }
  else if (act === 'delsess') { if (!arm(t, 'del-'+t.dataset.id, 'Tocá de nuevo para borrar')) return; write('sessions', t.dataset.id, null); render(); }
  else if (act === 'addw') {
    const kg = num($('#w-kg').value), date = $('#w-date').value || today(), err = $('#w-err');
    if (!kg || kg < 30 || kg > 200) { err.textContent = 'Escribí tu peso en kilos, por ejemplo 60,4.'; err.hidden = false; return; }
    write('weights', date, {date, kg, t: Date.now()}); toast('Peso guardado'); render();
  }
  else if (act === 'notif-on') {
    Notification.requestPermission().then(p => {
      store.meta.avisos = {...avisos(), notif: true}; persist();
      toast(p === 'granted' ? 'Listo: te aviso cuando termine el descanso' : 'No se activaron las notificaciones');
      if (p === 'granted') restToSW();
      render();
    });
  }
  else if (act === 'av') { store.meta.avisos = {...avisos(), [t.dataset.k]: t.dataset.v === '1'}; persist(); if (t.dataset.k === 'notif') restToSW(); render(); }
  else if (act === 'av-test') {
    startRest(10, '', 'Así te va a llegar el aviso cuando termine cada descanso.');
    toast(notifOn() ? 'Bloqueá el celu o pasá a otra app: en 10 s te avisa' : 'En 10 s suena y vibra');
  }
  else if (act === 'claude') {
    if (cur) saveCurNow();
    const name = 'libreta-gym-para-claude-' + today() + '.json';
    shareFile(name, JSON.stringify(claudeData()), 'Libreta de gimnasio para Claude').then(r => {
      if (r === 'cancel') return;
      store.meta.lastClaude = Date.now(); persist(); render();
      toast(r === 'shared' ? 'Listo, mandáselo a Claude' : 'Archivo descargado: ' + name);
    });
  }
  else if (act === 'share') {
    if (cur) saveCurNow();
    shareFile(exportName('json'), JSON.stringify(exportData(), null, 1)).then(r => {
      if (r === 'cancel') return;
      markExported(); render();
      toast(r === 'shared' ? 'Listo, datos exportados' : 'Archivo descargado: ' + exportName('json'));
    });
  }
  else if (act === 'dljson') { if (cur) saveCurNow(); downloadFile(exportName('json'), JSON.stringify(exportData(), null, 1), 'application/json'); markExported(); render(); toast('Archivo descargado: ' + exportName('json')); }
  else if (act === 'dlcsv') downloadFile('libreta-gym-series-' + today() + '.csv', sessionsCsv(), 'text/csv');
  else if (act === 'dlw') downloadFile('libreta-gym-peso-' + today() + '.csv', weightsCsv(), 'text/csv');
  else if (act === 'import') { const f = $('#imp-file'); f.value = ''; f.click(); }
  else if (act === 'install') { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; render(); }); }
  else if (act === 'gobackup') { tab = 'progreso'; render(); const b = $('#backup'); if (b) b.scrollIntoView({block:'start'}); }
  else if (act === 'delw') { if (!arm(t, 'w-'+t.dataset.id, 'Borrar')) return; write('weights', t.dataset.id, null); render(); }
});
document.addEventListener('input', ev => {
  const t = ev.target; if (!cur) return;
  if (t.dataset.sf) { cur[t.dataset.sf] = t.dataset.sf === 'sleep' ? num(t.value) : t.value; saveCurSoon(); return; }
  if (!t.dataset.f || t.dataset.act) return;
  const e = cur.exercises[+t.dataset.i]; if (!e) return;
  if (t.dataset.f === 'note') { e.note = t.value; saveCurSoon(); return; }
  if (t.dataset.f === 'ew') { e.w = num(t.value); e.sets.forEach(s => { if (!s.done) s.w = e.w; }); saveCurSoon(); return; }
  const s = e.sets[+t.dataset.s];
  if (t.dataset.f === 'w') s.w = num(t.value);
  else if (t.dataset.f === 'r') { s.r = num(t.value); t.classList.remove('invalid'); }
  else if (t.dataset.f === 'rir') s.rir = t.value === '' ? null : +t.value;
  saveCurSoon();
});
document.addEventListener('change', async ev => {
  if (ev.target.id !== 'imp-file') return;
  const f = ev.target.files && ev.target.files[0]; if (!f) return;
  try {
    const r = importData(JSON.parse(await f.text()));
    resumeIfAny(); render();
    toast(r.nS || r.nW ? `Importado: ${r.nS} entrenamiento${r.nS === 1 ? '' : 's'} y ${r.nW} pesaje${r.nW === 1 ? '' : 's'}` : 'El archivo no tenía entrenamientos ni pesajes');
  } catch (e) { toast('Ese archivo no es una copia de la libreta'); }
});
document.addEventListener('change', ev => {
  const t = ev.target; if (t.dataset.act !== 'swap' || !cur) return;
  const e = cur.exercises[+t.dataset.i]; const nx = EX[t.value]; if (!nx || nx.id === e.id) return;
  const sg = suggest(nx.id);
  e.id = nx.id; e.name = nx.name; e.unit = nx.unit;
  e.w = sg.w; e.sets.forEach(s => { if (!s.done) s.w = sg.w; });
  saveCurNow(); render();
});

document.addEventListener('toggle', ev => { if (ev.target.id === 'hist') histOpen = ev.target.open; }, true);

/* ============ ARRANQUE ============ */
function resumeIfAny(){
  if (cur) return;
  const open = Object.entries(store.sessions).map(([id,s]) => ({...s, id})).filter(s => s.status === 'en_curso').sort((a,b) => (b.startedAt||0) - (a.startedAt||0))[0];
  if (open) cur = JSON.parse(JSON.stringify(open));
}
resumeIfAny(); render(); setSync('ok');
if (cur) keepAwake();

/* Pedirle al navegador que no borre estos datos aunque le falte espacio */
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}

/* Instalar la app (Android/Chrome avisa con este evento; iPhone se instala desde Compartir) */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (!cur) render(); });
addEventListener('appinstalled', () => { installEvt = null; toast('App instalada. Ya la podés abrir desde la pantalla de inicio.'); if (!cur) render(); });

/* Funcionar sin conexión */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
