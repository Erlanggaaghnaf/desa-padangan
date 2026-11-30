# Website Resmi Desa Padangan

Website informasi dan layanan digital untuk Desa Padangan, Kecamatan Ngantru, Kabupaten Tulungagung. Website ini menjadi pusat informasi desa yang dapat diakses masyarakat secara online, sekaligus menyediakan panel administrator untuk mengelola konten dan data website.

> **Status dokumentasi:** Screenshot setiap halaman masih berupa placeholder dan dapat diganti setelah dokumentasi visual tersedia.

---

## 🌐 Akses Website

| Jenis | URL |
|---|---|
| Website publik | https://desapadangan.site/ |
| Repository | https://github.com/Erlanggaaghnaf/desa-padangan |
| Login administrator | https://desapadangan.site/admin/login |

---

## 📖 Tentang Website

Website Desa Padangan dibuat untuk memudahkan warga dan pengunjung memperoleh informasi desa melalui satu platform. Website menyediakan informasi profil/data desa, berita, galeri kegiatan, informasi layanan, dokumen publik, dan kanal pengaduan masyarakat.

Website memiliki dua area utama:

- **Public:** halaman yang dapat dibuka oleh masyarakat tanpa login.
- **Admin:** panel pengelolaan website yang memerlukan autentikasi administrator.

### Fitur utama

- Informasi profil dan data desa.
- Publikasi berita dan kegiatan desa.
- Galeri dokumentasi.
- Informasi layanan desa.
- Informasi publik/PPID dan dokumen.
- Formulir pengaduan masyarakat.
- Dashboard administrator.
- Pengelolaan konten dan data website.
- Pengelolaan akun administrator sesuai hak akses.

---

## 🖥️ Cara Mengakses Website

### 1. Melalui Internet (Online)

1. Pastikan perangkat terhubung ke internet.
2. Buka browser (Chrome, Firefox, Edge, atau browser lainnya).
3. Kunjungi **https://desapadangan.site/**
4. Gunakan menu navigasi pada website untuk membuka halaman yang diinginkan.

Untuk masuk ke area administrator:

1. Buka **https://desapadangan.site/admin/login**
2. Masukkan username dan password administrator yang telah diberikan/dibuat.
3. Setelah berhasil login, pengguna akan diarahkan ke dashboard admin.

> Halaman admin tidak ditujukan untuk pengunjung umum. Jangan membagikan kredensial administrator.

### 2. Melalui Localhost (Lokal)

Berikut contoh menjalankan project menggunakan **XAMPP** pada Windows.

#### Prasyarat

- Git (atau download repository sebagai ZIP).
- XAMPP yang menyediakan Apache, PHP, dan MySQL/MariaDB.
- Browser.
- Database client/phpMyAdmin (tersedia pada XAMPP).

#### Langkah instalasi

**1. Jalankan layanan XAMPP**

Buka XAMPP Control Panel, lalu start:

- Apache
- MySQL

**2. Clone repository**

Buka Terminal/Command Prompt, kemudian jalankan:

```bash
cd C:\xampp\htdocs
git clone https://github.com/Erlanggaaghnaf/desa-padangan.git
```

Jika tidak menggunakan Git, download ZIP repository, ekstrak ke folder:

```text
C:\xampp\htdocs\desa-padangan
```

**3. Siapkan database**

1. Buka `http://localhost/phpmyadmin`
2. Buat database bernama `db_padangan`.
3. Pilih database tersebut.
4. Buka tab **Import**.
5. Pilih file `database/db_padangan.sql` dari repository.
6. Jalankan proses import.

**4. Periksa konfigurasi database**

Buka file:

```text
app/config/config.php
```

Sesuaikan konfigurasi database lokal dengan instalasi MySQL Anda. Contoh konfigurasi XAMPP standar:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'db_padangan');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');
```

> Gunakan konfigurasi yang sesuai dengan database lokal Anda. Jangan gunakan kredensial database produksi di lingkungan lokal atau commit password/secret ke repository.

**5. Akses website lokal**

Buka:

- Website publik: `http://localhost/desa-padangan/public/`
- Login admin: `http://localhost/desa-padangan/public/admin/login`

Jika URL rewrite tidak berfungsi, pastikan Apache mengaktifkan `mod_rewrite` dan konfigurasi `.htaccess` di folder `public` diizinkan (`AllowOverride`). Alternatif route berbasis query dapat menggunakan format:

```text
http://localhost/desa-padangan/public/index.php?url=berita
```

**6. Login administrator**

Gunakan akun administrator lokal yang tersedia/yang telah dibuat melalui proses setup. Jangan menganggap akun produksi dapat digunakan di database lokal; akun admin tersimpan di database masing-masing environment.

---

# 📄 Halaman Website

## Public — Halaman untuk Pengunjung

Halaman public dapat diakses tanpa login. Gunakan navigasi website untuk menuju halaman yang tersedia.

### 1. Beranda

**URL:** `/`

Halaman utama website yang menjadi pintu masuk pengunjung. Beranda menampilkan pengenalan website, ringkasan informasi, serta navigasi ke fitur dan halaman lainnya.

**Cara mengakses:**
1. Buka website.
2. Klik logo/navigasi **Beranda**, atau buka URL utama.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot beranda -->
![Screenshot Beranda](docs/screenshots/public-beranda.png)

---

### 2. Informasi Desa

**URL:** `/informasi`

Halaman yang berisi informasi umum/profil Desa Padangan, untuk membantu pengunjung mengenal desa.

**Cara mengakses:**
1. Dari beranda, pilih menu **Informasi Desa** (atau menu informasi terkait).
2. Atau buka `https://desapadangan.site/informasi`.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Informasi Desa -->
![Screenshot Informasi Desa](docs/screenshots/public-informasi-desa.png)

---

### 3. Data Desa

**URL:** `/data-desa`

Halaman penyajian data/statistik desa, seperti data demografi dan kategori data yang tersedia di website.

**Cara mengakses:**
1. Buka menu **Data Desa** pada navigasi website.
2. Atau buka `https://desapadangan.site/data-desa`.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Data Desa -->
![Screenshot Data Desa](docs/screenshots/public-data-desa.png)

---

### 4. Berita Desa

**URL:** `/berita`

Halaman daftar publikasi atau berita desa. Pengunjung dapat melihat daftar berita dan memilih berita untuk membaca informasi lebih lengkap.

**Cara mengakses:**
1. Pilih menu **Berita** dari navigasi.
2. Klik salah satu berita untuk membuka halaman detail.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman daftar berita -->
![Screenshot Berita Desa](docs/screenshots/public-berita.png)

---

### 5. Detail Berita

**URL:** `/berita/detail-berita/{id}`

Halaman untuk membaca isi berita tertentu secara lengkap. `{id}` merupakan ID berita yang dipilih dari daftar berita.

**Cara mengakses:**
1. Buka halaman **Berita Desa**.
2. Pilih salah satu berita.
3. Klik berita tersebut untuk melihat detail.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman detail berita -->
![Screenshot Detail Berita](docs/screenshots/public-detail-berita.png)

---

### 6. Galeri

**URL:** `/galeri`

Halaman dokumentasi foto kegiatan atau momen yang berkaitan dengan Desa Padangan.

**Cara mengakses:**
1. Pilih menu **Galeri** dari navigasi website.
2. Jelajahi foto-foto yang ditampilkan.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Galeri -->
![Screenshot Galeri](docs/screenshots/public-galeri.png)

---

### 7. Layanan Desa

**URL:** `/layanan`

Halaman informasi mengenai layanan yang tersedia di desa. Pengunjung dapat membaca keterangan layanan yang dipublikasikan.

**Cara mengakses:**
1. Pilih menu **Layanan** pada navigasi website.
2. Cari dan baca informasi layanan yang dibutuhkan.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Layanan -->
![Screenshot Layanan Desa](docs/screenshots/public-layanan.png)

---

### 8. PPID / Informasi Publik

**URL:** `/ppid`

Halaman informasi publik yang menyediakan informasi/dokumen publik yang dipublikasikan melalui website.

**Cara mengakses:**
1. Pilih menu **PPID** atau **Informasi Publik**.
2. Buka informasi atau dokumen yang tersedia.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman PPID -->
![Screenshot PPID](docs/screenshots/public-ppid.png)

---

### 9. Pengaduan Masyarakat

**URL:** `/pengaduan`

Halaman/formulir yang digunakan masyarakat untuk menyampaikan pengaduan kepada pihak desa. Formulir meminta informasi pengadu dan isi pengaduan; lampiran foto dapat tersedia sesuai ketentuan form.

**Cara mengakses:**
1. Buka menu **Pengaduan**.
2. Isi kolom pada formulir.
3. Ikuti proses verifikasi yang ditampilkan.
4. Kirim pengaduan.

> Jangan memasukkan informasi sensitif yang tidak diperlukan. Formulir dapat dinonaktifkan atau tidak menerima kiriman jika konfigurasi keamanan belum tersedia.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman/formulir pengaduan -->
![Screenshot Pengaduan](docs/screenshots/public-pengaduan.png)

---

## 🔐 Admin — Halaman Administrator

Area admin digunakan oleh administrator untuk mengelola konten dan data website. Akses admin memerlukan login, dan sebagian fitur dapat dibatasi berdasarkan role akun.

> URL admin berikut menggunakan pola route website. Akses langsung ke halaman yang dilindungi akan mengarahkan pengguna yang belum login ke halaman login.

### 1. Login Admin

**URL:** `/admin/login`

Halaman autentikasi untuk administrator sebelum masuk ke panel pengelolaan.

**Cara mengakses:**
1. Buka URL login admin.
2. Isi username dan password.
3. Klik tombol login.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Login Admin -->
![Screenshot Login Admin](docs/screenshots/admin-login.png)

---

### 2. Dashboard Admin

**URL:** `/admin`

Halaman ringkasan/dashboard setelah administrator berhasil login. Dashboard menyediakan gambaran aktivitas atau ringkasan pengelolaan website.

**Cara mengakses:**
1. Login melalui halaman admin.
2. Dashboard akan terbuka setelah login, atau klik menu **Dashboard**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Dashboard Admin -->
![Screenshot Dashboard Admin](docs/screenshots/admin-dashboard.png)

---

### 3. Manajemen Berita

**URL:** `/admin/berita`

Halaman untuk mengelola publikasi berita, termasuk membuat, mengubah, dan mengelola berita yang ditampilkan pada halaman public sesuai fitur yang tersedia.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Berita** pada sidebar/navigasi admin.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Berita -->
![Screenshot Manajemen Berita](docs/screenshots/admin-berita.png)

---

### 4. Manajemen Galeri

**URL:** `/admin/galeri`

Halaman untuk mengelola foto dokumentasi yang ditampilkan pada galeri publik.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Galeri**.
3. Gunakan fitur pengelolaan foto yang tersedia.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Galeri -->
![Screenshot Manajemen Galeri](docs/screenshots/admin-galeri.png)

---

### 5. Manajemen Layanan

**URL:** `/admin/layanan`

Halaman untuk mengelola informasi layanan desa yang ditampilkan kepada pengunjung.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Layanan**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Layanan -->
![Screenshot Manajemen Layanan](docs/screenshots/admin-layanan.png)

---

### 6. Pengelolaan Pengaduan

**URL:** `/admin/pengaduan`

Halaman admin untuk melihat dan mengelola pengaduan yang masuk dari masyarakat.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Pengaduan**.
3. Pilih pengaduan untuk melihat detail atau memperbarui pengelolaan/status sesuai fitur yang tersedia.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Pengelolaan Pengaduan -->
![Screenshot Pengelolaan Pengaduan](docs/screenshots/admin-pengaduan.png)

---

### 7. Master Data

**URL:** `/admin/master-data`

Halaman pengelolaan data pendukung website, termasuk kategori data desa yang digunakan untuk menampilkan informasi/statistik.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Master Data**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Master Data -->
![Screenshot Master Data](docs/screenshots/admin-master-data.png)

---

### 8. Manajemen Akun Administrator

**URL:** `/admin/akun`

Halaman pengelolaan akun administrator. Fitur ini memiliki pembatasan role dan hanya dapat digunakan oleh superadmin.

**Cara mengakses:**
1. Login menggunakan akun dengan role **superadmin**.
2. Pilih menu **Akun Admin** atau buka URL manajemen akun.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Akun -->
![Screenshot Manajemen Akun](docs/screenshots/admin-akun.png)

---

### 9. Tambah Administrator

**URL:** `/admin/tambah-admin`

Halaman untuk membuat akun administrator baru. Akses dibatasi untuk superadmin.

**Cara mengakses:**
1. Login sebagai superadmin.
2. Buka menu pengelolaan akun.
3. Pilih **Tambah Admin**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Tambah Admin -->
![Screenshot Tambah Admin](docs/screenshots/admin-tambah-admin.png)

---

### 10. Pengaturan Akun

**URL:** `/admin/pengaturan-akun`

Halaman pengaturan akun administrator yang sedang login, seperti mengubah username dan password sesuai fitur yang disediakan.

**Cara mengakses:**
1. Login ke admin.
2. Buka menu profil/akun.
3. Pilih **Pengaturan Akun**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Pengaturan Akun -->
![Screenshot Pengaturan Akun](docs/screenshots/admin-pengaturan-akun.png)

---

## 🧰 Teknologi

Teknologi yang digunakan berdasarkan struktur repository:

- PHP — backend dan routing aplikasi.
- MySQL/MariaDB — penyimpanan data.
- HTML, CSS, dan JavaScript — antarmuka website.
- Tailwind CSS — styling antarmuka (jika menggunakan konfigurasi/CDN pada halaman terkait).
- Apache — server lokal/hosting yang mendukung PHP dan rewrite URL.

---

## 📁 Struktur Repository (Ringkas)

```text
desa-padangan/
├── app/
│   ├── config/       # Konfigurasi aplikasi dan database
│   ├── controllers/  # Controller public dan admin
│   ├── core/         # Core aplikasi, routing, controller, database
│   ├── models/       # Model/data access
│   └── views/        # Tampilan public, admin, layouts, components
├── database/
│   └── db_padangan.sql  # SQL database
├── public/
│   ├── assets/       # Asset frontend
│   ├── uploads/      # File upload
│   ├── index.php     # Entry point
│   └── .htaccess    # URL rewrite
├── backup/           # File backup project
└── README.md
```

---

## ⚠️ Catatan

- URL/route yang didokumentasikan mengikuti routing di repository. Jika route atau navigasi berubah, README perlu diperbarui.
- Screenshot masih berupa placeholder. Simpan screenshot aktual di folder `docs/screenshots/`, lalu gunakan nama file yang sesuai pada README.
- Jangan commit password, secret key, data pribadi, atau konfigurasi database produksi.
- Akses admin harus diberikan hanya kepada pengguna yang berwenang.
- Sebelum deploy atau mengubah konfigurasi hosting, lakukan backup database dan file website.

---

## 👥 Kontribusi

Perubahan pada website sebaiknya diuji di lingkungan lokal terlebih dahulu sebelum diterapkan ke website online.

1. Fork atau clone repository.
2. Buat branch untuk perubahan.
3. Lakukan perubahan dan pengujian lokal.
4. Commit perubahan dengan pesan yang jelas.
5. Ajukan Pull Request jika menggunakan alur kontribusi bersama.

---

**Website Resmi Desa Padangan**  
Desa Padangan, Kecamatan Ngantru, Kabupaten Tulungagung
