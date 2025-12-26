<template>
  <div class="program-output-section">
    <div class="section-header">
      <h2 class="section-title">Full CLI Output Example</h2>
      <p class="section-description">
        Berikut adalah output lengkap yang dihasilkan oleh program Multi Linked List ketika menjalankan 
        sample input data di atas. Output ini menunjukkan hasil dari setiap operasi yang dilakukan, 
        termasuk penambahan data, penghapusan, dan berbagai operasi display.
      </p>
    </div>

    <div class="output-container">
      <div class="output-header">
        <span class="header-icon">🖥️</span>
        <span class="header-text">Console Output</span>
        <button @click="copyToClipboard" class="copy-button">
          <span class="copy-icon">{{ copied ? '✓' : '📄' }}</span>
          {{ copied ? 'Copied!' : 'Copy All' }}
        </button>
      </div>
      <div class="output-content" ref="outputContent">
        <pre class="output-code">{{ programOutput }}</pre>
      </div>
      <div class="output-footer">
        <span class="footer-info">📊 Total lines: {{ lineCount }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const outputContent = ref(null)
const copied = ref(false)

const programOutput = `=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 1
Kode MK   : D1
Nama MK   : Struktur Data
SKS       : 3
Kapasitas : 40
Dosen     : Bu Rina

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 1
Kode MK   : D2
Nama MK   : Basis Data
SKS       : 3
Kapasitas : 35
Dosen     : Pa Andi

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 1
Kode MK   : D3
Nama MK   : Mobile Programming
SKS       : 3
Kapasitas : 45
Dosen     : Bu Nia

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 1
Kode MK   : D4
Nama MK   : Algoritma
SKS       : 3
Kapasitas : 50
Dosen     : Pak Budi

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 2
NIM     : M01
Nama    : Arif
Prodi   : IF
Angkatan: 2022
Status  : Aktif

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 2
NIM     : M02
Nama    : Lala
Prodi   : IT
Angkatan: 2024
Status  : Aktif

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 2
NIM     : M03
Nama    : Neila
Prodi   : IT
Angkatan: 2023
Status  : Aktif

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 2
NIM     : M04
Nama    : Tiara
Prodi   : IT
Angkatan: 2022
Status  : Aktif

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 3
Kode MK : D1
NIM     : M01

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 3
Kode MK : D1
NIM     : M02

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 3
Kode MK : D2
NIM     : M01

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 3
Kode MK : D2
NIM     : M03

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 3
Kode MK : D3
NIM     : M04

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 14

=========== DATA MK BESERTA DAFTAR MAHASISWA ===========

[ D1 - Struktur Data ]
   -> M01 - Arif
   -> M02 - Lala
----------------------------------------------------------

[ D2 - Basis Data ]
   -> M01 - Arif
   -> M03 - Neila
----------------------------------------------------------

[ D3 - Mobile Programming ]
   -> M04 - Tiara
----------------------------------------------------------

[ D4 - Algoritma ]
   (Tidak memiliki mahasiswa)
----------------------------------------------------------
===========================================================

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 15

=========== DATA MAHASISWA BESERTA MK ===========

[ M01 - Arif ]
   -> D1 - Struktur Data
   -> D2 - Basis Data
--------------------------------------------------

[ M02 - Lala ]
   -> D1 - Struktur Data
--------------------------------------------------

[ M03 - Neila ]
   -> D2 - Basis Data
--------------------------------------------------

[ M04 - Tiara ]
   -> D3 - Mobile Programming
--------------------------------------------------
=====================================================

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 18

=========== DAFTAR MAHASISWA TANPA MATA KULIAH ===========

(Tidak ada mahasiswa tanpa mata kuliah)

Total mahasiswa tanpa parent : 0
===========================================================

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 19

=========== DAFTAR MATA KULIAH TANPA MAHASISWA ===========

[ D4 - Algoritma ]
   SKS        : 3
   Kapasitas  : 50
   Dosen      : Pak Budi
----------------------------------------------------------

Total parent tanpa child : 1
===========================================================

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: 0
Input tidak dikenal.

=========== MENU MULTILIST MK MAHASISWA ===========
1.  Tambah Parent (MK)
2.  Tambah Child (Mahasiswa)
3.  Tambah Relasi MK-Mhs
4.  Hapus Parent (MK)
5.  Hapus Child (Mahasiswa)
6.  Hapus Relasi
7.  Cari Parent
8.  Cari Child
9.  Cek Relasi
10. Tampilkan Semua Parent
11. Tampilkan Semua Child
12. Tampilkan Child dari MK tertentu
13. Tampilkan Parent dari Mahasiswa tertentu
14. Tampilkan Semua Parent beserta Child-nya
15. Tampilkan Semua Child beserta Parent-nya
16. Hitung jumlah Child dari suatu Parent
17. Hitung jumlah Parent dari suatu Child
18. List Child tanpa Parent
19. List Parent tanpa Child
20. Edit Relasi
0.  Keluar
=====================================================
Pilih menu: -999`

const lineCount = computed(() => {
  return programOutput.split('\n').length
})

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(programOutput)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    // Fallback
    const textArea = document.createElement('textarea')
    textArea.value = programOutput
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<style scoped>
/* Section Container */
.program-output-section {
  width: 100%;
  margin: 3rem 0;
  scroll-margin-top: 100px;
}

/* Section Header */
.section-header {
  margin-bottom: 2rem;
}

.section-title {
  margin: 0 0 1rem 0;
  font-size: 1.8rem;
  font-weight: 700;
  color: #4A3B2F;
}

.section-description {
  margin: 0;
  font-size: 1rem;
  line-height: 1.7;
  color: #6B5B4D;
  max-width: 900px;
}

/* Output Container */
.output-container {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.output-container:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12),
              0 0 20px rgba(196, 154, 108, 0.15);
}

/* Output Header */
.output-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
  color: #fff;
}

.header-icon {
  font-size: 1.5rem;
}

.header-text {
  flex: 1;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Copy Button */
.copy-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: rgba(196, 154, 108, 0.2);
  border: 1px solid rgba(196, 154, 108, 0.3);
  border-radius: 6px;
  color: #C49A6C;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.copy-button:hover {
  background-color: rgba(196, 154, 108, 0.3);
  border-color: rgba(196, 154, 108, 0.5);
  transform: translateY(-2px);
}

.copy-button:active {
  transform: translateY(0);
}

.copy-icon {
  font-size: 1rem;
}

/* Output Content */
.output-content {
  max-height: 600px;
  overflow-y: auto;
  overflow-x: auto;
  background-color: #2d3748;
}

.output-code {
  margin: 0;
  padding: 1.5rem;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre;
}

.output-code::selection {
  background-color: #C49A6C;
  color: #fff;
}

/* Output Footer */
.output-footer {
  padding: 1rem 1.5rem;
  background-color: #1a202c;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-info {
  font-size: 0.85rem;
  color: #C49A6C;
  font-weight: 600;
}

/* Scrollbar Styling */
.output-content::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.output-content::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.output-content::-webkit-scrollbar-thumb {
  background: rgba(196, 154, 108, 0.5);
  border-radius: 5px;
}

.output-content::-webkit-scrollbar-thumb:hover {
  background: rgba(196, 154, 108, 0.7);
}

/* Responsive Design */
@media (max-width: 968px) {
  .section-title {
    font-size: 1.5rem;
  }

  .section-description {
    font-size: 0.95rem;
  }

  .output-content {
    max-height: 500px;
  }

  .output-code {
    font-size: 0.85rem;
    padding: 1.25rem;
  }

  .output-header {
    padding: 1rem 1.25rem;
  }
}

@media (max-width: 768px) {
  .program-output-section {
    margin: 2.5rem 0;
  }

  .section-title {
    font-size: 1.35rem;
  }

  .output-content {
    max-height: 450px;
  }
}

@media (max-width: 640px) {
  .program-output-section {
    margin: 2rem 0;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .section-description {
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .output-header {
    padding: 1rem 1.25rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .header-text {
    flex-basis: 100%;
    margin-bottom: 0.5rem;
  }

  .output-content {
    max-height: 400px;
  }

  .output-code {
    padding: 1rem;
    font-size: 0.8rem;
  }

  .copy-button {
    font-size: 0.85rem;
    padding: 0.4rem 0.8rem;
  }

  .output-footer {
    padding: 0.875rem 1rem;
  }

  .footer-info {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.15rem;
  }

  .section-description {
    font-size: 0.875rem;
  }

  .output-content {
    max-height: 350px;
  }

  .output-code {
    padding: 0.875rem;
    font-size: 0.75rem;
  }

  .copy-button {
    font-size: 0.8rem;
    padding: 0.35rem 0.7rem;
  }
}
</style>
