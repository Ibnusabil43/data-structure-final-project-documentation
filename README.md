# Dokumentasi Multi Linked List (MLL)

Aplikasi web dokumentasi interaktif untuk implementasi struktur data **Multi Linked List (MLL)** yang digunakan untuk mengelola hubungan antara mata kuliah (parent) dan mahasiswa (child).

## 📋 Deskripsi Konten

Aplikasi ini merupakan dokumentasi komprehensif yang mencakup:

### 1. **Prosedur & Fungsi MLL**
Dokumentasi lengkap untuk semua prosedur dalam implementasi Multi Linked List, meliputi:
- **Inisialisasi**: Membuat list parent dan child
- **Alokasi**: Membuat node baru untuk parent dan child
- **Insert**: Menambahkan data parent, child, dan relasi
- **Delete**: Menghapus data parent, child, dan relasi
- **Search**: Mencari data berdasarkan ID atau kriteria tertentu
- **Display**: Menampilkan data dengan berbagai format
- **Utility**: Fungsi-fungsi pembantu lainnya

### 2. **Struktur Data**
- **Parent (Mata Kuliah)**: kodeMK, namaMK, SKS, kapasitas, dosen
- **Child (Mahasiswa)**: NIM, nama, prodi, angkatan, status
- **Relasi**: Hubungan many-to-many antara mata kuliah dan mahasiswa

### 3. **Fitur Aplikasi**
- 🔍 Pencarian prosedur berdasarkan nama/deskripsi
- 🏷️ Filter berdasarkan kategori
- 📝 Detail lengkap setiap prosedur (flow, kode, contoh I/O)
- 📊 Contoh input dan output program
- 🎨 Ilustrasi visual struktur data
- 📱 Responsive design (desktop & mobile)

## 🏗️ Arsitektur Web

### Teknologi Stack
- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Bahasa**: JavaScript
- **Styling**: CSS3 (Custom styling dengan variabel CSS)

### Struktur Komponen

```
App.vue (Root Component)
├── Header (Navigation & Mobile Menu)
├── Sidebar (Desktop Navigation)
├── Main Content
│   ├── ProcedureList.vue
│   │   └── ProcedureCard.vue (multiple)
│   ├── SampleInputSection.vue
│   ├── ProgramOutputSection.vue
│   ├── MainProgramSection.vue
│   └── IllustrationSection.vue
└── Back to Top Button
```

### Detail Komponen

#### **App.vue** (Main Container)
- Mengelola state aplikasi (mobile sidebar, scroll behavior)
- Mengatur navigation dan routing antar section
- Menyediakan header dan sidebar navigation
- Menangani responsive behavior

#### **ProcedureList.vue** (List & Filter)
- Menampilkan daftar semua prosedur MLL
- Fitur pencarian dan filtering
- Menampilkan statistik prosedur
- Rendering multiple ProcedureCard

#### **ProcedureCard.vue** (Individual Procedure)
- Menampilkan detail setiap prosedur
- Flow diagram prosedur
- Syntax highlighting untuk kode
- Contoh input/output
- Catatan dan tips

#### **SampleInputSection.vue**
- Menampilkan contoh data input program
- Format data mata kuliah dan mahasiswa

#### **ProgramOutputSection.vue**
- Menampilkan contoh output program
- Hasil eksekusi berbagai operasi MLL

#### **MainProgramSection.vue**
- Menampilkan kode program utama (main function)
- Menu-driven program structure

#### **IllustrationSection.vue**
- Visualisasi struktur Multi Linked List
- Diagram hubungan parent-child-relation

### Data Management

**procedures.js** - File data utama berisi:
- Array objek prosedur dengan struktur:
  - `id`: Identifier unik
  - `name`: Nama fungsi
  - `category`: Kategori prosedur
  - `shortTitle`: Judul ringkas
  - `description`: Penjelasan lengkap
  - `flow`: Array alur eksekusi
  - `code`: Source code C++
  - `inputExample`: Contoh input
  - `outputExample`: Contoh output
  - `notes`: Catatan tambahan

### Fitur Responsif

- **Desktop (>968px)**: 
  - Sidebar tetap (fixed) di sisi kiri
  - Layout 2 kolom (sidebar + content)
  
- **Mobile (≤968px)**:
  - Hamburger menu
  - Sidebar overlay (dapat dibuka/tutup)
  - Layout 1 kolom penuh
  - Touch-friendly navigation

### State Management

Menggunakan Vue 3 Composition API dengan:
- `ref()` untuk reactive state
- `computed()` untuk derived state
- `onMounted/onUnmounted` untuk lifecycle hooks
- Event handling untuk scroll, resize, dan navigation

### Styling Approach

- **CSS Variables** untuk theming konsisten
- **Flexbox & Grid** untuk layout responsif
- **Smooth animations** untuk transisi
- **Mobile-first** approach dengan media queries
- **Custom scrollbar** styling

## 📦 Struktur File

```
tubes-structdat-mll-docs/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images dan resources
│   ├── components/      # Vue components
│   │   ├── ProcedureList.vue
│   │   ├── ProcedureCard.vue
│   │   ├── SampleInputSection.vue
│   │   ├── ProgramOutputSection.vue
│   │   ├── MainProgramSection.vue
│   │   ├── IllustrationSection.vue
│   │   ├── ExampleIOSection.vue
│   │   └── HelloWorld.vue
│   ├── data/
│   │   └── procedures.js    # Data prosedur MLL
│   ├── App.vue              # Root component
│   ├── main.js              # Entry point
│   └── style.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 👥 Tim Pengembang

Tugas Besar Struktur Data - Multi Linked List (MLL)

---

**Dokumentasi dibuat untuk memudahkan pemahaman implementasi Multi Linked List dalam C++**
