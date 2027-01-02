// Chave pública do Supabase: só lê os links visíveis. Quem edita é definido no banco.
const BASE='https://zszrcaojucwiyzbfdemm.supabase.co',CHAVE='sb_publishable_bRvZMU9VaYlPYpdX81yc1A_6SSEx9_7';
const el=(tag,props={},...filhos)=>{const e=Object.assign(document.createElement(tag),props);e.append(...filhos);return e};
const seta=d=>{const n='http://www.w3.org/2000/svg',s=document.createElementNS(n,'svg'),p=document.createElementNS(n,'path');
  s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
  for(const[k,v]of Object.entries({d,fill:'none',stroke:'currentColor','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(k,v);
  s.append(p);return s};
const enderecoValido=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)&&x.hostname.includes('.')?x.href:null}catch{return null}};
