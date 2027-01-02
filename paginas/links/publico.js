(async()=>{
  const lista=document.getElementById('lista'),aviso=document.getElementById('aviso');
  try{
    const r=await fetch(BASE+'/rest/v1/site_links?select=titulo,descricao,url&visivel=is.true&order=ordem,criado_em',{headers:{apikey:CHAVE}});
    if(!r.ok)throw r.status;
    for(const l of await r.json()){
      const url=enderecoValido(l.url);if(!url)continue;
      const t=el('span',{},el('b',{textContent:l.titulo}));
      if(l.descricao)t.append(el('small',{textContent:l.descricao}));
      lista.append(el('li',{},el('a',{href:url},t,seta('M5 12h14M13 6l6 6-6 6'))));
    }
    aviso.textContent=lista.children.length?'':'Os links entram aqui em breve.';
  }catch{aviso.textContent='Não foi possível carregar os links. Atualize a página.'}
  aviso.hidden=!aviso.textContent;
})();
