{
/* ===== 사이트 설정: 여기만 고치면 전 페이지에 반영됩니다 ===== */
const SITE={
  insta:'ssuni_pumpkinhouse',         // 인스타 계정 아이디(12/14 확정)
  ko:{                                  // 한국어 페이지(라피드, 원화)
    price:79000,                        // 핸드북 판매가(원). 라피드 판매 페이지 가격과 같게
    storeUrl:'https://www.latpeed.com/products/ygS9o',   // 라피드 판매 페이지 주소. 비면 '오픈 준비 중'
    storeName:'라피드'
  },
  en:{                                  // 영어 페이지(/en/, 해외 결제)
    price:55,                           // 핸드북 판매가(달러). 검로드 상품 가격과 같게
    storeUrl:'',                        // 검로드 상품 주소(예: https://아이디.gumroad.com/l/sooni). 비면 'Opening soon'
    storeName:'Gumroad'
  }
};
/* ============================================================ */
const lang=document.documentElement.lang==='en'?'en':'ko';
const C=SITE[lang];
const fmt=lang==='en'?(n=>'$'+n):(n=>n.toLocaleString('ko-KR')+'원');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-price]').forEach(e=>e.textContent=fmt(C.price));
document.querySelectorAll('[data-insta]').forEach(e=>{e.href='https://www.instagram.com/'+SITE.insta+'/';if(e.dataset.insta==='text')e.textContent='@'+SITE.insta});
document.querySelectorAll('[data-buy]').forEach(e=>{
  const label=e.dataset.buy||(lang==='en'?'Get the handbook':C.storeName+'에서 구매하기');
  if(C.storeUrl){e.href=C.storeUrl;e.textContent=label;
    if(/gumroad\.com/.test(C.storeUrl)){e.classList.add('gumroad-button')}else{e.target='_blank';e.rel='noopener'}}
  else{e.removeAttribute('href');e.setAttribute('aria-disabled','true');e.style.opacity=.55;e.style.cursor='default';e.textContent=e.dataset.buy?(lang==='en'?'Soon':'준비 중'):(lang==='en'?'Opening soon':'오픈 준비 중')}
});
if(C.storeUrl&&/gumroad\.com/.test(C.storeUrl)){const s=document.createElement('script');s.src='https://gumroad.com/js/gumroad.js';s.async=true;document.body.appendChild(s)}
document.querySelectorAll('[data-lang]').forEach(e=>e.addEventListener('click',()=>{try{localStorage.setItem('lang',e.dataset.lang)}catch(_){}}));
const f=document.querySelector('footer');
if(f){
  f.innerHTML=lang==='en'?`<div class="wrap">
  <div><b>Sooni's Pumpkin House</b><br>The everyday life of Sooni, a real cat, told as AI-made 3D animation.</div>
  <div><a data-insta href="https://www.instagram.com/${esc(SITE.insta)}/">Instagram</a><a href="handbook.html">Production Handbook</a><a href="../index.html" data-lang="ko" lang="ko">한국어</a></div>
  <div>Run by LinkM, South Korea. Payments, taxes and refunds for the handbook are handled by ${esc(C.storeName)}.<br>© 2026 LinkM. All videos are made with AI tools.</div></div>`
  :`<div class="wrap">
  <div><b>쑤니의 펌킨하우스</b><br>실제 고양이 쑤니의 하루를 AI로 만든 3D 애니메이션으로 기록합니다.</div>
  <div><a data-insta href="https://www.instagram.com/${esc(SITE.insta)}/">인스타그램</a><a href="handbook.html">제작 핸드북</a><a href="en/" data-lang="en" lang="en">English</a></div>
  <div>운영: 링크엠(LinkM) · 핸드북 결제·환불은 ${esc(C.storeName)} 판매 페이지 규정을 따릅니다.<br>© 2026 링크엠. 모든 영상은 AI 도구로 제작되었습니다.</div></div>`;
  f.querySelectorAll('[data-lang]').forEach(e=>e.addEventListener('click',()=>{try{localStorage.setItem('lang',e.dataset.lang)}catch(_){}}));
}
}
