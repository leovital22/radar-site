(()=>{
const $=id=>document.getElementById(id),GUARDA='vortex-links-sessao';
const SUGESTOES=[
  {titulo:'Página de vendas',url:'https://vortex-ads.netlify.app/',descricao:'Conheça a gestão de tráfego da Vortex'},
  {titulo:'Blog Radar',url:'https://vortexads.online/',descricao:'O que move o mercado'}];
let sessao=null,links=[],editando=null,apagando=null,relogio;
try{sessao=JSON.parse(localStorage.getItem(GUARDA))}catch{}
const guardar=s=>{sessao=s;s?localStorage.setItem(GUARDA,JSON.stringify(s)):localStorage.removeItem(GUARDA)};
const avisar=t=>{$('estado').textContent=t;clearTimeout(relogio);relogio=setTimeout(()=>$('estado').textContent='',3000)};

async function autenticar(tipo,corpo){
  const r=await fetch(BASE+'/auth/v1/token?grant_type='+tipo,{method:'POST',headers:{apikey:CHAVE,'content-type':'application/json'},body:JSON.stringify(corpo)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(d.error_code||d.msg||''),{status:r.status});
  guardar({acesso:d.access_token,renova:d.refresh_token,ate:Date.now()+d.expires_in*1000});
}
function sairDaqui(msg){guardar(null);mostrar(false);document.querySelector('#entrar .erro').textContent=msg||''}
async function api(metodo,consulta='',corpo){
  if(sessao.ate-Date.now()<60000){
    try{await autenticar('refresh_token',{refresh_token:sessao.renova})}
    catch(e){if(e.status)sairDaqui('Sua sessão terminou. Entre de novo.');throw e}
  }
  const r=await fetch(BASE+'/rest/v1/site_links'+consulta,{method:metodo,headers:{apikey:CHAVE,authorization:'Bearer '+sessao.acesso,'content-type':'application/json',prefer:'return=representation'},body:corpo&&JSON.stringify(corpo)});
  if(r.status===401){sairDaqui('Sua sessão terminou. Entre de novo.');throw new Error('401')}
  if(!r.ok)throw new Error(r.status);
  const d=await r.json();
  // o banco devolve lista vazia quando a conta não pode editar
  if(metodo!=='GET'&&!d.length)throw new Error('sem permissão');
  return d;
}
function mostrar(dentro){$('entrar').hidden=dentro;$('painel').hidden=$('sair').hidden=!dentro}

async function carregar(){links=await api('GET','?select=*&order=ordem,criado_em');desenhar()}
async function fazer(acao,ok){
  document.querySelectorAll('#painel button').forEach(b=>b.disabled=true);
  try{await acao();await carregar();avisar(ok);return true}
  catch{avisar('Não deu certo. Tente de novo.');if(sessao)await carregar().catch(()=>{});return false}
  finally{document.querySelectorAll('#caixa button').forEach(b=>b.disabled=false);desenhar()}
}
async function mover(i,d){
  const nova=[...links],[x]=nova.splice(i,1);nova.splice(i+d,0,x);
  await fazer(async()=>{for(const[n,l]of nova.entries())if(l.ordem!==n+1)await api('PATCH','?id=eq.'+l.id,{ordem:n+1})},'Ordem salva');
}
const botao=(texto,classe,fn,rotulo)=>{const b=el('button',{type:'button',className:'claro '+classe});b.append(texto);if(rotulo)b.setAttribute('aria-label',rotulo);b.addEventListener('click',fn);return b};

function desenhar(){
  const u=$('itens');u.replaceChildren();u.hidden=!links.length;
  links.forEach((l,i)=>{
    const info=el('div',{className:'info'},el('b',{textContent:l.titulo}),el('small',{textContent:l.url}));
    if(l.descricao)info.append(el('small',{textContent:l.descricao}));
    const acoes=el('div',{className:'acoes'});
    if(apagando===l.id){
      acoes.append(el('b',{textContent:'Apagar este link?'}),
        botao('Apagar','perigo',()=>{apagando=null;if(editando===l.id)limpar();fazer(()=>api('DELETE','?id=eq.'+l.id),'Link apagado')}),
        botao('Manter','',()=>{apagando=null;desenhar()}));
    }else{
      const c=el('input',{type:'checkbox',checked:l.visivel});
      c.addEventListener('change',()=>fazer(()=>api('PATCH','?id=eq.'+l.id,{visivel:c.checked}),c.checked?'Link visível na página':'Link escondido da página'));
      const sobe=botao(seta('M12 19V5M6 11l6-6 6 6'),'seta',()=>mover(i,-1),'Subir '+l.titulo),desce=botao(seta('M12 5v14M6 13l6 6 6-6'),'seta',()=>mover(i,1),'Descer '+l.titulo);
      sobe.disabled=!i;desce.disabled=i===links.length-1;
      acoes.append(el('label',{className:'chave'},c,'Mostrar na página'),sobe,desce,
        botao('Editar','',()=>preencher(l,l.id),'Editar '+l.titulo),botao('Apagar','',()=>{apagando=l.id;desenhar()},'Apagar '+l.titulo));
    }
    u.append(el('li',{className:'item'+(l.visivel?'':' oculto')},info,acoes));
  });
  const s=$('sugestoes');s.replaceChildren();
  const faltam=editando?[]:SUGESTOES.filter(x=>!links.some(l=>l.url===x.url));
  s.hidden=!faltam.length;
  for(const x of faltam)s.append(botao('Usar: '+x.titulo,'',()=>preencher(x,null)));
}
function preencher(l,id){
  const f=$('form');editando=id;
  f.titulo.value=l.titulo;f.url.value=l.url;f.descricao.value=l.descricao||'';f.querySelector('.erro').textContent='';
  $('titulo-form').textContent=id?'Editar link':'Acrescentar link';$('salvar').textContent=id?'Salvar':'Acrescentar';$('cancelar').hidden=false;
  desenhar();$('caixa').scrollIntoView({block:'center'});f.titulo.focus({preventScroll:true});
}
function limpar(){
  editando=null;$('form').reset();$('form').querySelector('.erro').textContent='';
  $('titulo-form').textContent='Acrescentar link';$('salvar').textContent='Acrescentar';$('cancelar').hidden=true;desenhar();
}
$('cancelar').addEventListener('click',limpar);
$('form').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,erro=f.querySelector('.erro');erro.textContent='';
  const titulo=f.titulo.value.trim();let url=f.url.value.trim();
  if(!titulo){erro.textContent='Escreva o nome do link.';return}
  if(!/^[a-z][a-z0-9+.-]*:/i.test(url))url='https://'+url;
  url=/\s/.test(url)?null:enderecoValido(url);
  if(!url){erro.textContent='Confira o endereço. Ele precisa ser de um site, como https://vortexads.online';f.url.focus();return}
  const dados={titulo,url,descricao:f.descricao.value.trim()||null},id=editando;
  const ok=await fazer(()=>id?api('PATCH','?id=eq.'+id,dados):api('POST','',{...dados,ordem:Math.max(0,...links.map(l=>l.ordem))+1}),id?'Link salvo':'Link acrescentado');
  if(ok)limpar();else erro.textContent='O link não foi salvo. Tente de novo.';
});
async function abrir(){
  await carregar();
  const r=await fetch(BASE+'/rest/v1/rpc/plat_dono',{method:'POST',headers:{apikey:CHAVE,authorization:'Bearer '+sessao.acesso,'content-type':'application/json'},body:'{}'});
  if(r.ok&&await r.json()!==true){sairDaqui('Esta conta não pode editar os links.');return}
  mostrar(true);
}
$('entrar').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,erro=f.querySelector('.erro'),b=f.querySelector('button');erro.textContent='';b.disabled=true;
  try{await autenticar('password',{email:f.email.value.trim(),password:f.senha.value});await abrir();f.senha.value=''}
  catch(x){erro.textContent=x.status===400?'E-mail ou senha incorretos.':'Não foi possível entrar agora. Tente de novo.'}
  b.disabled=false;
});
$('sair').addEventListener('click',()=>{
  if(sessao)fetch(BASE+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:CHAVE,authorization:'Bearer '+sessao.acesso}}).catch(()=>{});
  limpar();sairDaqui('');
});
if(sessao)abrir().catch(()=>{if(sessao)mostrar(false)});else mostrar(false);
})();
