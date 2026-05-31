<script>
/* Language */
const langs = {
  ru:{title:'Спецтехника рядом — <span style="color:var(--gold)">найди, арендуй, купи</span> по всему Кыргызстану',sub:'Единый цифровой рынок спецтехники и коммерческого транспорта — быстрый, прозрачный и доступный.',post:'Разместить объявление',find:'Найти технику'},
  ky:{title:'Кыргызстан боюнча техника <span style="color:var(--gold)">сатуу жана ижарага берүү</span>',sub:'Единый цифровой рынок спецтехники и транспорта — быстрый, прозрачный и доступный.',post:'Жарнама жайгаштыруу',find:'Техника табуу'},
  en:{title:'Buy, sell & <span style="color:var(--gold)">rent equipment</span> across Kyrgyzstan',sub:'The largest marketplace for heavy equipment, trucks and spare parts.',post:'Post listing',find:'Find equipment'}
};
function setLang(l){
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
  const t=langs[l];
  document.getElementById('hero-title').innerHTML=t.title;
  document.getElementById('hero-sub').textContent=t.sub;
  document.getElementById('btn-post').textContent=t.post;
  document.getElementById('btn-find').textContent=t.find;
}

/* FAQ */
function toggleFaq(el){
  el.classList.toggle('open');
  const a=el.nextElementSibling;
  a.classList.toggle('open');
}

/* Fav */
function toggleFav(btn){
  btn.classList.toggle('faved');
  btn.querySelector('i').style.color = btn.classList.contains('faved') ? 'var(--gold)' : '';
}

/* Modal */
function openModal(){document.getElementById('modal').classList.add('open');document.body.style.overflow='hidden'}
function closeModal(){document.getElementById('modal').classList.remove('open');document.body.style.overflow=''}
function closeOnOverlay(e){if(e.target===document.getElementById('modal'))closeModal()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* Type toggle */
function setType(btn,type){
  document.querySelectorAll('.type-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('rent-price-group').style.display = type==='rent'?'block':'none';
}

/* Plan */
function selectPlan(el){
  document.querySelectorAll('.plan-card').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected');
}

/* Photos */
function showPhotoCount(input){
  const el=document.getElementById('photo-count');
  if(input.files.length){el.textContent='Выбрано фото: '+input.files.length;el.style.display='block'}
  else{el.style.display='none'}
}

/* Submit */
function submitForm(){
  const title=document.getElementById('f-title').value.trim();
  const phone=document.getElementById('f-phone').value.trim();
  if(!title){alert('Введите заголовок объявления');return}
  if(!phone){alert('Введите номер телефона');return}
  closeModal();
  setTimeout(()=>{
    const n=document.createElement('div');
    n.style.cssText='position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:#14532d;color:#4ade80;border:1px solid #16a34a;padding:14px 24px;border-radius:10px;font-size:14px;font-weight:500;z-index:999;display:flex;align-items:center;gap:8px';
    n.innerHTML='<i class="ti ti-check" style="font-size:18px"></i> Объявление отправлено на модерацию!';
    document.body.appendChild(n);
    setTimeout(()=>n.remove(),3500);
  },200);
}

const burger = document.querySelector(".burger");
const mobileMenu = document.querySelector(".mobile-menu");

burger.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

document
  .querySelectorAll(".mobile-menu a")
  .forEach(link => {

    link.addEventListener("click", () => {

      mobileMenu.classList.remove("active");

    });

});

</script>