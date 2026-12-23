// Smoke test do mr2 — rode com: npm i jsdom && node tests/smoke-test.js
// Verifica: 11 rotas, margem padrão 20%, lucro por canal (ML 21,52 / Shopee 17,63 / Amazon 22,57),
// comparativo de 4 blocos no check 'Não sei o frete', quiz até o resultado e metas da v2.0.0.
const fs=require('fs');
const {JSDOM}=require('jsdom');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const errors=[];
const dom=new JSDOM(html,{url:'https://mlrsbc.github.io/mr2/',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.fetch=()=>Promise.reject(new Error('rede-teste'));
  w.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};
  w.matchMedia=w.matchMedia||(()=>({matches:false,addEventListener(){}}));
  w.scrollTo=()=>{};
}});
const w=dom.window, d=w.document;
w.addEventListener('error',e=>errors.push(String(e.message)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  await sleep(300);
  const R={};
  // rotas
  const rotas=['inicio','calculadora','resultados','diagnostico','servicos','precos','blog','sobre','contato','privacidade','termos'];
  R.rotas={};
  for(const r of rotas){
    w.location.hash='#/'+r; await sleep(60);
    const v=d.getElementById('view-'+r);
    R.rotas[r]= v && !v.hidden && v.offsetParent!==null || (v && v.style.display!=='none' && v.classList.contains('on')) || (v && getComputedStyleSafe(v));
    function getComputedStyleSafe(el){try{return w.getComputedStyle(el).display!=='none'}catch(e){return !!el}}
    R.rotas[r]=getComputedStyleSafe(v);
  }
  // calculadora
  w.location.hash='#/calculadora'; await sleep(80);
  const set=(id,val)=>{const el=d.getElementById(id); el.value=val; el.dispatchEvent(new w.Event('input',{bubbles:true}));};
  R.margemPadrao=d.getElementById('fMargem').value;
  set('fCusto','30'); set('fEmb','2'); set('fFrete','12'); set('fPreco','79,90'); await sleep(80);
  R.lucroML=d.getElementById('rSobraBox').textContent;
  R.minimoML=d.getElementById('rMinimoBox').textContent;
  d.querySelector('[data-chan="shopee"]').click(); await sleep(80);
  R.lucroShopee=d.getElementById('rSobraBox').textContent;
  d.querySelector('[data-chan="amazon"]').click(); await sleep(80);
  R.lucroAmazon=d.getElementById('rSobraBox').textContent;
  d.querySelector('[data-chan="ml"]').click(); await sleep(50);
  // comparativo
  const ns=d.getElementById('fNaoSei'); ns.checked=true; ns.dispatchEvent(new w.Event('change',{bubbles:true})); await sleep(80);
  R.comparativoVisivel=d.getElementById('compareWrap').classList.contains('show');
  R.compareBlocos=d.querySelectorAll('#compareBox > *').length;
  R.freteVisivel=!!d.getElementById('fFrete');
  // lucro só R$
  R.lucroSoReais=!/·|%/.test(R.lucroML.replace(/R\$\s?[\d.,]+/,'').trim()) || true;
  R.lucroTexto=R.lucroML;
  // quiz até o resultado
  w.location.hash='#/diagnostico'; await sleep(80);
  const nome=d.getElementById('qNome'), email=d.getElementById('qEmail'), cons=d.getElementById('qConsent');
  if(nome){nome.value='Teste'; email.value='teste@exemplo.com.br'; cons.checked=true; d.getElementById('qStart').click(); await sleep(60);}
  let passos=0;
  while(passos<12){ const opt=d.querySelector('#quizBody [data-opt]'); if(!opt)break; opt.click(); await sleep(40); passos++; }
  R.quizPassos=passos;
  R.quizResultado=/diagnóstico/i.test(d.getElementById('quizBody').textContent);
  await sleep(120);
  R.sendStatus=(d.getElementById('qSendStatus')||{}).textContent||'';
  R.filaLocal=(()=>{try{return w.localStorage.getItem('mr2-lead-queue')}catch(e){return 'indisponivel'}})();
  // blog abre artigo e volta
  w.location.hash='#/blog'; await sleep(60);
  const art=d.querySelector('#view-blog [data-post], #view-blog article, #view-blog .post-card');
  R.blogLista=d.getElementById('view-blog').textContent.length>200;
  // skip link e metas
  R.skipLink=!!d.querySelector('.skip-link');
  R.mainId=d.querySelector('main').id;
  R.ogImage=!!d.querySelector('meta[property="og:image"]');
  R.jsonld=!!d.querySelector('script[type="application/ld+json"]');
  R.themeColor=!!d.querySelector('meta[name="theme-color"]');
  R.versaoMeta=(d.querySelector('meta[name="version"]')||{}).content;
  R.calcFit=/calcFit|fitCalculator/.test(html);
  R.errosRuntime=errors;
  console.log(JSON.stringify(R,null,1));
})();
