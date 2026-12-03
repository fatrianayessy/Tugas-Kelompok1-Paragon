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
