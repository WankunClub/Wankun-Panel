// ── CAMPAÑA FIN DE AÑO ────────────────────────────────────────────────────────
// Lista de TODOS los clientes que compraron al menos una vez por el canal directo
// (hoja Ventas), ordenados de mayor a menor cantidad de compras, con boton de WA
// para mandar el mensaje de fin de año.
// Corte 16/6/2026: desde esa fecha el telefono es el ID inequivoco del cliente
// (antes, sin telefono confiable, agrupar por nombre genera falsos duplicados/fusiones
// -- mismo criterio que Analisis clientes). Por eso solo se cuentan compras con
// fecha >= 16/6/2026 Y con telefono valido; lo de antes no entra en el conteo.
let cfaTodos=[];
const CFA_ENVIADO_KEY='wankun_cfa_enviado_finano2026';
const CFA_CORTE=new Date(2026,5,16); // 16/6/2026

async function cfaCargar(){
  const st=document.getElementById('cfa-status');
  st.className='conn-status conn-loading';st.textContent='Cargando...';
  try{
    const rows=await fetchCSV('Ventas');
    const normTel=t=>(t||'').toString().replace(/\D/g,'');
    const hist={};
    rows.forEach(r=>{
      const nom=(r['CLIENTE']||r['Cliente']||'').trim();
      if(!nom)return;
      const f=parseFecha(r['FECHA']||r['Fecha']||'');
      if(!f||isNaN(f)||f<CFA_CORTE)return; // solo desde el corte del telefono como ID
      const telHeader=getCol(r,'TELEFONO','Teléfono','TELÉFONO','Telefono','telefono','Cel','Celular');
      const telColK=(r['_col10']||'').toString();
      const telRaw=(telHeader||(/\d{6,}/.test(telColK)?telColK:'')).toString().trim();
      const telN=normTel(telRaw);
      if(!telN||telN.length<8)return; // sin telefono valido no hay ID confiable -> no entra
      const key='T:'+telN;
      if(!hist[key])hist[key]={nombre:nom,telefono:telRaw,localidad:'',nCompras:0};
      if(!hist[key].localidad&&(r['Barrio/Localidad']||r['Localidad']))hist[key].localidad=r['Barrio/Localidad']||r['Localidad'];
      hist[key].nCompras++;
    });
    cfaTodos=Object.values(hist);
    cfaTodos.sort((a,b)=>b.nCompras-a.nCompras);
    st.className='conn-status conn-ok';st.textContent=cfaTodos.length+' clientes';
    document.getElementById('cfa-panel').style.display='block';
    cfaFiltrar();
  }catch(e){st.className='conn-status conn-err';st.textContent='Error: '+e.message;console.error(e);}
}

function cfaEnviadoStore(){try{return JSON.parse(localStorage.getItem(CFA_ENVIADO_KEY)||'{}');}catch(e){return{};}}
function cfaClave(c){return c.telefono?('T:'+c.telefono.replace(/\D/g,'')):('N:'+c.nombre.toLowerCase());}

function cfaFiltrar(){
  const min=parseInt(document.getElementById('cfa-min').value,10)||1;
  const lista=cfaTodos.filter(c=>c.nCompras>=min);
  const store=cfaEnviadoStore();
  const enviados=lista.filter(c=>store[cfaClave(c)]).length;
  document.getElementById('cfa-metrics').innerHTML=
    '<div class="metric"><div class="metric-label">Clientes (min. '+min+' compra'+(min>1?'s':'')+')</div><div class="metric-value">'+lista.length+'</div></div>'+
    '<div class="metric"><div class="metric-label">Ya enviados</div><div class="metric-value" style="color:var(--verde)">'+enviados+'</div></div>'+
    '<div class="metric"><div class="metric-label">Pendientes</div><div class="metric-value" style="color:#856404">'+(lista.length-enviados)+'</div></div>';
  const tb=document.getElementById('cfa-table');
  if(!lista.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">Sin clientes en este filtro</div>';return;}
  tb.innerHTML=lista.map(c=>{
    const clave=cfaClave(c).replace(/'/g,"\\'");
    const enviado=!!store[cfaClave(c)];
    const wa=c.telefono?('<a class="wa-link" href="javascript:void(0)" onclick="cfaAbrir(\''+c.telefono+'\',\''+c.nombre.replace(/'/g,"\\'")+'\',\''+clave+'\')">WA</a>'):'<span style="color:var(--gris-dark);font-size:12px">Sin tel</span>';
    const envBtn='<button class="btn" style="font-size:10px;padding:2px 8px;'+(enviado?'background:var(--verde-bg);color:var(--verde);border-color:var(--verde-claro)':'')+'" onclick="cfaToggleEnviado(\''+clave+'\')">'+(enviado?'✓ Enviado':'Marcar')+'</button>';
    return '<div class="table-row" style="grid-template-columns:1fr 120px 90px 70px 100px"><span style="font-weight:500">'+c.nombre+'</span><span style="font-size:12px;color:var(--gris-dark)">'+(c.localidad||'--')+'</span><span style="text-align:center;font-weight:600">'+c.nCompras+'</span>'+wa+envBtn+'</div>';
  }).join('');
}

function cfaMensaje(nombre){
  const tpl=document.getElementById('cfa-msg-text').innerText;
  const primer=(nombre||'').split(' ')[0];
  return tpl.replace(/\[Nombre\]/g,primer);
}

function cfaAbrir(tel,nombre,clave){
  const num=tel.toString().replace(/\D/g,'');
  const full=num.startsWith('54')?num:'54'+num;
  const msg=cfaMensaje(nombre);
  window.open('https://wa.me/'+full+'?text='+encodeURIComponent(msg),'_blank');
  cfaMarcarEnviado(clave);
}

function cfaToggleEnviado(clave){
  const store=cfaEnviadoStore();
  if(store[clave])delete store[clave];else store[clave]={fecha:new Date().toISOString()};
  localStorage.setItem(CFA_ENVIADO_KEY,JSON.stringify(store));
  cfaFiltrar();
}
function cfaMarcarEnviado(clave){
  const store=cfaEnviadoStore();
  store[clave]={fecha:new Date().toISOString()};
  localStorage.setItem(CFA_ENVIADO_KEY,JSON.stringify(store));
  cfaFiltrar();
}

function cfaCopiarMsg(){
  const t=document.getElementById('cfa-msg-text').innerText;
  navigator.clipboard.writeText(t).then(()=>{const b=event.target,o=b.textContent;b.textContent='Copiado!';setTimeout(()=>b.textContent=o,2000);});
}

function cfaExportar(){
  const min=parseInt(document.getElementById('cfa-min').value,10)||1;
  const store=cfaEnviadoStore();
  const lista=cfaTodos.filter(c=>c.nCompras>=min);
  const rows=[['Nombre','Localidad','Telefono','Compras','Enviado'],...lista.map(c=>[c.nombre,c.localidad,c.telefono,c.nCompras,store[cfaClave(c)]?'Si':'No'])];
  const csv=rows.map(r=>r.map(v=>`"${(v||'').toString().replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='campana_finano_wankun.csv';a.click();URL.revokeObjectURL(url);
}
