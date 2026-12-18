
const PROXY='https://cool-meadow-3b33.wankun-petshop.workers.dev';
const VERDE='#2d6a4f',VERDE_CL='#74c69d',AZUL='#457b9d';
const ZONAS_LOCAL=['pilar','del viso','escobar','maschwitz','maschwitz p','maschwitz privado','maschwits','maschwits privado','maschwitch','maschwitz priivado','benavidez','tigre','nordelta','villanueva','tortuguitas','manuel alberti','pilara','pilar del este','la montura','recodo','el recodo','roble joven','highlands','altos del barranco','las liebres','ayres','azurra','puertos','galapagos','caamaño','pacheco','bermudas','olivos gold','olivos golf','la lomada','canton','el canton','de vicenzo','sausalito','smo','santa maria','san matias','mapuche','martin dale','haras de santa maria','sheraton','sheraton pilar','grand bourg','gran bourg','argentino golf'];
function esLocal(l){return ZONAS_LOCAL.includes((l||'').trim().toLowerCase());}
function fmt(n){return '$'+(n/1e6).toFixed(1)+'M';}

// ── Normalización de marcas y zonas (evita duplicados tipo "Pro plan" / "Pro Plan") ──
const MARCAS_CANON=['Balanced','Club Performance','Eukanuba','Excellent','Fawna','Mon Ami','Nutrique','Old Prince','Optimus','Pro Plan','Prof Vet','Royal Canin','Unik','Vital Can','Golocan','Dog Selection','Cristal Cat','Fit','Bio','Cidar','Roa'];
const MARCAS_ALIAS={'royal':'Royal Canin','rc':'Royal Canin','euka':'Eukanuba','unilk':'Unik','balance':'Balanced','proplan':'Pro Plan','pp':'Pro Plan','oldprince':'Old Prince','monami':'Mon Ami','profvet':'Prof Vet','clubperformance':'Club Performance','vitalcantherapy':'Vital Can','vitalcan':'Vital Can','rpuppies':'Royal Canin'};
const _MARCA_IDX={};MARCAS_CANON.forEach(m=>{_MARCA_IDX[m.toLowerCase().replace(/[^a-z0-9]/g,'')]=m;});
function normMarca(m){
  const k=(m||'').toString().normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
  if(!k||k==='vacia')return'Sin marca';
  return _MARCA_IDX[k]||MARCAS_ALIAS[k]||'Sin marca';
}
const LOC_ALIAS={'recodo':'el recodo','maschwitz p':'maschwitz','maschwitz privado':'maschwitz','maschwits':'maschwitz','maschwits privado':'maschwitz','maschwitch':'maschwitz','maschwitz priivado':'maschwitz','olivos gold':'olivos golf','canton':'el canton','capital federal':'caba','c.a.b.a':'caba','gran bourg':'grand bourg','sheraton pilar':'sheraton'};
function normLoc(l){let k=(l||'').toString().trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');k=LOC_ALIAS[k]||k;return k;}
function zonaGrupo(l){const k=normLoc(l);if(!k)return'Sin dato';if(k==='caba'||k.includes('caba')||k.includes('capital'))return'CABA';if(esLocal(k)||esLocal((l||'').trim().toLowerCase()))return'Local 15 km';return'Resto GBA';}
function capWords(s){return(s||'').split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}

// ── Nombre del mes actual dinámico ──────────────────────────────────────────
const MESES_NOM_ES=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const MESES_LARGO=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const _hoyInit=new Date();
const MES_ACTUAL_IDX=_hoyInit.getMonth();   // 0-based
const ANIO_ACTUAL=_hoyInit.getFullYear();
const MES_ACTUAL_KEY=ANIO_ACTUAL+'-'+(MES_ACTUAL_IDX+1).toString().padStart(2,'0');

// Actualizar label dinámico en el HTML
document.getElementById('m-mes-label').textContent=MESES_LARGO[MES_ACTUAL_IDX]+' '+ANIO_ACTUAL;

// ── Datos de respaldo (sin hardcodear mayo como último) ──────────────────────
// Se usan solo mientras carga el live. Incluye Jun con 0 para que el panel
// no muestre mayo como mes "actual".
let MESES_LIVE=['Sep','Oct','Nov','Dic','Ene','Feb','Mar','Abr','May','Jun'];
let KG_LIVE=[],KEYS_LIVE=[];
let FAC_LIVE=   [4351700,7950760,8804030,9844900,9661745,11334800,16575600,19314000,19700000,0];

function irA(p){
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));
  const el=document.getElementById('page-'+p);
  if(el)el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(x=>{if(x.getAttribute('onclick')&&x.getAttribute('onclick').includes("'"+p+"'"))x.classList.add('active');});
  if(p==='stock'){setTimeout(function(){skvLoad();},50);}
  const t={'inicio':'Inicio','ventas':'Ventas','financiero':'Financiero','vete':'Vete','clientes':'Clientes','recompras':'Recompras','migracion':'Migración','inactivos':'Migrados que dejaron de comprar','analisis':'Análisis de clientes','cruceids':'Clientes sin teléfono','resenas':'Reseñas','envios':'Envíos','ruta':'Hoja de ruta','marketing':'Agente Marketing','sorteo':'Sorteo Mundial','roadmap':'Roadmap','precios':'Precios','stock':'Control de Stock','finano':'Campaña Fin de Año'};
  document.getElementById('page-title').textContent=t[p]||p;
  if(p==='ventas'){renderMensualKg();renderPeq('zonas-bars',ZONAS_DATA,VERDE);renderPeq('marcas-bars',MARCAS_DATA,AZUL);}
  if(p==='resenas'){resenasCargarHistorial();}
  if(p==='ruta'){hrInit();}
  if(p==='precios'){prInit();}
  if(p==='financiero'){if(!FIN_DATA)finCargar();}
  if(p==='vete'){if(!VETE_DATA)veteCargar();}
  if(p==='inactivos'){inCargar();}
  if(p==='cruceids'){crInit();}
}

document.getElementById('fecha-hoy').textContent=new Date().toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function parseFecha(s){
  if(!s)return null;
  s=s.toString().trim();
  // ISO: yyyy-mm-dd o yyyy/mm/dd
  const miso=s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if(miso)return new Date(parseInt(miso[1]),parseInt(miso[2])-1,parseInt(miso[3]));
  // d/m/yy o d-m-yy
  const m=s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if(m){let y=parseInt(m[3]);if(y<100)y+=2000;return new Date(y,parseInt(m[2])-1,parseInt(m[1]));}
  const meses={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11,ene:0,abr:3,ago:7,set:8,dic:11};
  const m2=s.match(/^(\d{1,2})[\/\-](\w+)[\/\-](\d{2,4})$/i);
  if(m2){const mes=meses[m2[2].toLowerCase().substring(0,3)];let y=parseInt(m2[3]);if(y<100)y+=2000;if(mes!==undefined)return new Date(y,mes,parseInt(m2[1]));}
  return null;
}

// Mediana en vez de promedio: si un cliente tuvo un bache aislado (dejo de comprarnos un tiempo y volvio),
// ese intervalo larguisimo no debe arrastrar hacia arriba la frecuencia estimada de recompra real.
function mediana(arr){
  if(!arr.length)return null;
  const s=[...arr].sort((a,b)=>a-b);
  const mid=Math.floor(s.length/2);
  return s.length%2!==0?s[mid]:Math.round((s[mid-1]+s[mid])/2);
}

// Periodo de recompra a partir de fechas de compra ordenadas ascendente. Cascada (2/12) para que
// un mes salteado no distorsione el periodo calculado -> se aplica en orden, no se promedia:
// 1) muestra minima: con menos de 5 compras no hay periodo propio confiable, queda para el
//    chequeo manual de respaldo (25+ dias) en vez de inventar una frecuencia poco solida.
// 2) exclusion de outliers: un intervalo que sea 2x o mas la mediana de referencia (ej. el mes
//    salteado) se descarta antes de calcular, no entra ni como dato "raro pero valido".
// 3) ventana de compras recientes: se toman los ultimos intervalos ya limpios de outliers, para
//    no quedar anclado para siempre a un bache viejo pero si reflejar un cambio de ritmo real.
// 4) mediana final sobre ese set ya filtrado y acotado.
function calcularFrecuencia(fechas){
  if(!fechas||fechas.length<5)return null;
  const diffs=[];
  for(let i=1;i<fechas.length;i++){const d=Math.floor((fechas[i]-fechas[i-1])/(1000*60*60*24));if(d>0&&d<200)diffs.push(d);}
  if(diffs.length<4)return null;
  const medRef=mediana(diffs);
  const limpios=diffs.filter(d=>d<=medRef*2);
  if(!limpios.length)return null;
  const ventana=limpios.slice(-6);
  return mediana(ventana);
}

function getCol(r,...keys){
  for(const k of keys){
    if(r[k]!==undefined&&r[k]!==null&&r[k]!=='')return r[k];
    const trimmed=Object.keys(r).find(rk=>rk.trim().toLowerCase()===k.toLowerCase());
    if(trimmed&&r[trimmed]!==undefined&&r[trimmed]!==null&&r[trimmed]!=='')return r[trimmed];
  }
  return '';
}
function parseFac(v){
  if(!v)return 0;
  if(typeof v==='number')return v;
  let s=v.toString().replace(/["']/g,'').replace(/\$/g,'').replace(/\s/g,'').trim();
  if(!s)return 0;
  // Formato argentino: 74.700,00 → tiene punto Y coma
  if(s.includes(',')&&s.includes('.')){s=s.replace(/\./g,'').replace(',','.');}
  // Solo coma como decimal: 74700,00
  else if(s.includes(',')&&!s.includes('.')){s=s.replace(',','.');}
  s=s.replace(/[^0-9.]/g,'');
  return parseFloat(s)||0;
}

async function fetchCSV(sheet){
  const r=await fetch(PROXY+'/?sheet='+encodeURIComponent(sheet));
  if(!r.ok)throw new Error('Error leyendo '+sheet);
  return parseCSV(await r.text());
}

function parseCSV(text){
  const lines=text.trim().split('\n');
  let hi=0;
  for(let i=0;i<Math.min(lines.length,15);i++){if(lines[i].split(',').filter(c=>c.trim()).length>2){hi=i;break;}}
  const headers=lines[hi].split(',').map(c=>c.replace(/^"|"$/g,'').trim());
  const rows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=[];let cur='',inQ=false;
    for(const ch of lines[i]){if(ch==='"')inQ=!inQ;else if(ch===','&&!inQ){vals.push(cur.trim());cur='';}else cur+=ch;}
    vals.push(cur.trim());
    const obj={};headers.forEach((h,idx)=>{obj[h]=vals[idx]||'';});
    // Acceso posicional por si el encabezado de una columna no coincide textualmente con lo que
    // busca el codigo (tilde, mayuscula, nombre distinto). _col0=A, _col1=B, ... _col10=K, etc.
    vals.forEach((v,idx)=>{obj['_col'+idx]=v||'';});
    rows.push(obj);
  }
  return rows;
}

