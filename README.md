# Website Resmi Desa Padangan

Website informasi dan layanan digital untuk Desa Padangan, Kecamatan Ngantru, Kabupaten Tulungagung. Website ini menjadi pusat informasi desa yang dapat diakses masyarakat secara online, sekaligus menyediakan panel administrator untuk mengelola konten dan data website.

> **Status dokumentasi:** Screenshot setiap halaman masih berupa placeholder dan dapat diganti setelah dokumentasi visual tersedia.

---

## 🌐 Akses Website

| Jenis | URL |
|---|---|
| Website publik | https://desapadangan.site/ |
| Repository | https://github.com/Erlanggaaghnaf/desa-padangan |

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

Jika URL rewrite tidak berfungsi, pastikan Apache mengaktifkan `mod_rewrite` dan konfigurasi `.htaccess` di folder `public` diizinkan (`AllowOverride`). Alternatif route berbasis query dapat menggunakan format:

```text
http://localhost/desa-padangan/public/index.php?url=berita
```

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

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot beranda -->
<p align="center">
<img width="738" height="352" alt="image" src="https://github.com/user-attachments/assets/0395e01c-63ee-49e3-9766-6f0f7f743fab" />
<img width="738" height="353" alt="image" src="https://github.com/user-attachments/assets/22a44bb2-5777-445f-83e2-eef8749710b7" />
</p>
---

### 2. Informasi Desa

**URL:** `/informasi`

Halaman yang berisi informasi umum/profil Desa Padangan, untuk membantu pengunjung mengenal desa.

**Cara mengakses:**
1. Dari beranda, pilih menu **Informasi Desa** (atau menu informasi terkait).
2. Atau buka `https://desapadangan.site/informasi`.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Informasi Desa -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/463a7d3d-a108-4740-8900-6ad71da11ada" />
<img width="738" height="349" alt="image" src="https://github.com/user-attachments/assets/1a6743c4-b8e1-4fa6-8ea6-f60c9b420909" />
</p>

---

### 3. Data Desa

**URL:** `/data-desa`

Halaman penyajian data/statistik desa, seperti data demografi dan kategori data yang tersedia di website.

**Cara mengakses:**
1. Buka menu **Data Desa** pada navigasi website.
2. Atau buka `https://desapadangan.site/data-desa`.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Data Desa -->
<p align="center">
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/cc255671-4bef-4b0b-966d-05752f57695b" />
<img width="738" height="349" alt="image" src="https://github.com/user-attachments/assets/c982654f-6731-4954-b94f-5a89a1da8eb0" />
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/c94415e5-7f39-4e2c-ad72-e9958d35c565" />
</p>

---

### 4. Berita Desa

**URL:** `/berita`

Halaman daftar publikasi atau berita desa. Pengunjung dapat melihat daftar berita dan memilih berita untuk membaca informasi lebih lengkap.

**Cara mengakses:**
1. Pilih menu **Berita** dari navigasi.
2. Klik salah satu berita untuk membuka halaman detail.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman daftar berita -->
<p align="center">
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/98ecc072-025a-419f-af99-18f528c41918" />
</p>

---

### 5. Detail Berita

**URL:** `/berita/detail-berita/{id}`

Halaman untuk membaca isi berita tertentu secara lengkap. `{id}` merupakan ID berita yang dipilih dari daftar berita.

**Cara mengakses:**
1. Buka halaman **Berita Desa**.
2. Pilih salah satu berita.
3. Klik berita tersebut untuk melihat detail.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman detail berita -->
<p align="center">
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/5b1f94c8-b771-43b6-bdec-157dcb9b0764" />
</p>

---

### 6. Galeri

**URL:** `/galeri`

Halaman dokumentasi foto kegiatan atau momen yang berkaitan dengan Desa Padangan.

**Cara mengakses:**
1. Pilih menu **Galeri** dari navigasi website.
2. Jelajahi foto-foto yang ditampilkan.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Galeri -->
<p align="center">
<img width="744" height="352" alt="image" src="https://github.com/user-attachments/assets/751f63a8-634d-44f3-824d-0de53ce30fcf" />
</p>

---

### 7. Layanan Desa

**URL:** `/layanan`

Halaman informasi mengenai layanan yang tersedia di desa. Pengunjung dapat membaca keterangan layanan yang dipublikasikan.

**Cara mengakses:**
1. Pilih menu **Layanan** pada navigasi website.
2. Cari dan baca informasi layanan yang dibutuhkan.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman Layanan -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/c9d918b7-0dd4-4aef-a8d3-fcab734d64fd" />
</p>

---

### 8. PPID / Informasi Publik

**URL:** `/ppid`

Halaman informasi publik yang menyediakan informasi/dokumen publik yang dipublikasikan melalui website.

**Cara mengakses:**
1. Pilih menu **PPID** atau **Informasi Publik**.
2. Buka informasi atau dokumen yang tersedia.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman PPID -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/3b24259a-8c89-4f4f-b434-a5f3aa923a1b" />
<img width="738" height="349" alt="image" src="https://github.com/user-attachments/assets/f6f49ae4-dcaa-4194-96c8-8d5936904e2a" />
</p>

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

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot halaman/formulir pengaduan -->
<p align="center">
<img width="738" height="355" alt="image" src="https://github.com/user-attachments/assets/210588fd-7c44-418c-9ba2-d9cafe60d059" />
</p>

---

## 🔐 Admin — Halaman Administrator

Area admin digunakan oleh administrator untuk mengelola konten dan data website. Akses admin memerlukan login, dan sebagian fitur dapat dibatasi berdasarkan role akun.

> URL admin berikut menggunakan pola route website. Akses langsung ke halaman yang dilindungi akan mengarahkan pengguna yang belum login ke halaman login.

### 1. Dashboard Admin

Halaman ringkasan/dashboard setelah administrator berhasil login. Dashboard menyediakan gambaran aktivitas atau ringkasan pengelolaan website.

**Cara mengakses:**
1. Login melalui halaman admin.
2. Dashboard akan terbuka setelah login, atau klik menu **Dashboard**.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot Dashboard Admin -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/16369714-6559-4067-b47c-0ebba6426497" />
</p>

---

### 2. Manajemen Berita

Halaman untuk mengelola publikasi berita, termasuk membuat, mengubah, dan mengelola berita yang ditampilkan pada halaman public sesuai fitur yang tersedia.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Berita** pada sidebar/navigasi admin.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Berita -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/9462b85a-9b2b-465d-9f80-6b6863f39c69" />
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/2ae406bb-e4a8-4fab-b342-5350b1cfe16a" />
</p>

---

### 3. Manajemen Galeri

Halaman untuk mengelola foto dokumentasi yang ditampilkan pada galeri publik.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Galeri**.
3. Gunakan fitur pengelolaan foto yang tersedia.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Galeri -->
<p align="center">
<img width="738" height="352" alt="image" src="https://github.com/user-attachments/assets/6ba2b98e-fdee-4904-9d3d-ec3859af1308" />
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/5c7f3cba-35ef-4793-a215-456ce22b2f59" />
</p>

---

### 4. Manajemen Layanan

Halaman untuk mengelola informasi layanan desa yang ditampilkan kepada pengunjung.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Layanan**.

**Tampilan:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Layanan -->
<p align="center">
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/6ab1988d-2f7c-448c-9697-5c8771cc2165" />
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/0b6c17cd-9f84-461d-9e67-d156086defc8" />
</p>

---

### 5. Pengelolaan Pengaduan

Halaman admin untuk melihat dan mengelola pengaduan yang masuk dari masyarakat.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Pengaduan**.
3. Pilih pengaduan untuk melihat detail atau memperbarui pengelolaan/status sesuai fitur yang tersedia.

---

### 6. Master Data

Halaman pengelolaan data pendukung website, termasuk kategori data desa yang digunakan untuk menampilkan informasi/statistik.

**Cara mengakses:**
1. Login ke admin.
2. Pilih menu **Master Data**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Master Data -->
<p align="center">
<img width="738" height="351" alt="image" src="https://github.com/user-attachments/assets/f83aef14-cce4-4b70-a005-008db0e51463" />
<img width="738" height="348" alt="image" src="https://github.com/user-attachments/assets/5cedbbd7-232b-4f23-8c09-bfbd689c7985" />
<img width="738" height="350" alt="image" src="https://github.com/user-attachments/assets/01b844fa-2114-441f-a85e-6e344dd5dade" />
</p>

---

### 7. Manajemen Akun Administrator

Halaman pengelolaan akun administrator. Fitur ini memiliki pembatasan role dan hanya dapat digunakan oleh superadmin.

**Cara mengakses:**
1. Login menggunakan akun dengan role **superadmin**.
2. Pilih menu **Akun Admin** atau buka URL manajemen akun.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Manajemen Akun -->
![Screenshot Manajemen Akun](docs/screenshots/admin-akun.png)

---

### 8. Tambah Administrator

Halaman untuk membuat akun administrator baru. Akses dibatasi untuk superadmin.

**Cara mengakses:**
1. Login sebagai superadmin.
2. Buka menu pengelolaan akun.
3. Pilih **Tambah Admin**.

**Screenshot:**

<!-- TODO: Ganti placeholder ini dengan screenshot Tambah Admin -->
![Screenshot Tambah Admin](docs/screenshots/admin-tambah-admin.png)

---

### 9. Pengaturan Akun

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

**Website Resmi Desa Padangan**  
Desa Padangan, Kecamatan Ngantru, Kabupaten Tulungagung
