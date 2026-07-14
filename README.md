# 🎓 KampusMarket

KampusMarket adalah sebuah aplikasi *mobile e-commerce* berbasis **React Native** dan **Expo** yang dibangun untuk memenuhi Tugas Akhir Semester (UAS) Pemrograman Mobile. Aplikasi ini menyimulasikan pengalaman berbelanja *online* dengan menggunakan [DummyJSON API](https://dummyjson.com) untuk menampilkan katalog produk secara _real-time_.

##  Fitur Utama

- **Autentikasi (Simulasi)**: Pengguna dapat masuk (login) dengan bebas menggunakan *username* dan *password* apa saja tanpa perlu pendaftaran sungguhan.
- **Katalog Produk**: Menampilkan daftar produk yang diambil langsung dari API publik dengan desain *grid* yang responsif.
- **Detail Produk**: Menampilkan galeri gambar produk yang dapat digeser (*swipe*), deskripsi lengkap, stok, harga diskon, ulasan (*reviews*), serta opsi menambahkannya ke keranjang atau *wishlist*.
- **Keranjang Belanja**: 
  - Mendukung penambahan & pengurangan kuantitas barang.
  - Memiliki fitur kotak centang (*checkbox*) untuk memilih produk mana saja yang ingin di-checkout.
  - Menghitung total harga secara dinamis sesuai barang yang dicentang.
- **Profil Pengguna**: Menampilkan informasi simulasi pengguna, jumlah riwayat transaksi yang berhasil, total barang di keranjang, serta jumlah barang di *wishlist*.

## Teknologi yang Digunakan

- [React Native](https://reactnative.dev/) (v0.81.5)
- [Expo](https://expo.dev/) (v54.0.0)
- [React Navigation v7](https://reactnavigation.org/) (Bottom Tabs & Native Stack)
- Context API (State Management)
- Expo Vector Icons (Ionicons)

## Cara Menjalankan Aplikasi (Local Development)

### 1. Persiapan Lingkungan (Prerequisites)
Pastikan komputer/laptop Anda sudah ter-install:
- [Node.js](https://nodejs.org/) (Rekomendasi: versi LTS)
- Aplikasi **Expo Go** ter-install di HP Android / iOS Anda (bisa didapatkan di Play Store atau App Store).

### 2. Instalasi Dependensi
Buka terminal/Command Prompt, arahkan ke folder proyek ini (`uas_pemob`), lalu jalankan perintah berikut untuk mengunduh semua *library* yang dibutuhkan:

```bash
npm install
```

### 3. Menjalankan Server Development
Setelah proses instalasi selesai, jalankan perintah ini untuk memulai *server* lokal Expo:

```bash
npx expo start
```
atau
```bash
npm start
```

### 4. Menjalankan di Handphone (Expo Go)
- **Android**: Buka aplikasi Expo Go, pilih "Scan QR Code", lalu arahkan kamera ke QR Code yang muncul di terminal Anda.
- **iOS (iPhone)**: Buka aplikasi Kamera bawaan iPhone, arahkan ke QR Code di terminal, lalu ketuk notifikasi "Open in Expo Go".

*(Pastikan Handphone dan Laptop Anda terhubung ke jaringan WiFi/Internet yang sama)*.

## Struktur Folder (Utama)

```text
uas_pemob/
├── App.js                     # Entry point (file utama aplikasi)
├── src/
│   ├── components/            # Komponen UI modular (CustomButton, ProductCard, dll.)
│   ├── context/               # React Context untuk global state (AuthContext, CartContext)
│   ├── hooks/                 # Custom React Hooks
│   ├── navigation/            # Pengaturan Rute & Tab Navigasi
│   ├── screens/               # Halaman utama aplikasi (Home, Cart, Profile, Detail)
│   ├── services/              # Koneksi ke API (DummyJSON)
│   └── theme/                 # Pengaturan warna, jarak, font-size global
└── package.json               # Daftar dependensi dan scripts npm
```

## Catatan Khusus
- Aplikasi ini dibangun dengan mengandalkan API pihak ketiga (`https://dummyjson.com/products`). Membutuhkan koneksi internet untuk melihat daftar produk.
- Login yang tersedia murni *mock/fake* untuk tujuan demontrasi. Mengubah detail profil (seperti _username_) akan diterapkan secara otomatis melalui *Context*.
- Desain *layout* dioptimalkan menggunakan `SafeAreaView` untuk mengakomodasi berbagai model *notch/punch-hole* dan indikator navigasi pada perangkat modern Android dan iOS.
*Fadhlul Wafin  UAS Pemrograman Mobile (2026).*
