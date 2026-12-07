// ── CRUCE IDs sin teléfono ────────────────────────────────────────────────────
// Lista fija (no se recalcula desde Sheets): los 437 clientes identificados
// solo por ID antes del cambio a teléfono (14/6/2026), de los cuales 195 ya
// se cruzaron por nombre y se aplicaron en la planilla "Ventas". Estos 242
// quedaron sin match automático -- Nacho los revisa uno por uno a mano.
const CR_DATA=[{"id": "WK0243", "nombre": "Marcos", "compras": 29}, {"id": "WK0392", "nombre": "Silvina", "compras": 16}, {"id": "WK0410", "nombre": "tomas", "compras": 14}, {"id": "WK0251", "nombre": "Maria Laura", "compras": 13}, {"id": "WK0015", "nombre": "ana", "compras": 12}, {"id": "WK0130", "nombre": "Fernando", "compras": 12}, {"id": "WK0246", "nombre": "maria Ileana Suarez", "compras": 12}, {"id": "WK0137", "nombre": "Flor", "compras": 11}, {"id": "WK0315", "nombre": "myriam", "compras": 11}, {"id": "WK0088", "nombre": "Diego", "compras": 11}, {"id": "WK0033", "nombre": "Balague", "compras": 11}, {"id": "WK0421", "nombre": "Valeria", "compras": 10}, {"id": "WK0218", "nombre": "lucho", "compras": 10}, {"id": "WK0196", "nombre": "laura", "compras": 9}, {"id": "WK0345", "nombre": "Patricio", "compras": 8}, {"id": "WK0077", "nombre": "Daiana", "compras": 8}, {"id": "WK0147", "nombre": "Geraldine", "compras": 8}, {"id": "WK0355", "nombre": "Pedro Salas", "compras": 8}, {"id": "WK0294", "nombre": "max", "compras": 7}, {"id": "WK0106", "nombre": "eli", "compras": 7}, {"id": "WK0066", "nombre": "Connie", "compras": 7}, {"id": "WK0040", "nombre": "Bruno", "compras": 7}, {"id": "WK0177", "nombre": "jose maria", "compras": 7}, {"id": "WK0378", "nombre": "SAnti", "compras": 7}, {"id": "WK0331", "nombre": "Nicolas", "compras": 6}, {"id": "WK0156", "nombre": "Gustavo", "compras": 6}, {"id": "WK0100", "nombre": "Edu", "compras": 6}, {"id": "WK0141", "nombre": "Franco", "compras": 6}, {"id": "WK0211", "nombre": "Lourdes", "compras": 6}, {"id": "WK0036", "nombre": "Belen", "compras": 6}, {"id": "WK0023", "nombre": "Andrea", "compras": 6}, {"id": "WK0276", "nombre": "Martin Jornas", "compras": 6}, {"id": "WK0037", "nombre": "Belen Martinez", "compras": 6}, {"id": "WK0136", "nombre": "flauta", "compras": 5}, {"id": "WK0348", "nombre": "Paula Etchemendy", "compras": 5}, {"id": "WK0189", "nombre": "julia", "compras": 5}, {"id": "WK0182", "nombre": "juan", "compras": 5}, {"id": "WK0400", "nombre": "Steve", "compras": 5}, {"id": "WK0190", "nombre": "Juliana", "compras": 5}, {"id": "WK0415", "nombre": "Tony", "compras": 5}, {"id": "WK0305", "nombre": "mica", "compras": 5}, {"id": "WK0329", "nombre": "Nestor", "compras": 5}, {"id": "WK0432", "nombre": "Yanina", "compras": 5}, {"id": "WK0065", "nombre": "Comander", "compras": 5}, {"id": "WK0313", "nombre": "Miriam", "compras": 5}, {"id": "WK0330", "nombre": "Nico", "compras": 5}, {"id": "WK0108", "nombre": "Elizabeth", "compras": 5}, {"id": "WK0195", "nombre": "kiki", "compras": 5}, {"id": "WK0101", "nombre": "edu eguaburo", "compras": 4}, {"id": "WK0004", "nombre": "Agustin romano", "compras": 4}, {"id": "WK0109", "nombre": "EM", "compras": 4}, {"id": "WK0203", "nombre": "Leonardo", "compras": 4}, {"id": "WK0333", "nombre": "Noelia", "compras": 4}, {"id": "WK0404", "nombre": "Tatiana", "compras": 4}, {"id": "WK0229", "nombre": "Luis", "compras": 4}, {"id": "WK0014", "nombre": "Aly", "compras": 4}, {"id": "WK0059", "nombre": "Claudia", "compras": 4}, {"id": "WK0437", "nombre": "Ylda", "compras": 4}, {"id": "WK0084", "nombre": "David Paz", "compras": 4}, {"id": "WK0303", "nombre": "Melisa Baez", "compras": 4}, {"id": "WK0167", "nombre": "Isabel", "compras": 3}, {"id": "WK0173", "nombre": "Jimena", "compras": 3}, {"id": "WK0364", "nombre": "rochi beach", "compras": 3}, {"id": "WK0417", "nombre": "Vale", "compras": 3}, {"id": "WK0258", "nombre": "mariano", "compras": 3}, {"id": "WK0323", "nombre": "Natalia Pesci", "compras": 3}, {"id": "WK0039", "nombre": "Bielsa", "compras": 3}, {"id": "WK0377", "nombre": "Sandra Cuevas", "compras": 3}, {"id": "WK0352", "nombre": "Paula Schacht", "compras": 3}, {"id": "WK0343", "nombre": "Patricia", "compras": 3}, {"id": "WK0353", "nombre": "Pechi", "compras": 3}, {"id": "WK0031", "nombre": "Athi", "compras": 3}, {"id": "WK0268", "nombre": "Marina", "compras": 3}, {"id": "WK0207", "nombre": "Lorena", "compras": 3}, {"id": "WK0239", "nombre": "Marcelo masevicuis", "compras": 3}, {"id": "WK0424", "nombre": "Vanesa D´ofrio", "compras": 3}, {"id": "WK0017", "nombre": "Ana Loiacono", "compras": 3}, {"id": "WK0090", "nombre": "Diego Fernando Enrique", "compras": 3}, {"id": "WK0270", "nombre": "Mario Sepulveda", "compras": 3}, {"id": "WK0235", "nombre": "manu mangione", "compras": 2}, {"id": "WK0367", "nombre": "rodri", "compras": 2}, {"id": "WK0206", "nombre": "loly costa", "compras": 2}, {"id": "WK0063", "nombre": "clifo", "compras": 2}, {"id": "WK0297", "nombre": "Maxi Amairetti", "compras": 2}, {"id": "WK0427", "nombre": "vete", "compras": 2}, {"id": "WK0119", "nombre": "eugenia", "compras": 2}, {"id": "WK0163", "nombre": "Ignacio", "compras": 2}, {"id": "WK0183", "nombre": "Juan ch.", "compras": 2}, {"id": "WK0116", "nombre": "Esmeralda", "compras": 2}, {"id": "WK0128", "nombre": "Fernanda", "compras": 2}, {"id": "WK0403", "nombre": "Tata", "compras": 2}, {"id": "WK0365", "nombre": "Rocio", "compras": 2}, {"id": "WK0220", "nombre": "Lucia Fernandez", "compras": 2}, {"id": "WK0350", "nombre": "Paula Mihura", "compras": 2}, {"id": "WK0057", "nombre": "Celeste", "compras": 2}, {"id": "WK0200", "nombre": "Laura Sazzarolli", "compras": 2}, {"id": "WK0094", "nombre": "Diego Shube", "compras": 2}, {"id": "WK0254", "nombre": "Marian", "compras": 2}, {"id": "WK0272", "nombre": "martin", "compras": 2}, {"id": "WK0097", "nombre": "Edgardo", "compras": 2}, {"id": "WK0433", "nombre": "Yaz", "compras": 2}, {"id": "WK0241", "nombre": "Marco Moccia", "compras": 2}, {"id": "WK0327", "nombre": "Nehuen", "compras": 2}, {"id": "WK0226", "nombre": "Lucrecia", "compras": 2}, {"id": "WK0306", "nombre": "Micaela", "compras": 2}, {"id": "WK0420", "nombre": "Vale Pilar", "compras": 2}, {"id": "WK0436", "nombre": "Yhomienny Perez", "compras": 2}, {"id": "WK0408", "nombre": "Tobias Lestremenn", "compras": 2}, {"id": "WK0223", "nombre": "Luciana Fernandez", "compras": 2}, {"id": "WK0385", "nombre": "Sergio Damian bustamante", "compras": 2}, {"id": "WK0289", "nombre": "Matias Gonzalez", "compras": 2}, {"id": "WK0053", "nombre": "Carolina Duarte", "compras": 2}, {"id": "WK0245", "nombre": "Maria Constanza Huergo", "compras": 2}, {"id": "WK0131", "nombre": "Fernando Caprara", "compras": 2}, {"id": "WK0387", "nombre": "Shadia", "compras": 2}, {"id": "WK0035", "nombre": "Basile", "compras": 2}, {"id": "WK0341", "nombre": "Paola Dal Molin", "compras": 2}, {"id": "WK0407", "nombre": "Tobias Diaz Lestremenn", "compras": 2}, {"id": "WK0381", "nombre": "Sebastian Tarela", "compras": 2}, {"id": "WK0213", "nombre": "Lucas Campagnucci", "compras": 2}, {"id": "WK0359", "nombre": "Raul Bienneres", "compras": 2}, {"id": "WK0389", "nombre": "Silvana", "compras": 2}, {"id": "WK0075", "nombre": "Cristina Gomez", "compras": 2}, {"id": "WK0069", "nombre": "Constanza Rodriguez", "compras": 2}, {"id": "WK0160", "nombre": "Hector", "compras": 1}, {"id": "WK0347", "nombre": "Paula", "compras": 1}, {"id": "WK0078", "nombre": "DAMIAN PERRONE", "compras": 1}, {"id": "WK0376", "nombre": "sabrina", "compras": 1}, {"id": "WK0357", "nombre": "poli", "compras": 1}, {"id": "WK0314", "nombre": "mirianm", "compras": 1}, {"id": "WK0292", "nombre": "maty", "compras": 1}, {"id": "WK0122", "nombre": "Facundo", "compras": 1}, {"id": "WK0051", "nombre": "carolina amiga cris", "compras": 1}, {"id": "WK0082", "nombre": "dany", "compras": 1}, {"id": "WK0284", "nombre": "massi", "compras": 1}, {"id": "WK0406", "nombre": "Teve", "compras": 1}, {"id": "WK0009", "nombre": "Ale Suarez Tutti", "compras": 1}, {"id": "WK0021", "nombre": "Ana Sazarolli", "compras": 1}, {"id": "WK0369", "nombre": "Romi Mendez", "compras": 1}, {"id": "WK0413", "nombre": "tomas prado", "compras": 1}, {"id": "WK0151", "nombre": "gisell", "compras": 1}, {"id": "WK0405", "nombre": "Tatiana Maryutina", "compras": 1}, {"id": "WK0121", "nombre": "facu", "compras": 1}, {"id": "WK0027", "nombre": "Anita", "compras": 1}, {"id": "WK0356", "nombre": "Pio", "compras": 1}, {"id": "WK0171", "nombre": "JAVERI PRIETO", "compras": 1}, {"id": "WK0238", "nombre": "Marcelo Giorlando", "compras": 1}, {"id": "WK0431", "nombre": "xx", "compras": 1}, {"id": "WK0394", "nombre": "sol", "compras": 1}, {"id": "WK0322", "nombre": "Natalia Lucente", "compras": 1}, {"id": "WK0025", "nombre": "Andy", "compras": 1}, {"id": "WK0123", "nombre": "Facundo Grecco", "compras": 1}, {"id": "WK0034", "nombre": "Balaguel", "compras": 1}, {"id": "WK0024", "nombre": "Andres", "compras": 1}, {"id": "WK0425", "nombre": "Veronica", "compras": 1}, {"id": "WK0349", "nombre": "Paula Migura", "compras": 1}, {"id": "WK0409", "nombre": "Toby", "compras": 1}, {"id": "WK0354", "nombre": "Pedro", "compras": 1}, {"id": "WK0371", "nombre": "Rosario Caputo", "compras": 1}, {"id": "WK0298", "nombre": "Maximiliano", "compras": 1}, {"id": "WK0416", "nombre": "Tutti", "compras": 1}, {"id": "WK0085", "nombre": "Delfina", "compras": 1}, {"id": "WK0368", "nombre": "Rodrigo", "compras": 1}, {"id": "WK0286", "nombre": "Matias", "compras": 1}, {"id": "WK0112", "nombre": "EMS", "compras": 1}, {"id": "WK0044", "nombre": "Carlos", "compras": 1}, {"id": "WK0326", "nombre": "Natta", "compras": 1}, {"id": "WK0340", "nombre": "Paola", "compras": 1}, {"id": "WK0115", "nombre": "Esme", "compras": 1}, {"id": "WK0191", "nombre": "Julieta", "compras": 1}, {"id": "WK0096", "nombre": "Edgard", "compras": 1}, {"id": "WK0176", "nombre": "jose Garcia", "compras": 1}, {"id": "WK0290", "nombre": "Matias Isturiz", "compras": 1}, {"id": "WK0362", "nombre": "Roberto", "compras": 1}, {"id": "WK0030", "nombre": "Ariana", "compras": 1}, {"id": "WK0026", "nombre": "Angel Totoricaguena", "compras": 1}, {"id": "WK0169", "nombre": "Jaime", "compras": 1}, {"id": "WK0360", "nombre": "Ricardo Toro", "compras": 1}, {"id": "WK0174", "nombre": "Joel Fernandez", "compras": 1}, {"id": "WK0138", "nombre": "Florencia", "compras": 1}, {"id": "WK0166", "nombre": "Ignacio Zavaleta", "compras": 1}, {"id": "WK0280", "nombre": "Maru Bienneres", "compras": 1}, {"id": "WK0041", "nombre": "Candelaria Vilela", "compras": 1}, {"id": "WK0129", "nombre": "Fernanda Tassone", "compras": 1}, {"id": "WK0320", "nombre": "Nahuel Billordo", "compras": 1}, {"id": "WK0155", "nombre": "Guillermo Fernando bustos", "compras": 1}, {"id": "WK0073", "nombre": "Cristian Gatti", "compras": 1}, {"id": "WK0325", "nombre": "Natalia Yamila Magallan", "compras": 1}, {"id": "WK0311", "nombre": "Miguel Porrovechi", "compras": 1}, {"id": "WK0161", "nombre": "Hernan", "compras": 1}, {"id": "WK0018", "nombre": "Ana Maria Frank", "compras": 1}, {"id": "WK0153", "nombre": "Graciela Acosta", "compras": 1}, {"id": "WK0001", "nombre": "Abel Frete", "compras": 1}, {"id": "WK0336", "nombre": "Pablo Filoni", "compras": 1}, {"id": "WK0221", "nombre": "Lucia Matrella", "compras": 1}, {"id": "WK0316", "nombre": "Myrian Picone", "compras": 1}, {"id": "WK0010", "nombre": "Alejandra", "compras": 1}, {"id": "WK0382", "nombre": "Sergio", "compras": 1}, {"id": "WK0002", "nombre": "Agostina Ioppolo", "compras": 1}, {"id": "WK0047", "nombre": "Carlos  Moore", "compras": 1}, {"id": "WK0194", "nombre": "Karina Scaniglia", "compras": 1}, {"id": "WK0308", "nombre": "Micaela Perez Martinez", "compras": 1}, {"id": "WK0056", "nombre": "Cecilia Passini", "compras": 1}, {"id": "WK0401", "nombre": "Tamara", "compras": 1}, {"id": "WK0426", "nombre": "Veronica Celiz", "compras": 1}, {"id": "WK0338", "nombre": "Pablo Moreira", "compras": 1}, {"id": "WK0370", "nombre": "Romina", "compras": 1}, {"id": "WK0113", "nombre": "Enrique Garcia", "compras": 1}, {"id": "WK0396", "nombre": "Soledad", "compras": 1}, {"id": "WK0230", "nombre": "Luis Cacciatore", "compras": 1}, {"id": "WK0274", "nombre": "Martin Cosenzo", "compras": 1}, {"id": "WK0048", "nombre": "Carmen", "compras": 1}, {"id": "WK0071", "nombre": "Cristhne", "compras": 1}, {"id": "WK0301", "nombre": "Meli Altuna", "compras": 1}, {"id": "WK0361", "nombre": "Richards", "compras": 1}, {"id": "WK0318", "nombre": "Nadia gonzalo", "compras": 1}, {"id": "WK0271", "nombre": "Mario Turco", "compras": 1}, {"id": "WK0150", "nombre": "Gino Langhi", "compras": 1}, {"id": "WK0135", "nombre": "Fernando Perrella", "compras": 1}, {"id": "WK0281", "nombre": "María Jose Rodriguez", "compras": 1}, {"id": "WK0055", "nombre": "Ceci Passini", "compras": 1}, {"id": "WK0384", "nombre": "Sergio Costa", "compras": 1}, {"id": "WK0143", "nombre": "Gabriel", "compras": 1}, {"id": "WK0107", "nombre": "Elian Anoratto", "compras": 1}, {"id": "WK0379", "nombre": "Sebastian Frete", "compras": 1}, {"id": "WK0038", "nombre": "Benjamin", "compras": 1}, {"id": "WK0165", "nombre": "Ignacio Pereyra Rozas", "compras": 1}, {"id": "WK0158", "nombre": "Gustavo Varone", "compras": 1}, {"id": "WK0277", "nombre": "martin Lionel", "compras": 1}, {"id": "WK0373", "nombre": "Roxana", "compras": 1}, {"id": "WK0380", "nombre": "Sebastian Miranda", "compras": 1}, {"id": "WK0260", "nombre": "Mariano Ferreyra", "compras": 1}, {"id": "WK0351", "nombre": "Paula Mondillo", "compras": 1}, {"id": "WK0228", "nombre": "Ludmila", "compras": 1}, {"id": "WK0366", "nombre": "Rocio Gonzalez", "compras": 1}, {"id": "WK0006", "nombre": "Agustina Ripoli", "compras": 1}, {"id": "WK0253", "nombre": "Maria Valeria Cenizze", "compras": 1}, {"id": "WK0307", "nombre": "Micaela Glazman", "compras": 1}, {"id": "WK0339", "nombre": "Pablo Paglayan", "compras": 1}, {"id": "WK0429", "nombre": "Viviana Piazza", "compras": 1}, {"id": "WK0273", "nombre": "Martin Carnevali", "compras": 1}, {"id": "WK0049", "nombre": "Caro Lelli", "compras": 1}];

const CR_RESUELTO_KEY='wankun_cruce_resuelto_v1';
const CR_DESCARTE_KEY='wankun_cruce_descarte_v1';

function crLeer(key){try{return JSON.parse(localStorage.getItem(key)||'{}');}catch(e){return{};}}
function crGuardarStore(key,obj){localStorage.setItem(key,JSON.stringify(obj));}

function crInit(){
  const resueltos=crLeer(CR_RESUELTO_KEY);
  const descartados=crLeer(CR_DESCARTE_KEY);
  const totalDone=Object.keys(resueltos).length+Object.keys(descartados).length;
  document.getElementById('cr-progreso').textContent=totalDone+' / '+CR_DATA.length+' revisados';
  crRenderPendientes();
  crRenderResueltos();
  crRenderDescartados();
}

function crRenderPendientes(){
  const resueltos=crLeer(CR_RESUELTO_KEY);
  const descartados=crLeer(CR_DESCARTE_KEY);
  const pendientes=CR_DATA.filter(c=>!resueltos[c.id]&&!descartados[c.id]);
  const tb=document.getElementById('cr-pendientes');
  document.getElementById('cr-pend-count').textContent=pendientes.length;
  if(!pendientes.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">No quedan clientes por revisar 🎉</div>';return;}
  tb.innerHTML=pendientes.map(function(c){
    const safeNom=c.nombre.replace(/'/g,"\\'");
    return '<div class="table-row" style="grid-template-columns:1fr 70px 50px 150px 70px 80px;align-items:center">'
      +'<span style="font-weight:500">'+c.nombre+'</span>'
      +'<span style="text-align:center;font-size:11px;font-family:\'DM Mono\',monospace;color:var(--gris-dark)">'+c.id+'</span>'
      +'<span style="text-align:center;font-size:12px">'+c.compras+'</span>'
      +'<input type="tel" id="cr-tel-'+c.id+'" placeholder="Telefono si lo encontras" style="font-size:12px;padding:4px 8px;border:1px solid var(--gris-med);border-radius:6px;width:100%">'
      +'<button class="btn btn-primary" style="font-size:10px;padding:4px 8px" onclick="crGuardar(\''+c.id+'\',\''+safeNom+'\','+c.compras+')">Guardar</button>'
      +'<button class="btn" style="font-size:10px;padding:4px 8px" onclick="crDescartar(\''+c.id+'\',\''+safeNom+'\','+c.compras+')">Descartar</button>'
      +'</div>';
  }).join('');
}

function crGuardar(id,nombre,compras){
  const inp=document.getElementById('cr-tel-'+id);
  const tel=(inp?inp.value:'').replace(/\D/g,'');
  if(!tel||tel.length<8){alert('Poné un teléfono válido (solo números, con característica) o usá Descartar si no corresponde.');return;}
  const store=crLeer(CR_RESUELTO_KEY);
  store[id]={nombre:nombre,compras:compras,telefono:tel,fecha:new Date().toISOString()};
  crGuardarStore(CR_RESUELTO_KEY,store);
  crInit();
}

function crDescartar(id,nombre,compras){
  const store=crLeer(CR_DESCARTE_KEY);
  store[id]={nombre:nombre,compras:compras,fecha:new Date().toISOString()};
  crGuardarStore(CR_DESCARTE_KEY,store);
  crInit();
}

function crQuitarResuelto(id){
  const store=crLeer(CR_RESUELTO_KEY);
  delete store[id];
  crGuardarStore(CR_RESUELTO_KEY,store);
  crInit();
}

function crReactivarDescartado(id){
  const store=crLeer(CR_DESCARTE_KEY);
  delete store[id];
  crGuardarStore(CR_DESCARTE_KEY,store);
  crInit();
}

function crRenderResueltos(){
  const store=crLeer(CR_RESUELTO_KEY);
  const ids=Object.keys(store);
  const countEl=document.getElementById('cr-resueltos-count');
  if(countEl)countEl.textContent=ids.length;
  const tb=document.getElementById('cr-resueltos');
  if(!tb)return;
  if(!ids.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">Todavía no guardaste ningún teléfono</div>';return;}
  tb.innerHTML=ids.map(function(id){
    const c=store[id];
    return '<div class="table-row" style="grid-template-columns:1fr 70px 50px 130px 70px">'
      +'<span style="font-weight:500">'+c.nombre+'</span>'
      +'<span style="text-align:center;font-size:11px;font-family:\'DM Mono\',monospace;color:var(--gris-dark)">'+id+'</span>'
      +'<span style="text-align:center;font-size:12px">'+c.compras+'</span>'
      +'<span style="font-family:\'DM Mono\',monospace;font-size:12px">'+c.telefono+'</span>'
      +'<button class="btn" style="font-size:10px;padding:2px 6px" onclick="crQuitarResuelto(\''+id+'\')">Quitar</button>'
      +'</div>';
  }).join('');
}

function crRenderDescartados(){
  const store=crLeer(CR_DESCARTE_KEY);
  const ids=Object.keys(store);
  const countEl=document.getElementById('cr-descartados-count');
  if(countEl)countEl.textContent=ids.length;
  const tb=document.getElementById('cr-descartados');
  if(!tb)return;
  if(!ids.length){tb.innerHTML='<div style="padding:20px;text-align:center;color:var(--gris-dark);font-size:13px">Sin descartados</div>';return;}
  tb.innerHTML=ids.map(function(id){
    const c=store[id];
    return '<div class="table-row" style="grid-template-columns:1fr 70px 50px 90px">'
      +'<span style="font-weight:500">'+c.nombre+'</span>'
      +'<span style="text-align:center;font-size:11px;font-family:\'DM Mono\',monospace;color:var(--gris-dark)">'+id+'</span>'
      +'<span style="text-align:center;font-size:12px">'+c.compras+'</span>'
      +'<button class="btn" style="font-size:10px;padding:2px 6px" onclick="crReactivarDescartado(\''+id+'\')">Reactivar</button>'
      +'</div>';
  }).join('');
}

function crCopiarResueltos(){
  const store=crLeer(CR_RESUELTO_KEY);
  const lineas=Object.keys(store).map(function(id){return id+'\t'+store[id].telefono;});
  if(!lineas.length){alert('No hay nada guardado todavía.');return;}
  const texto=lineas.join('\n');
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(function(){alert('Copiado '+lineas.length+' filas (ID + teléfono). Pegalas en la pestaña "Cruce ID-Telefono" de la planilla, columna ID y Teléfono, y avisame para aplicarlas a Ventas.');});
  }else{
    prompt('Copiá este texto (ID + Tab + Teléfono, una fila por línea):',texto);
  }
}

function crToggleResueltos(){
  const wrap=document.getElementById('cr-resueltos-wrap');
  const arrow=document.getElementById('cr-resueltos-arrow');
  const abierto=wrap.style.display!=='none';
  wrap.style.display=abierto?'none':'block';
  arrow.textContent=abierto?'▶':'▼';
}
function crToggleDescartados(){
  const wrap=document.getElementById('cr-descartados-wrap');
  const arrow=document.getElementById('cr-descartados-arrow');
  const abierto=wrap.style.display!=='none';
  wrap.style.display=abierto?'none':'block';
  arrow.textContent=abierto?'▶':'▼';
}
