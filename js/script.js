/* ========== DATA (contoh – ganti dengan data resmi, cantumkan sumber & periode) ========== */
const CATS={
 edu:{n:"Education",t:"Pendidikan",ic:"assets/icons/icon-pendidikan.png",d:"Kami peduli dengan akses pendidikan. Inilah komitmen kami terhadap pendidikan di Indonesia.",
  p:[["Paragon Scholarship Program","Beasiswa penuh bagi mahasiswa berprestasi disertai pelatihan kepemimpinan.",2025,"Mahasiswa"],["Inspiring Lecturer Program","Peningkatan kapasitas dosen melalui coaching dan proyek kolaboratif.",2026,"Dosen"],["Novo Club Batch 4","Pengembangan kepemimpinan dan kesiapan karier mahasiswa.",2026,"Mahasiswa"],["Wardah Inspiring Teacher","Pengembangan kompetensi guru melalui pelatihan dan inovasi pembelajaran.",2025,"Guru"]]},
 health:{n:"Health",t:"Kesehatan",ic:"assets/icons/icon-kesehatan.png",d:"Kami peduli dengan kesehatan. Inilah komitmen kami terhadap kesehatan masyarakat.",
  p:[["Paragon Health Initiative","Pemeriksaan kesehatan dan edukasi bagi masyarakat.",2025,"Masyarakat"],["Posyandu Paragon","Dukungan layanan kesehatan ibu dan anak.",2024,"Ibu & anak"],["Edukasi Kesehatan Remaja","Penyuluhan kesehatan di sekolah.",2026,"Pelajar"],["Bantuan Alat Kesehatan","Donasi alat kesehatan untuk fasilitas daerah.",2024,"Puskesmas"]]},
 women:{n:"Woman Empowerment",t:"Pemberdayaan Perempuan",ic:"assets/icons/icon-women-empowerment.png",d:"Kami peduli dengan perempuan. Inilah komitmen kami untuk pemberdayaan perempuan.",
  p:[["Womenpreneur Paragon","Pelatihan keterampilan dan pengembangan usaha perempuan.",2025,"Perempuan pelaku usaha"],["Wardah Beauty Class","Pelatihan keterampilan kecantikan.",2024,"Perempuan muda"],["Literasi Keuangan Perempuan","Edukasi pengelolaan keuangan usaha.",2026,"Ibu rumah tangga"],["Kelas Digital Marketing","Pelatihan pemasaran digital.",2025,"UMKM perempuan"]]},
 env:{n:"Environment",t:"Lingkungan",ic:"assets/icons/icon-lingkungan.png",d:"Kami peduli dengan lingkungan. Inilah komitmen kami terhadap lingkungan yang bersih dan lestari.",
  p:[["Mangrove Plantation & Clean Water","Penanaman mangrove dan bersih-bersih pantai.",2025,"Masyarakat pesisir"],["Akademi Bank Sampah","Pelatihan pengolahan sampah menjadi produk bermanfaat.",2024,"Anggota bank sampah"],["Glow & Green","Kampanye pengumpulan kemasan kosmetik untuk didaur ulang.",2026,"Konsumen"],["Paragon Empties Station","Fasilitas pengumpulan kemasan kosong.",2026,"Konsumen"]]}
};
const KEYS=Object.keys(CATS);
/* Foto dokumentasi: nama program -> berkas di assets/images/projects/ (program tanpa foto memakai placeholder.svg) */
const PHOTOS={
 "Paragon Scholarship Program":"paragon-scholarship-program.jpg",
 "Inspiring Lecturer Program":"inspiring-lecturer-program.jpg",
 "Novo Club Batch 4":"novo-club-batch-4.jpg",
 "Wardah Inspiring Teacher":"wardah-inspiring-teacher.jpg",
 "Paragon Health Initiative":"paragon-health-initiative.jpg",
 "Posyandu Paragon":"posyandu-paragon.jpg",
 "Edukasi Kesehatan Remaja":"edukasi-kesehatan-remaja.jpg",
 "Bantuan Alat Kesehatan":"bantuan-alat-kesehatan.jpg",
 "Womenpreneur Paragon":"womenpreneur-paragon.jpg",
 "Wardah Beauty Class":"wardah-beauty-class.jpg",
 "Mangrove Plantation & Clean Water":"mangrove-plantation-clean-water.jpg",
 "Akademi Bank Sampah":"akademi-bank-sampah.jpg",
 "Glow & Green":"glow-green.jpg",
 "Paragon Empties Station":"paragon-empties-station.jpg",
 "Literasi Keuangan Perempuan":"literasi-keuangan-perempuan.jpg",
 "Kelas Digital Marketing":"kelas-digital-marketing.jpg"
};
const ph=name=>"assets/images/projects/"+(PHOTOS[name]||"placeholder.svg");
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let curCat="edu";

/* ========== NAVIGASI SPA (ganti halaman tanpa reload, via atribut hidden) ========== */
function go(page,anchor){
 $("#navList").classList.remove("is-open");$("#navToggle").setAttribute("aria-expanded","false");
 document.querySelectorAll("[data-page]").forEach(p=>p.hidden=(p.id!=="p-"+page));
 document.querySelectorAll("[data-nav]").forEach(b=>{
  if(b.dataset.nav===(anchor||page))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
 });
 if(page==="category")renderCat();
 const el=anchor&&document.getElementById(anchor);
 if(el)el.scrollIntoView();else window.scrollTo(0,0);
}
function openCat(k){curCat=k;go("category")}

/* ========== MODAL (native <dialog>) ========== */
function info(title,text,src){
 $("#mt").textContent=title;$("#mp").textContent=text;
 const i=$("#mi");
 if(src){i.src=src;i.alt=title;i.hidden=false}else{i.hidden=true}
 $("#modal").showModal();
}

/* ========== RENDER: CSR CATEGORY (Home) + Footer Category ========== */
$("#catCards").innerHTML=KEYS.map(k=>{const c=CATS[k];
 return`<button type="button" class="pillar" data-cat="${k}" aria-label="Buka kategori ${c.n}"><span class="pillar__icon" aria-hidden="true"><img src="${c.ic}" alt="" width="36" height="36"></span><strong class="pillar__title">${c.t}</strong><span class="pillar__text">${c.d}</span><em class="pillar__cta">Klik untuk detail →</em></button>`}).join("");
$("#fCat").innerHTML=KEYS.map(k=>`<li><button type="button" class="footer__link" data-cat="${k}">${CATS[k].n}</button></li>`).join("");

/* ========== RENDER: BEST PROGRAM ========== */
$("#bestCards").innerHTML=KEYS.map(k=>{const c=CATS[k],p=c.p[0];
 return`<article class="card"><img class="card__img" src="${ph(p[0])}" alt="${esc(p[0])}" width="260" data-info="${esc(p[0])}|${esc(p[1])}" data-src="${ph(p[0])}"><div class="card__body"><p><span class="badge">${c.t}</span></p><h3 class="card__title">${esc(p[0])}</h3><p class="card__text">${esc(p[1])}</p><button type="button" class="link-btn" data-cat="${k}">Selengkapnya →</button></div></article>`}).join("");

/* ========== RENDER: PHOTOS GALLERY (ringkasan Home & halaman Gallery) ========== */
const PH=[];KEYS.forEach(k=>CATS[k].p.forEach((p,i)=>PH.push({k,t:p[0],y:p[2],s:k+i})));
const figure=f=>`<figure class="photo"><img class="photo__img" src="${ph(f.t)}" alt="${esc(f.t)}" width="220" loading="lazy" tabindex="0" data-info="${esc(f.t)}|${CATS[f.k].t} • ${f.y}. Dokumentasi kegiatan." data-src="${ph(f.t)}"><figcaption class="photo__cap">${esc(f.t)}</figcaption></figure>`;
$("#homeGal").innerHTML=KEYS.map(k=>figure(PH.find(f=>f.k===k))).join("");

let galCat="all",galPage=1;const PER=8;
function renderGal(){
 const q=$("#galQ").value.toLowerCase(),y=$("#galYear").value;
 const list=PH.filter(f=>(galCat==="all"||f.k===galCat)&&(y==="all"||String(f.y)===y)&&f.t.toLowerCase().includes(q));
 const pages=Math.max(1,Math.ceil(list.length/PER));galPage=Math.min(galPage,pages);
 $("#galGrid").innerHTML=list.slice((galPage-1)*PER,galPage*PER).map(figure).join("")||"<p>Foto tidak ditemukan.</p>";
 let h=`<button type="button" ${galPage==1?"disabled":""} data-pg="${galPage-1}">‹ Sebelumnya</button> `;
 for(let i=1;i<=pages;i++)h+=`<button type="button" data-pg="${i}" ${i==galPage?'aria-current="page"':""}>${i}</button> `;
 $("#pager").innerHTML=h+`<button type="button" ${galPage==pages?"disabled":""} data-pg="${galPage+1}">Berikutnya ›</button>`;
}
function renderChips(){
 $("#galChips").innerHTML=[["all","Semua"],...KEYS.map(k=>[k,CATS[k].t])].map(([k,n])=>`<button type="button" class="chip-btn" data-gc="${k}" aria-pressed="${k===galCat}">${n}</button>`).join("");
}
$("#galYear").innerHTML='<option value="all">Semua tahun</option>'+[2024,2025,2026].map(y=>`<option>${y}</option>`).join("");
$("#galChips").onclick=e=>{const b=e.target.closest("[data-gc]");if(!b)return;galCat=b.dataset.gc;galPage=1;renderChips();renderGal()};
$("#pager").onclick=e=>{const b=e.target.closest("[data-pg]");if(b&&!b.disabled){galPage=+b.dataset.pg;renderGal()}};
$("#galQ").oninput=()=>{galPage=1;renderGal()};
$("#galYear").onchange=()=>{galPage=1;renderGal()};
renderChips();renderGal();

/* ========== RENDER: ANNUAL REPORT CSR ========== */
$("#reports").innerHTML=[[2025,"4.9 MB"],[2024,"4.5 MB"],[2023,"4.1 MB"],[2022,"5.2 MB"],[2021,"4.2 MB"],[2020,"7.8 MB"]].map(([y,s])=>
 `<article class="report-card"><h3>Sustainability Report ${y}</h3><p>Ukuran data: ${s} (PDF)</p><div class="report-card__actions"><button type="button" class="btn btn--sm btn--outline" data-info="Download Indonesian Version|Mengunduh Sustainability Report ${y} (PDF, ${s}) versi Indonesia.">Indonesia ↓</button><button type="button" class="btn btn--sm btn--outline" data-info="Download English Version|Mengunduh Sustainability Report ${y} (PDF, ${s}) versi English.">English ↓</button></div></article>`).join("");

/* ========== MENU CATEGORY: tab, program utama, daftar program ========== */
function renderCat(){
 const c=CATS[curCat];
 $("#crumbCat").textContent=c.n;
 $("#catTitle").textContent="CSR IN "+c.n.toUpperCase();
 $("#tabs").innerHTML=KEYS.map(k=>`<button type="button" class="tab" role="tab" aria-selected="${k===curCat}" data-cat="${k}">${CATS[k].t}</button>`).join("");
 const p=c.p[0];
 $("#feat").innerHTML=`<img class="feature__img" src="${ph(p[0])}" alt="${esc(p[0])}" width="360" tabindex="0" data-info="${esc(p[0])}|Dokumentasi program (${p[2]})." data-src="${ph(p[0])}"><div class="feature__body"><p><span class="badge">${c.t}</span></p><h2>${esc(p[0])}</h2><p>${esc(p[1])}</p><ul class="feature__stats"><li><strong>150K+</strong><span>Penerima Manfaat</span></li><li><strong>34</strong><span>Provinsi</span></li><li><strong>${p[2]}</strong><span>Tahun Mulai</span></li></ul><button type="button" class="btn btn--block" data-info="Unduh Publikasi Terkait|Mengunduh publikasi ${esc(p[0])}.">Unduh Publikasi Terkait</button></div>`;
 const ys=[...new Set(c.p.map(x=>x[2]))].sort();
 $("#yearSel").innerHTML='<option value="all">Semua tahun</option>'+ys.map(y=>`<option>${y}</option>`).join("");
 $("#progQ").value="";
 renderProg();
}
function renderProg(){
 const c=CATS[curCat],y=$("#yearSel").value,q=$("#progQ").value.toLowerCase();
 $("#progList").innerHTML=c.p.filter(p=>(y==="all"||String(p[2])===y)&&p[0].toLowerCase().includes(q)).map((p,i)=>
  `<article class="card"><img class="card__img" src="${ph(p[0])}" alt="${esc(p[0])}" width="260" tabindex="0" data-info="${esc(p[0])}|${esc(p[1])}" data-src="${ph(p[0])}"><div class="card__body"><h3 class="card__title">${esc(p[0])}</h3><p class="chips"><span class="chip">Tahun ${p[2]}</span><span class="chip chip--alt">Target: ${esc(p[3])}</span></p><p class="card__text">${esc(p[1])}</p><button type="button" class="link-btn" data-info="Publikasi Program|Membuka publikasi terkait ${esc(p[0])}.">Publikasi Program ini →</button></div></article>`).join("")||"<p>Program tidak ditemukan.</p>";
}
$("#yearSel").onchange=renderProg;
$("#progQ").oninput=renderProg;

/* ========== EVENT DELEGATION (menu, ikon, gambar, tombol) ========== */
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-go],[data-cat],[data-info]");if(!t)return;
 if(t.dataset.cat)return openCat(t.dataset.cat);
 if(t.dataset.go)return go(t.dataset.go,t.dataset.anchor);
 const [a,b]=t.dataset.info.split("|");
 info(a,b,t.dataset.src||(t.tagName==="IMG"?t.src:null));
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("img[data-info]"))e.target.click()});

/* ========== PENCARIAN NAVBAR ========== */
$("#searchBtn").onclick=()=>{const s=$("#searchbox");s.hidden=!s.hidden;if(!s.hidden)$("#q").focus()};
$("#q").onkeydown=e=>{if(e.key==="Enter"){curCat="edu";go("category");$("#progQ").value=e.target.value;renderProg()}};

/* ========== FORM KONTAK ========== */
$("#form").onsubmit=e=>{
 e.preventDefault();
 if(!$("#n1").value||!$("#em").value||!$("#em").validity.valid)return info("Form belum lengkap","Isi Nama Depan dan Email yang valid.");
 info("Pesan terkirim","Terima kasih, "+$("#n1").value+". Tim CSR akan membalas dalam 1–3 hari kerja.");
 e.target.reset();
};
/* ========== MENU MOBILE ========== */
$("#navToggle").onclick=e=>{const o=$("#navList").classList.toggle("is-open");e.currentTarget.setAttribute("aria-expanded",o)};

/* ========== INISIALISASI ========== */
go("home");