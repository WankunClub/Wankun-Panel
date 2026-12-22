// ── REACTIVACIÓN — OCTUBRE 2026 ──────────────────────────────────────────────
// Clientes que compraron en octubre 2026 y no volvieron a comprar (sin compras
// en noviembre ni diciembre al momento de armar esta tanda). Identificados por
// teléfono. Campaña "El Duque nota tu ausencia".
// Los datos de clientes (nombre/teléfono) viven SOLO en el Google Sheet, pestaña
// "Reactivacion Oct 2026" — nunca en este repo, que es público.
const REACT_OCT_SHEET='Reactivacion Oct 2026';
const REACT_OCT_KEY='wankun_reactivacion_oct2026_v1';
const REACT_OCT_MSG_DEFAULT='Hola {nombre}, ¿cómo anda tu perrito? Hace un tiempito que no sabemos nada y queríamos saber cómo están. Si necesitás que te volvamos a acercar el alimento, avisanos y lo coordinamos como siempre.';

let reactOctData=[];

async function reactOctCargar(){
  const st=document.getElementById('react-oct-status');
  if(st){st.className='conn-status conn-loading';st.textContent='Cargando...';}
  try{
    const rows=await fetchCSV(REACT_OCT_SHEET);
    reactOctData=rows.map(function(r){
      return{
        tel:(r['Telefono']||r['_col0']||'').toString().replace(/\D/g,''),
        nombre:(r['Nombre']||r['_col1']||'').trim(),
        fecha:(r['Fecha']||r['_col2']||'').trim(),
        producto:(r['Producto']||r['_col3']||'').trim()
      };
    }).filter(function(c){return c.tel&&c.nombre;});
    if(st){st.className='conn-status conn-ok';st.textContent=reactOctData.length+' clientes cargados';}
    reactOctRender();
  }catch(e){
    if(st){st.className='conn-status conn-err';st.textContent='Error: '+e.message;}
    console.error(e);
  }
}

function reactOctGetEstado(){
  try{return JSON.parse(localStorage.getItem(REACT_OCT_KEY)||'{}');}catch(e){return{};}
}
function reactOctSetEstado(estado){
  localStorage.setItem(REACT_OCT_KEY,JSON.stringify(estado));
}
function reactOctWaLink(tel,nombre){
  const num=tel.toString().replace(/\D/g,'');
  const full=num.startsWith('54')?num:'54'+num;
  const primer=(nombre||'').split(' ')[0];
  const msg=REACT_OCT_MSG_DEFAULT.replace('{nombre}',primer);
  return 'https://wa.me/'+full+'?text='+encodeURIComponent(msg);
}
function reactOctToggle(tel){
  const estado=reactOctGetEstado();
  if(estado[tel])delete estado[tel];
  else estado[tel]={avisado:true,fecha:new Date().toISOString()};
  reactOctSetEstado(estado);
  reactOctRender();
}
function reactOctMarcarAvisado(tel){
  const estado=reactOctGetEstado();
  if(!estado[tel]){estado[tel]={avisado:true,fecha:new Date().toISOString()};reactOctSetEstado(estado);reactOctRender();}
}
function reactOctFiltrar(){reactOctRender();}
function reactOctRender(){
  const estado=reactOctGetEstado();
  const filtro=(document.getElementById('react-oct-filtro')||{}).value||'pendiente';
  let lista=reactOctData.slice().sort(function(a,b){
    const da=a.fecha.split('/').reverse().join(''), db=b.fecha.split('/').reverse().join('');
    return da.localeCompare(db);
  });
  if(filtro==='pendiente')lista=lista.filter(function(c){return !estado[c.tel];});
  else if(filtro==='avisado')lista=lista.filter(function(c){return estado[c.tel];});

  const total=reactOctData.length;
  const avisados=reactOctData.filter(function(c){return estado[c.tel];}).length;
  const elCount=document.getElementById('react-oct-count');
  if(elCount)elCount.textContent=avisados+' / '+total+' contactados';

  const tb=document.getElementById('react-oct-table');
  if(!tb)return;
  if(!reactOctData.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">Tocá "Cargar" para traer la lista del Sheet</div>';return;}
  if(!lista.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">Sin clientes en este filtro</div>';return;}
  tb.innerHTML=lista.map(function(c){
    const marcado=!!estado[c.tel];
    const wa='<a class="wa-link" href="'+reactOctWaLink(c.tel,c.nombre)+'" target="_blank" onclick="reactOctMarcarAvisado(\''+c.tel+'\')">WA</a>';
    return '<div class="table-row" style="grid-template-columns:1fr 70px 110px 1fr 70px 70px">'
      +'<span style="font-weight:500">'+c.nombre+'</span>'
      +'<span style="text-align:center;font-size:12px">'+c.fecha+'</span>'
      +'<span style="font-size:12px;color:var(--gris-dark)">'+c.tel+'</span>'
      +'<span style="font-size:11px;color:var(--gris-dark)">'+c.producto+'</span>'
      +wa
      +'<span style="text-align:center"><input type="checkbox" '+(marcado?'checked':'')+' onchange="reactOctToggle(\''+c.tel+'\')" style="width:18px;height:18px;cursor:pointer"></span>'
      +'</div>';
  }).join('');
}
