// ── HOJA DE RUTA ──────────────────────────────────────────────────────────────
// Arma la ruta del día con las ventas de esa fecha (Ventas = canal directo, Flex meli = envíos Flex).
// Las paradas se reparten entre dos hojas de ruta (Nacho / Santi), cada una con su propio orden.
// Las paradas, su orden y las correcciones se guardan en este navegador, por fecha.
// Coordenadas exactas del pin de Wankun Club (la dirección escrita Google la ubica mal, en Highland Park)
const HR_ORIGEN='-34.4447773,-58.7654003';
const HR_NOMBRES={nacho:'Nacho',santi:'Santi'};
let hrFecha='',hrParadas=[],hrClientes={},hrCargando=false;
function hrHoyISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function hrEsc(t){return(t==null?'':String(t)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function hrNorm(t){return(t||'').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();}
function hrMismaFecha(s){const f=parseFecha(s);if(!f)return false;const[y,m,d]=hrFecha.split('-').map(Number);return f.getFullYear()===y&&f.getMonth()===m-1&&f.getDate()===d;}
function hrFmtFecha(f){const[y,m,d]=f.split('-');return d+'/'+m+'/'+y;}
function hrKey(){return 'wankun_ruta_'+hrFecha;}
function hrGuardar(){try{localStorage.setItem(hrKey(),JSON.stringify({paradas:hrParadas,vueltaNacho:document.getElementById('hr-vuelta-nacho').checked,vueltaSanti:document.getElementById('hr-vuelta-santi').checked}));}catch(e){}}
function hrLeer(){
  const vn=document.getElementById('hr-vuelta-nacho'),vs=document.getElementById('hr-vuelta-santi');
  try{const raw=localStorage.getItem(hrKey());if(raw){const s=JSON.parse(raw);hrParadas=Array.isArray(s.paradas)?s.paradas:[];
    vn.checked=s.vueltaNacho!==undefined?s.vueltaNacho:(s.vuelta!==false);
    vs.checked=s.vueltaSanti!==undefined?s.vueltaSanti:(s.vuelta!==false);
    return;}}catch(e){}
  hrParadas=[];vn.checked=true;vs.checked=true;
}
const HR_REP_KEY='wankun_ruta_reparto';
function hrRepMem(){try{return JSON.parse(localStorage.getItem(HR_REP_KEY)||'{}');}catch(e){return{};}}
function hrRepRecordar(nombre,v){try{const m=hrRepMem();m[hrNorm(nombre)]=v;localStorage.setItem(HR_REP_KEY,JSON.stringify(m));}catch(e){}}
function hrRepInicial(p){return hrRepMem()[hrNorm(p.nombre)]===true;}
const HR_ASIG_KEY='wankun_ruta_asignado';
function hrAsigMem(){try{return JSON.parse(localStorage.getItem(HR_ASIG_KEY)||'{}');}catch(e){return{};}}
function hrAsigRecordar(nombre,quien){try{const m=hrAsigMem();if(quien)m[hrNorm(nombre)]=quien;else delete m[hrNorm(nombre)];localStorage.setItem(HR_ASIG_KEY,JSON.stringify(m));}catch(e){}}
function hrAsigInicial(p){return hrAsigMem()[hrNorm(p.nombre)]||null;}
function hrPropias(){return hrParadas.filter(p=>p.reparto);}
function hrDe(quien){return hrParadas.filter(p=>p.reparto&&p.asignado===quien);}
function hrOrdenar(){
  const nacho=hrParadas.filter(p=>p.reparto&&p.asignado==='nacho');
  const santi=hrParadas.filter(p=>p.reparto&&p.asignado==='santi');
  const sinAsig=hrParadas.filter(p=>p.reparto&&!p.asignado);
  const afuera=hrParadas.filter(p=>!p.reparto);
  hrParadas=[...nacho,...santi,...sinAsig,...afuera];
}
function hrReparto(i,v){
  const p=hrParadas[i];p.reparto=v;hrRepRecordar(p.nombre,v);
  if(v&&!p.asignado)p.asignado=hrAsigInicial(p);
  hrOrdenar();hrGuardar();hrRender();
}
function hrAsignar(i,quien){
  const p=hrParadas[i];p.asignado=(p.asignado===quien)?null:quien;
  hrAsigRecordar(p.nombre,p.asignado);
  hrOrdenar();hrGuardar();hrRender();
}
function hrInit(){
  const inp=document.getElementById('hr-fecha');
  if(!hrFecha){hrFecha=hrHoyISO();inp.value=hrFecha;hrLeer();hrRender();if(!hrParadas.length)hrTraer();}
}
function hrCambiarFecha(){const v=document.getElementById('hr-fecha').value;if(!v)return;hrFecha=v;hrLeer();hrRender();if(!hrParadas.length)hrTraer();}
async function hrTraer(){
  if(hrCargando)return;hrCargando=true;
  const btn=document.getElementById('hr-btn-traer');btn.textContent='Trayendo…';btn.disabled=true;
  let agregadas=0,actualizadas=0,error='';
  try{
    const[vRows,fRows]=await Promise.all([fetchCSV('Ventas'),fetchCSV('Flex meli').catch(()=>[])]);
    // Base de clientes para autocompletar (última dirección conocida)
    vRows.forEach(r=>{const n=(r['CLIENTE']||r['Cliente']||'').trim();if(!n)return;const dir=(r['_col3']||'').trim(),loc=(r['_col4']||'').trim();if(dir||!hrClientes[n])hrClientes[n]={dir:dir||(hrClientes[n]&&hrClientes[n].dir)||'',loc:loc||(hrClientes[n]&&hrClientes[n].loc)||''};});
    fRows.forEach(r=>{const n=(r['NOMBRE']||'').trim();if(!n||hrClientes[n])return;hrClientes[n]={dir:(r['DIRECCION']||r['Direccion']||'').trim(),loc:(r['LOCALIDAD']||'').trim()};});
    document.getElementById('hr-clientes').innerHTML=Object.keys(hrClientes).sort((a,b)=>a.localeCompare(b,'es')).map(n=>'<option value="'+hrEsc(n)+'">').join('');
    const nuevas=[],vistos={};
    vRows.forEach(r=>{
      if(!hrMismaFecha(r['FECHA']||r['Fecha']||''))return;
      const nombre=(r['CLIENTE']||r['Cliente']||'').trim();if(!nombre)return;
      const prod=[(r['_col5']||'').trim(),(r['_col6']||'').trim()].filter(Boolean).join(' ')||getCol(r,'ARTICULO','Articulo','Artículo')||'';
      const k='d:'+hrNorm(nombre);
      if(vistos[k]){if(prod&&vistos[k].alimento.indexOf(prod)<0)vistos[k].alimento+=(vistos[k].alimento?' + ':'')+prod;return;}
      vistos[k]={id:k,fuente:'directo',nombre,direccion:(r['_col3']||'').trim(),localidad:(r['_col4']||'').trim(),alimento:prod};nuevas.push(vistos[k]);
    });
    fRows.forEach(r=>{
      const fecha=r['Fecha envio']||r['Fecha envío']||r['Fecha de envio']||r['Fecha de envío']||r['FECHA ENVIO']||r['Fecha compra']||'';
      if(!hrMismaFecha(fecha))return;
      const nombre=(r['NOMBRE']||'').trim();if(!nombre)return;
      const prod=getCol(r,'REFERNCIA','Alimento publicado ML').trim();const k='f:'+hrNorm(nombre);
      if(vistos[k]){if(prod&&vistos[k].alimento.indexOf(prod)<0)vistos[k].alimento+=(vistos[k].alimento?' + ':'')+prod;return;}
      vistos[k]={id:k,fuente:'flex',nombre,direccion:(r['DIRECCION']||r['Direccion']||'').trim(),localidad:(r['LOCALIDAD']||'').trim(),alimento:prod};nuevas.push(vistos[k]);
    });
    const porId={};hrParadas.forEach(p=>porId[p.id]=p);
    nuevas.forEach(p=>{
      const ex=porId[p.id];
      if(!ex){p.reparto=hrRepInicial(p);p.asignado=p.reparto?hrAsigInicial(p):null;hrParadas.push(p);agregadas++;return;}
      // Ya estaba en la hoja de ruta: si en la planilla sumaron otro producto para el mismo cliente hoy, lo agregamos sin pisar lo que ya había.
      if(p.alimento){
        const existentes=ex.alimento?ex.alimento.split(' + '):[];
        const faltan=p.alimento.split(' + ').filter(t=>t&&existentes.indexOf(t)<0);
        if(faltan.length){ex.alimento=(ex.alimento?ex.alimento+' + ':'')+faltan.join(' + ');actualizadas++;}
      }
      if(!ex.direccion&&p.direccion)ex.direccion=p.direccion;
      if(!ex.localidad&&p.localidad)ex.localidad=p.localidad;
    });
    hrOrdenar();
    hrGuardar();
  }catch(e){error='No se pudieron leer las planillas. Probá de nuevo en un rato.';}
  hrCargando=false;btn.textContent='Traer ventas del día';btn.disabled=false;
  const partes=[];if(agregadas)partes.push('Se agregaron '+agregadas+' entregas nuevas.');if(actualizadas)partes.push('Se actualizó el alimento de '+actualizadas+' clientes que ya estaban.');
  hrRender(error||(partes.length?partes.join(' '):'No hay cambios nuevos para esta fecha en las planillas.'));
}
function hrAutocompletar(){const n=document.getElementById('hr-n-nombre').value.trim();const c=hrClientes[n];if(!c)return;const d=document.getElementById('hr-n-dir'),l=document.getElementById('hr-n-loc');if(!d.value)d.value=c.dir;if(!l.value)l.value=c.loc;}
function hrAgregar(){
  const g=id=>document.getElementById(id);const nombre=g('hr-n-nombre').value.trim();
  if(!nombre&&!g('hr-n-dir').value.trim()){g('hr-n-nombre').focus();return;}
  const p={id:'m:'+Date.now(),fuente:'manual',nombre:nombre||'(sin nombre)',direccion:g('hr-n-dir').value.trim(),localidad:g('hr-n-loc').value.trim(),alimento:g('hr-n-ali').value.trim(),reparto:true};
  p.asignado=hrAsigInicial(p);
  hrParadas.push(p);hrOrdenar();
  ['hr-n-nombre','hr-n-dir','hr-n-loc','hr-n-ali'].forEach(id=>g(id).value='');
  hrGuardar();hrRender();g('hr-n-nombre').focus();
}
function hrMoverQuien(quien,j,d){
  const lista=hrDe(quien);const k=j+d;if(k<0||k>=lista.length)return;
  const a=lista[j],b=lista[k];
  const ia=hrParadas.indexOf(a),ib=hrParadas.indexOf(b);
  if(ia<0||ib<0)return;
  hrParadas[ia]=b;hrParadas[ib]=a;
  hrGuardar();hrRender();
}
function hrQuitar(i){const p=hrParadas[i];if(!confirm('¿Sacar a '+p.nombre+' de la ruta?'))return;hrParadas.splice(i,1);hrGuardar();hrRender();}
function hrEditar(i,campo,valor){hrParadas[i][campo]=valor;hrGuardar();hrRenderHojas();}
function hrDirMaps(p){return[p.direccion,p.localidad,'Buenos Aires, Argentina'].filter(Boolean).join(', ');}
function hrLinksMaps(quien){
  const lista=hrDe(quien);
  const pts=[HR_ORIGEN,...lista.filter(p=>p.direccion||p.localidad).map(hrDirMaps)];
  const vuelta=document.getElementById('hr-vuelta-'+quien);
  if(vuelta&&vuelta.checked)pts.push(HR_ORIGEN);
  const links=[];let i=0;
  while(i<pts.length-1){
    const seg=pts.slice(i,i+11); // origen + 9 paradas intermedias + destino
    const way=seg.slice(1,-1);
    links.push('https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(seg[0])+'&destination='+encodeURIComponent(seg[seg.length-1])+(way.length?'&waypoints='+encodeURIComponent(way.join('|')):''));
    i+=seg.length-1;
  }
  return links;
}
function hrRender(msg){
  const el=document.getElementById('hr-lista');
  const fuenteTxt={directo:'Directo',flex:'Flex',manual:'A mano'};
  const nList=hrDe('nacho'),sList=hrDe('santi');
  let h=msg?'<div class="hr-help" style="color:var(--verde);font-weight:600">'+hrEsc(msg)+'</div>':'';
  if(!hrParadas.length){h+='<div class="hr-vacio">Todavía no hay entregas para el '+hrFmtFecha(hrFecha)+'.</div>';}
  else{
    const sinAsig=hrParadas.filter(p=>p.reparto&&!p.asignado).length,nl=hrParadas.length-hrPropias().length;
    h+='<div class="hr-help">Tildá <b>Reparto</b> en las que llevamos nosotros y asigná a <b>Nacho</b> o <b>Santi</b>. <b>'+nList.length+'</b> para Nacho · <b>'+sList.length+'</b> para Santi'+(sinAsig?' · <b>'+sinAsig+'</b> sin asignar':'')+' · <b>'+nl+'</b> afuera (logística). El Panel se acuerda de cada cliente para la próxima.</div>';
    h+=hrParadas.map((p,i)=>{
      let num,numClass;
      if(!p.reparto){num='—';numClass='hr-log';}
      else if(!p.asignado){num='?';numClass='hr-pendiente';}
      else{const lista=p.asignado==='nacho'?nList:sList;num=lista.indexOf(p)+1;numClass=p.asignado==='nacho'?'n':'s';}
      let asig='';
      if(p.reparto){
        asig='<div class="hr-asig"><button class="hr-asig-btn'+(p.asignado==='nacho'?' active n':'')+'" onclick="hrAsignar('+i+',\'nacho\')">Nacho</button><button class="hr-asig-btn'+(p.asignado==='santi'?' active s':'')+'" onclick="hrAsignar('+i+',\'santi\')">Santi</button></div>';
      }
      let flechas='';
      if(p.reparto&&p.asignado){
        const lista=p.asignado==='nacho'?nList:sList;const li=lista.indexOf(p);
        flechas='<button title="Subir" onclick="hrMoverQuien(\''+p.asignado+'\','+li+',-1)">↑</button><button title="Bajar" onclick="hrMoverQuien(\''+p.asignado+'\','+li+',1)">↓</button>';
      }
      return(!p.reparto&&(i===0||hrParadas[i-1].reparto)?'<div class="hr-sep">Sin tildar — no entran en el recorrido</div>':'')+
        '<div class="hr-row'+(p.reparto?'':' hr-log')+'"><div class="hr-num '+numClass+'">'+num+'</div>'+
        '<div class="hr-nomwrap"><span class="hr-nom">'+hrEsc(p.nombre)+'</span><span class="hr-src '+p.fuente+'">'+fuenteTxt[p.fuente]+'</span></div>'+
        '<input class="hr-in'+(p.direccion?'':' hr-falta')+'" value="'+hrEsc(p.direccion)+'" placeholder="Falta dirección" onchange="hrEditar('+i+',\'direccion\',this.value);this.classList.toggle(\'hr-falta\',!this.value)">'+
        '<input class="hr-in" value="'+hrEsc(p.localidad)+'" placeholder="Localidad" onchange="hrEditar('+i+',\'localidad\',this.value)">'+
        '<input class="hr-in'+(p.alimento?'':' hr-falta')+'" value="'+hrEsc(p.alimento)+'" placeholder="Falta alimento" onchange="hrEditar('+i+',\'alimento\',this.value);this.classList.toggle(\'hr-falta\',!this.value)">'+
        asig+
        '<div class="hr-acc"><label class="hr-logchk" title="La llevamos nosotros"><input type="checkbox" '+(p.reparto?'checked':'')+' onchange="hrReparto('+i+',this.checked)"> Reparto</label>'+flechas+'<button class="del" title="Sacar" onclick="hrQuitar('+i+')">✕</button></div></div>';
    }).join('');
  }
  el.innerHTML=h;
  hrRenderHojas();
}
function hrRenderHojas(){['nacho','santi'].forEach(hrRenderHoja);}
function hrRenderHoja(quien){
  const card=document.getElementById('hr-hoja-card-'+quien);
  const P=hrDe(quien);if(!P.length){card.style.display='none';return;}
  card.style.display='block';
  const links=hrLinksMaps(quien);
  document.getElementById('hr-maps-'+quien).innerHTML=links.length?
    links.map((u,i)=>'<a class="hr-maps-btn" href="'+u+'" target="_blank" rel="noopener">Abrir en Google Maps'+(links.length>1?' — tramo '+(i+1):'')+'</a>').join(''):
    '<span style="font-size:12px;color:#e0a526">Cargá la dirección de al menos una parada arriba para poder abrir el link de Google Maps.</span>';
  document.getElementById('hr-hoja-'+quien).innerHTML='<div class="hr-help">'+hrFmtFecha(hrFecha)+' · '+P.length+' paradas · salida desde Alta Golf Gracia 1984</div>'+
    P.map((p,i)=>'<div class="hr-stop"><div class="n">'+(i+1)+'</div><div><b>'+hrEsc(p.nombre)+'</b><div class="a">'+hrEsc([p.direccion,p.localidad].filter(Boolean).join(', ')||'Falta dirección')+'</div><div class="f">'+hrEsc(p.alimento||'Falta alimento')+'</div></div></div>').join('');
}
function hrTexto(quien){
  let t='HOJA DE RUTA – '+HR_NOMBRES[quien]+' – '+hrFmtFecha(hrFecha)+'\n\n';
  hrDe(quien).forEach((p,i)=>{t+=(i+1)+'. '+p.nombre+'\n   '+([p.direccion,p.localidad].filter(Boolean).join(', ')||'(falta dirección)')+'\n   '+(p.alimento||'(falta alimento)')+'\n\n';});
  return t.trim();
}
async function hrCopiar(quien){try{await navigator.clipboard.writeText(hrTexto(quien));alert('Hoja de ruta de '+HR_NOMBRES[quien]+' copiada.');}catch(e){prompt('Copiá la hoja de ruta:',hrTexto(quien));}}
function hrImprimir(quien){
  const w=window.open('','_blank');if(!w){alert('Habilitá las ventanas emergentes para imprimir.');return;}
  const P=hrDe(quien);
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Hoja de ruta '+HR_NOMBRES[quien]+' '+hrFmtFecha(hrFecha)+'</title><style>body{font-family:Arial,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}p{color:#555;margin:0 0 16px;font-size:13px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border-bottom:1px solid #ccc;padding:8px 6px;text-align:left;vertical-align:top}th{font-size:11px;text-transform:uppercase;color:#555}td.n{font-weight:700;width:24px}</style></head><body><h1>Hoja de ruta — '+HR_NOMBRES[quien]+' — Wankun Club</h1><p>'+hrFmtFecha(hrFecha)+' · '+P.length+' paradas</p><table><tr><th>#</th><th>Cliente</th><th>Dirección</th><th>Alimento</th></tr>'+
    P.map((p,i)=>'<tr><td class="n">'+(i+1)+'</td><td>'+hrEsc(p.nombre)+'</td><td>'+hrEsc([p.direccion,p.localidad].filter(Boolean).join(', '))+'</td><td>'+hrEsc(p.alimento)+'</td></tr>').join('')+'</table></body></html>');
  w.document.close();w.focus();setTimeout(()=>w.print(),300);
}
