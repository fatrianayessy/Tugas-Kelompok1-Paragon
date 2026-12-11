# Paragon CSR – Prototype Website

Prototipe website CSR (*Corporate Social Responsibility*) **PT Paragon Technology and Innovation (ParagonCorp)**. Website ini menampilkan empat pilar program CSR (Pendidikan, Kesehatan, Pemberdayaan Perempuan, Lingkungan), galeri foto kegiatan, laporan tahunan, dan halaman kontak.

Prototipe ini berupa **single-page application** sederhana: berpindah halaman tidak memuat ulang browser. Dibangun hanya dengan HTML5, CSS3, dan Vanilla JavaScript, tanpa framework (tanpa Tailwind, Bootstrap, React, dan sebagainya).

---

## Daftar Isi

1. [Fitur](#fitur)
2. [Teknologi](#teknologi)
3. [Struktur Folder](#struktur-folder)
4. [Cara Menjalankan](#cara-menjalankan)
5. [Struktur Halaman](#struktur-halaman)
6. [Cara Kerja Singkat](#cara-kerja-singkat)
7. [Mengubah Konten](#mengubah-konten)
8. [Panduan Desain](#panduan-desain)
9. [Requirements](#requirements)
10. [Aksesibilitas](#aksesibilitas)

---

## Fitur

- **Navigasi tanpa reload.** Menu Home, Overview, Category, Photos Gallery, Report, dan Contact Us mengganti konten halaman lewat atribut `hidden`.
- **Halaman Category dinamis.** Tab untuk empat pilar CSR, program utama, serta daftar program yang bisa difilter berdasarkan **tahun** dan **kata kunci**.
- **Galeri foto.** Filter per kategori (chip), tahun, pencarian, dan *pagination* (8 foto per halaman).
- **Pencarian di navbar.** Ikon kaca pembesar membuka kotak pencarian program.
- **Modal informasi.** Gambar dan tombol yang diklik membuka dialog (`<dialog>` bawaan HTML) berisi informasi atau simulasi aksi, misalnya unduh laporan.
- **Form kontak.** Validasi sederhana (Nama Depan dan Email wajib), lalu menampilkan pesan konfirmasi.
- **Menu mobile.** Tombol hamburger (☰) pada layar kecil.
- **Responsif.** Pendekatan *mobile first* dengan breakpoint 768px dan 1024px.

## Teknologi

| Teknologi | Kegunaan |
|---|---|
| HTML5 semantik | Struktur halaman (`header`, `nav`, `main`, `section`, `article`, `footer`, `dialog`) |
| CSS3 (`base.css` + `components.css`) | Tampilan, tata letak (Grid/Flexbox), dan *design tokens* lewat CSS variables |
| Vanilla JavaScript (`script.js`) | Navigasi SPA, render data, filter, modal, dan form |
| Google Fonts – Noto Serif | Font judul (satu-satunya sumber daya eksternal) |

## Struktur Folder

```
paragon-csr/
├── coba_coba.html          # Halaman utama (semua halaman SPA ada di sini)
├── css/
│   ├── base.css            # Design tokens, reset, elemen dasar, form, helper aksesibilitas
│   └── components.css      # Komponen: navbar, hero, kartu, galeri, footer, modal, dll.
├── js/
│   └── script.js           # Data program, navigasi SPA, render, event, form
└── assets/
    ├── icons/              # Ikon pilar CSR, kontak, dan pencarian (PNG)
    └── images/
        ├── hero-paragon-corp.jpg
        ├── logo-paragon-corp.png
        └── projects/       # Foto dokumentasi tiap program + placeholder.svg
```

## Cara Menjalankan

Tidak perlu instalasi atau proses *build*.

1. Buka `index.html` di VS Code 
2. Aktifkan ekstensi **Live Server** dan langsung buka melalui **Live Server** 

Koneksi internet diperlukan agar font **Noto Serif** termuat. Tanpa internet, font akan beralih ke Georgia.

## Struktur Halaman

Struktur mengikuti *sitemap* dan *wireframe* proyek. Setiap halaman adalah elemen `<div data-page>` di dalam `<main>`; hanya satu yang tampil pada satu waktu.

| ID | Halaman | Isi |
|---|---|---|
| `#p-home` | **Home** | Hero, About Us, Our Goals, Our Achievement, CSR Category, Best Program, Photos Gallery (ringkasan), CSR Annual Report |
| `#p-category` | **Category** | Breadcrumb, tab pilar, program utama, Daftar Program (filter tahun dan pencarian) |
| `#p-gallery` | **Photos Gallery** | Chip kategori, filter tahun, pencarian, grid foto, *pagination* |
| `#p-contact` | **Contact Us** | Kartu kontak (email, telepon, fax, alamat), form pesan, lokasi kantor, tautan media sosial |

Elemen yang dipakai bersama semua halaman:

- **Navigation Bar:** logo, Home, Overview, Category, Photos Gallery, Report, Contact Us, dan pencarian.
- **Footer:** informasi kontak, daftar kategori, tautan cepat, media sosial, dan hak cipta.
- **Modal:** dialog informasi yang dipakai ulang oleh seluruh elemen interaktif.

## Cara Kerja Singkat

**Navigasi SPA.** Elemen dengan atribut `data-go="nama-halaman"` (dan opsional `data-anchor="id"`) dipasangi *event delegation* di `script.js`. Fungsi `go()` menyembunyikan semua `[data-page]`, menampilkan halaman tujuan, lalu menggulir ke anchor bila ada.

**Atribut data yang dipakai:**

| Atribut | Fungsi |
|---|---|
| `data-go` | Pindah ke halaman (`home`, `category`, `gallery`, `contact`) |
| `data-anchor` | Gulir ke bagian tertentu (`overview`, `report`) |
| `data-cat` | Buka halaman Category untuk pilar tertentu (`edu`, `health`, `women`, `env`) |
| `data-info` | Tampilkan modal. Formatnya `"Judul\|Isi pesan"` |
| `data-src` | Gambar yang ditampilkan di modal |

**Render dinamis.** Kartu pilar, Best Program, galeri, laporan, dan daftar program dibuat dari objek data `CATS` di `script.js`, sehingga konten cukup diubah di satu tempat.

## Mengubah Konten

### Menambah atau mengubah program

Edit objek `CATS` di `js/script.js`. Setiap program berupa larik:

```js
["Nama Program", "Deskripsi singkat", tahun, "Target penerima"]
```

Contoh:

```js
["Paragon Scholarship Program", "Beasiswa penuh bagi mahasiswa berprestasi...", 2025, "Mahasiswa"]
```

Program pertama (`p[0]`) di setiap kategori otomatis menjadi **Best Program** dan **program utama** di halaman Category.

### Menambah foto program

1. Simpan foto di `assets/images/projects/`.
2. Daftarkan di objek `PHOTOS` pada `script.js`:
   ```js
   "Nama Program": "nama-file.jpg"
   ```
3. Program tanpa foto otomatis memakai `placeholder.svg`.

### Mengubah laporan tahunan

Edit larik `[tahun, "ukuran"]` pada bagian `RENDER: ANNUAL REPORT CSR` di `script.js`.

### Mengubah teks statis

About Us, Our Goals, Our Achievement, data kontak, dan footer ada langsung di `index.html`.

## Panduan Desain

Token desain berada di `:root` pada `css/base.css`, mengacu pada *Paragon design guideline*.

| Token | Nilai | Pemakaian |
|---|---|---|
| `--blue` | `#215AA8` | Judul, tautan, ikon, tombol |
| `--navy` | `#145083` | Navigation bar dan footer |
| `--soft` | `#90ACD3` | Dekorasi saja (tidak untuk teks) |
| `--ink` | `#0C0C0C` | Teks isi |
| `--sky` | `#D4E7F7` | Latar bagian dan kartu |
| `--head` | Noto Serif, Georgia | Font judul |
| `--body` | Arial, Helvetica | Font isi |

Prinsip yang diterapkan: halaman dominan putih dengan pita biru muda antar-bagian, maksimal jenis font, dan teks putih hanya di atas warna yang terasa kontrasnya .

## Requirements

Website ini dibangun dan diuji berdasarkan standar teknis berikut:

- **HTML5 & CSS3 Terpisah:** Struktur markup HTML dan stylesheet CSS dipisahkan untuk memudahkan pemeliharaan kode.
- **Browser:** Google Chrome dan Mozilla Firefox.
- **Responsivitas Viewport (CSS Pixel):** Tidak terdapat *horizontal scroll* pada ukuran layar:
  - Ponsel kecil: `360px`
  - Ponsel: `390px`
  - Tablet: `768px`
  - Desktop: `1366px`
- **Validasi & Performa:**
  - Lolos validasi **W3C Markup Validation Service** (bebas error HTML).
  - Skor audit **Lighthouse** minimal **90** pada kategori *Accessibility* dan *Best Practices*.
  - Waktu muat halaman (*page load*) ≤ 3 detik pada koneksi normal.
  - Mendukung navigasi keyboard menggunakan tombol `Tab` dan `Enter` dengan indikator *focus visible* yang jelas.

## Aksesibilitas

Fitur yang sudah diterapkan di kode untuk memenuhi requirements di atas:

- **Skip link** "Lewati ke konten utama" di awal halaman.
- **Landmark semantik** dan label ARIA (`aria-label`, `aria-expanded`, `aria-current`, `aria-selected`, `aria-pressed`).
- **Indikator fokus** lewat `:focus-visible` (outline 3px; putih pada navbar dan footer).
- **Navigasi keyboard:** menu berupa `<button>`; gambar interaktif memiliki `tabindex="0"` dan bisa diaktifkan dengan `Enter`.
- **Teks alternatif** (`alt`) pada gambar informatif; ikon dekoratif memakai `alt=""`.
- **Label form** terhubung ke input (`for` dan `id`); kelas `.sr-only` untuk label yang disembunyikan secara visual.
- **Tautan eksternal** memakai `rel="noopener noreferrer"` dan keterangan "tab baru" bagi pembaca layar.
- **Kontras warna** dijaga sesuai WCAG AA (lihat catatan kontras di `base.css`).
- **`prefers-reduced-motion`** dihormati: animasi dikurangi bagi pengguna yang memintanya.
- Gambar memiliki atribut `width`/`height` dan `loading="lazy"` pada galeri untuk menekan pergeseran tata letak dan waktu muat.

## Cara Menguji Requirements

1. **Validasi HTML:** unggah `index.html` ke [validator.w3.org](https://validator.w3.org/#validate_by_upload).
2. **Lighthouse:** Chrome → DevTools (`F12`) → tab *Lighthouse* → pilih *Accessibility* dan *Best Practices* → *Analyze page load*.
3. **Responsivitas:** DevTools → *Toggle device toolbar* (`Ctrl+Shift+M`) → atur lebar 360, 390, 768, dan 1366 px lalu pastikan tidak ada *scroll* horizontal.
4. **Keyboard:** tekan `Tab` dari awal halaman; pastikan semua elemen interaktif terjangkau, fokusnya terlihat jelas, dan `Enter` mengaktifkannya.
5. **Waktu muat:** tab *Network* di DevTools dengan *throttling* "Fast 3G" atau "Slow 4G" untuk simulasi koneksi normal.

## Community Code of Conduct

Repositori ini digunakan sebagai ruang eksperimen akademik **Kelompok 1 Kelas MICE 3A** Politeknik Negeri Jakarta untuk memenuhi tugas Ujian Akhir Semester (UAS) mata kuliah Pemrograman. 

## Contributions

Kontribusi pengembangan kode, penyusunan aset visual, serta pengujian fungsional dilakukan oleh anggota **Kelompok 1 (MICE 3A)**:

* **Nikeisha Aqilah Dhia** (`2505413005`)
* **Zefanya Permata Marbun** (`2505413004`)     `
* **Paramitha Nuraini Maulida** (`2505413027`)
* **Adam Reyhan Herlambang** (`2505413065`)
* **Fatriana Yessy** (`2505413069`)
* **Nakhwa Khalisha** (`2505413038`)

---

## License

Proyek ini disusun dan dipublikasikan untuk keperluan tugas **Ujian Akhir Semester (UAS)** mata kuliah Pemrograman Web Statis di Politeknik Negeri Jakarta. Seluruh identitas merek, logo, dan informasi program CSR yang dicantumkan merupakan hak milik **ParagonCorp** dan digunakan semata-mata untuk tujuan pembelajaran.
