{
/* ===== 사이트 설정: 여기만 고치면 전 페이지에 반영됩니다 ===== */
const SITE={
  insta:'ssuni_pumpkinhouse',         // 인스타 계정 아이디(12/14 확정)
  price:79000,                          // 핸드북 판매가(원). 판매 페이지 가격과 같게
  storeUrl:'https://www.latpeed.com/products/WD5vF',                          // 라피드 판매 페이지 주소. 비어 있으면 '오픈 준비 중'으로 표시
  storeName:'라피드'
};
/* ============================================================ */
const won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-price]').forEach(e=>e.textContent=won(SITE.price));
document.querySelectorAll('[data-insta]').forEach(e=>{e.href='https://www.instagram.com/'+SITE.insta+'/';if(e.dataset.insta==='text')e.textContent='@'+SITE.insta});
document.querySelectorAll('[data-buy]').forEach(e=>{
  if(SITE.storeUrl){e.href=SITE.storeUrl;e.target='_blank';e.rel='noopener';e.textContent=SITE.storeName+'에서 구매하기'}
  else{e.removeAttribute('href');e.setAttribute('aria-disabled','true');e.style.opacity=.55;e.style.cursor='default';e.textContent='오픈 준비 중'}
});
const f=document.querySelector('footer');
if(f){
  f.innerHTML=`<div class="wrap">
  <div><b>쑤니의 펌킨하우스</b><br>실제 고양이 쑤니의 하루를 AI로 만든 3D 애니메이션으로 기록합니다.</div>
  <div><a data-insta href="https://www.instagram.com/${esc(SITE.insta)}/">인스타그램</a><a href="handbook.html">제작 핸드북</a></div>
  <div>운영: 링크엠(LinkM) · 핸드북 결제·환불은 ${esc(SITE.storeName)} 판매 페이지 규정을 따릅니다.<br>© 2026 링크엠. 모든 영상은 AI 도구로 제작되었습니다.</div></div>`;
}
}
