/**
 * Multi Linked List (MLL) Procedures Documentation
 * 
 * This file contains documentation for all procedures used in the
 * Multi Linked List implementation for managing course-student relationships.
 * 
 * Data Structure:
 * - Parent (Course/Mata Kuliah): kodeMK, namaMK, SKS, kapasitas, dosen
 * - Child (Student/Mahasiswa): NIM, nama, prodi, angkatan, status
 * - Relation: Links between Parent and Child nodes
 */

export const procedures = [
  /* ========================================
     INISIALISASI
  ======================================== */
  {
    id: "createListParent",
    name: "createListParent",
    category: "Inisialisasi",
    shortTitle: "Inisialisasi List Parent",
    description: "Fungsi ini membuat list kosong untuk menyimpan data mata kuliah (parent). List ini harus diinisialisasi terlebih dahulu sebelum bisa digunakan untuk menyimpan data.",
    flow: [
      "Terima parameter list parent (LP) yang akan diinisialisasi",
      "Set pointer first dari list parent menjadi NULL",
      "List parent sekarang sudah siap digunakan (dalam keadaan kosong)"
    ],
    code: `void createListParent(ListParent &LP) {
    LP.first = NULL;
}`,
    inputExample: "ListParent LP;\ncreateListParent(LP);",
    outputExample: "List parent berhasil diinisialisasi (kosong, first = NULL)",
    notes: "Fungsi ini WAJIB dipanggil di awal program sebelum melakukan operasi apapun pada list parent. Jika tidak, program bisa error karena pointer belum diinisialisasi."
  },

  {
    id: "createListChild",
    name: "createListChild",
    category: "Inisialisasi",
    shortTitle: "Inisialisasi List Child",
    description: "Fungsi ini membuat list kosong untuk menyimpan data mahasiswa (child). List ini harus diinisialisasi terlebih dahulu sebelum bisa digunakan untuk menyimpan data.",
    flow: [
      "Terima parameter list child (LC) yang akan diinisialisasi",
      "Set pointer first dari list child menjadi NULL",
      "List child sekarang sudah siap digunakan (dalam keadaan kosong)"
    ],
    code: `void createListChild(ListChild &LC) {
    LC.first = NULL;
}`,
    inputExample: "ListChild LC;\ncreateListChild(LC);",
    outputExample: "List child berhasil diinisialisasi (kosong, first = NULL)",
    notes: "Fungsi ini WAJIB dipanggil di awal program sebelum melakukan operasi apapun pada list child. Jika tidak, program bisa error karena pointer belum diinisialisasi."
  },

  {
    id: "createListRelasi",
    name: "createListRelasi",
    category: "Inisialisasi",
    shortTitle: "Inisialisasi List Relasi",
    description: "Fungsi ini membuat list kosong untuk menyimpan relasi antara mata kuliah dan mahasiswa. List relasi berfungsi sebagai penghubung antara parent (mata kuliah) dan child (mahasiswa).",
    flow: [
      "Terima parameter list relasi (LR) yang akan diinisialisasi",
      "Set pointer first dari list relasi menjadi NULL",
      "List relasi sekarang sudah siap digunakan (dalam keadaan kosong)"
    ],
    code: `void createListRelasi(ListRelasi &LR) {
    LR.first = NULL;
}`,
    inputExample: "ListRelasi LR;\ncreateListRelasi(LR);",
    outputExample: "List relasi berhasil diinisialisasi (kosong, first = NULL)",
    notes: "Fungsi ini WAJIB dipanggil sebelum membuat relasi antara parent dan child. List relasi adalah jembatan penghubung antara mata kuliah dan mahasiswa."
  },

  /* ========================================
     ALOKASI MEMORI
  ======================================== */
  {
    id: "allocateParent",
    name: "allocateParent",
    category: "Alokasi Memori",
    shortTitle: "Alokasi Node Parent",
    description: "Fungsi ini membuat node baru untuk menyimpan data mata kuliah. Memori dialokasikan secara dinamis dan data mata kuliah dimasukkan ke dalam node tersebut.",
    flow: [
      "Terima data mata kuliah (kodeMK, nama, SKS, kapasitas, dosen)",
      "Buat node parent baru dengan mengalokasikan memori (new elmParent)",
      "Simpan data mata kuliah ke dalam field info dari node",
      "Set pointer next menjadi NULL (karena belum terhubung ke node lain)",
      "Kembalikan alamat/pointer dari node yang baru dibuat"
    ],
    code: `addressParent allocateParent(infotypeParent x) {
    addressParent P = new elmParent;
    P->info = x;
    P->next = NULL;
    return P;
}`,
    inputExample: "infotypeParent matkul = {\"D1\", \"Struktur Data\", 3, 40, \"Bu Rina\"};\naddressParent P = allocateParent(matkul);",
    outputExample: "Mengembalikan pointer ke node parent baru yang berisi data mata kuliah",
    notes: "Memori dialokasikan dengan 'new', jadi harus di-dealokasi dengan 'delete' saat tidak terpakai lagi untuk mencegah memory leak."
  },

  {
    id: "allocateChild",
    name: "allocateChild",
    category: "Alokasi Memori",
    shortTitle: "Alokasi Node Child",
    description: "Fungsi ini membuat node baru untuk menyimpan data mahasiswa. Memori dialokasikan secara dinamis dan data mahasiswa dimasukkan ke dalam node tersebut.",
    flow: [
      "Terima data mahasiswa (NIM, nama, prodi, angkatan, status)",
      "Buat node child baru dengan mengalokasikan memori (new elmChild)",
      "Simpan data mahasiswa ke dalam field info dari node",
      "Set pointer next menjadi NULL (karena belum terhubung ke node lain)",
      "Kembalikan alamat/pointer dari node yang baru dibuat"
    ],
    code: `addressChild allocateChild(infotypeChild x) {
    addressChild C = new elmChild;
    C->info = x;
    C->next = NULL;
    return C;
}`,
    inputExample: "infotypeChild mahasiswa = {\"M01\", \"Arif\", \"IF\", 2022, \"Aktif\"};\naddressChild C = allocateChild(mahasiswa);",
    outputExample: "Mengembalikan pointer ke node child baru yang berisi data mahasiswa",
    notes: "Memori dialokasikan dengan 'new', jadi harus di-dealokasi dengan 'delete' saat tidak terpakai lagi untuk mencegah memory leak."
  },

  {
    id: "allocateRelasi",
    name: "allocateRelasi",
    category: "Alokasi Memori",
    shortTitle: "Alokasi Node Relasi",
    description: "Fungsi ini membuat node relasi baru yang menghubungkan satu mata kuliah (parent) dengan satu mahasiswa (child). Node relasi ini menyimpan pointer ke kedua node tersebut.",
    flow: [
      "Terima pointer ke node parent (mata kuliah) dan node child (mahasiswa)",
      "Buat node relasi baru dengan mengalokasikan memori (new elmRelasi)",
      "Simpan pointer parent ke field parent dari node relasi",
      "Simpan pointer child ke field child dari node relasi",
      "Set pointer next menjadi NULL (karena belum terhubung ke relasi lain)",
      "Kembalikan alamat/pointer dari node relasi yang baru dibuat"
    ],
    code: `addressRelasi allocateRelasi(addressParent P, addressChild C) {
    addressRelasi R = new elmRelasi;
    R->parent = P;
    R->child = C;
    R->next = NULL;
    return R;
}`,
    inputExample: "addressRelasi R = allocateRelasi(nodeMataKuliah, nodeMahasiswa);",
    outputExample: "Mengembalikan pointer ke node relasi baru yang menghubungkan parent dan child",
    notes: "Kedua pointer (parent dan child) HARUS valid (bukan NULL) sebelum membuat relasi. Jika salah satu NULL, relasi tidak bisa dibuat."
  },

  /* ========================================
     PENAMBAHAN DATA
  ======================================== */
  {
    id: "insertElementParent",
    name: "insertElementParent",
    category: "Penambahan Data",
    shortTitle: "Tambah Mata Kuliah",
    description: "Fungsi ini menambahkan mata kuliah baru ke dalam list parent. Data mata kuliah akan ditambahkan di akhir list (tail insertion) sehingga urutan data sesuai dengan urutan input.",
    flow: [
      "Terima data mata kuliah yang akan ditambahkan",
      "Buat node parent baru dengan memanggil allocateParent",
      "Cek apakah list parent masih kosong (first == NULL)",
      "Jika kosong: set node baru sebagai first",
      "Jika tidak kosong: traversal ke akhir list dengan looping sampai next == NULL",
      "Hubungkan node terakhir ke node baru (next = node baru)",
      "Data mata kuliah berhasil ditambahkan di akhir list"
    ],
    code: `void insertElementParent(ListParent &LP, infotypeParent x) {
    addressParent P = allocateParent(x);

    if (LP.first == NULL)
        LP.first = P;
    else {
        addressParent Q = LP.first;
        while (Q->next != NULL)
            Q = Q->next;
        Q->next = P;
    }
}`,
    inputExample: "infotypeParent matkul = {\"D2\", \"Basis Data\", 3, 35, \"Pa Andi\"};\ninsertElementParent(LP, matkul);",
    outputExample: "Mata kuliah baru berhasil ditambahkan di akhir list parent",
    notes: "Menggunakan tail insertion sehingga kompleksitas waktu O(n) dimana n adalah jumlah mata kuliah. Setiap insert harus traversal ke akhir list terlebih dahulu."
  },

  {
    id: "insertElementChild",
    name: "insertElementChild",
    category: "Penambahan Data",
    shortTitle: "Tambah Mahasiswa",
    description: "Fungsi ini menambahkan mahasiswa baru ke dalam list child. Data mahasiswa akan ditambahkan di akhir list (tail insertion) sehingga urutan data sesuai dengan urutan input.",
    flow: [
      "Terima data mahasiswa yang akan ditambahkan",
      "Buat node child baru dengan memanggil allocateChild",
      "Cek apakah list child masih kosong (first == NULL)",
      "Jika kosong: set node baru sebagai first",
      "Jika tidak kosong: traversal ke akhir list dengan looping sampai next == NULL",
      "Hubungkan node terakhir ke node baru (next = node baru)",
      "Data mahasiswa berhasil ditambahkan di akhir list"
    ],
    code: `void insertElementChild(ListChild &LC, infotypeChild x) {
    addressChild C = allocateChild(x);

    if (LC.first == NULL)
        LC.first = C;
    else {
        addressChild Q = LC.first;
        while (Q->next != NULL)
            Q = Q->next;
        Q->next = C;
    }
}`,
    inputExample: "infotypeChild mahasiswa = {\"M02\", \"Lala\", \"IT\", 2024, \"Aktif\"};\ninsertElementChild(LC, mahasiswa);",
    outputExample: "Mahasiswa baru berhasil ditambahkan di akhir list child",
    notes: "Menggunakan tail insertion sehingga kompleksitas waktu O(n) dimana n adalah jumlah mahasiswa. Setiap insert harus traversal ke akhir list terlebih dahulu."
  },

  {
    id: "insertElementRelasi",
    name: "insertElementRelasi",
    category: "Penambahan Data",
    shortTitle: "Tambah Relasi MK-Mahasiswa",
    description: "Fungsi ini membuat relasi (hubungan) antara satu mata kuliah dengan satu mahasiswa. Relasi ini menandakan bahwa mahasiswa tersebut mengambil mata kuliah tersebut.",
    flow: [
      "Terima kode mata kuliah (kodeMK) dan NIM mahasiswa yang akan dihubungkan",
      "Cari node parent dengan kodeMK tersebut di list parent menggunakan findElementParent",
      "Cari node child dengan NIM tersebut di list child menggunakan findElementChild",
      "Cek apakah kedua node ditemukan (tidak NULL)",
      "Jika salah satu NULL: batalkan operasi (return), karena salah satu data tidak ada",
      "Jika kedua ditemukan: buat node relasi baru dengan allocateRelasi",
      "Cek apakah list relasi masih kosong",
      "Jika kosong: set node relasi sebagai first",
      "Jika tidak kosong: traversal ke akhir list relasi dan tambahkan di akhir",
      "Relasi berhasil dibuat, mahasiswa sekarang terdaftar di mata kuliah tersebut"
    ],
    code: `void insertElementRelasi(ListRelasi &LR, ListParent LP, ListChild LC,
                         string kodeMK, string NIM) {

    addressParent P = findElementParent(LP, kodeMK);
    addressChild  C = findElementChild(LC, NIM);

    if (P == NULL || C == NULL) return;

    addressRelasi R = allocateRelasi(P, C);

    if (LR.first == NULL)
        LR.first = R;
    else {
        addressRelasi Q = LR.first;
        while (Q->next != NULL)
            Q = Q->next;
        Q->next = R;
    }
}`,
    inputExample: "insertElementRelasi(LR, LP, LC, \"D1\", \"M01\");\n// Mendaftarkan mahasiswa M01 ke mata kuliah D1",
    outputExample: "Relasi baru berhasil dibuat. Mahasiswa M01 sekarang terdaftar di mata kuliah D1",
    notes: "Fungsi ini memvalidasi keberadaan parent dan child sebelum membuat relasi. TIDAK mengecek relasi duplikat, jadi bisa saja mahasiswa yang sama didaftarkan 2x ke mata kuliah yang sama."
  },

  /* ========================================
     PENCARIAN DATA
  ======================================== */
  {
    id: "findElementParent",
    name: "findElementParent",
    category: "Pencarian Data",
    shortTitle: "Cari Mata Kuliah",
    description: "Fungsi ini mencari mata kuliah tertentu di dalam list parent berdasarkan kode mata kuliah (kodeMK). Fungsi mengembalikan pointer ke node jika ditemukan, atau NULL jika tidak ditemukan.",
    flow: [
      "Terima kode mata kuliah (kodeMK) yang akan dicari",
      "Mulai dari node pertama (first) di list parent",
      "Looping setiap node di list parent",
      "Cek apakah kodeMK dari node saat ini sama dengan kodeMK yang dicari",
      "Jika sama: kembalikan pointer ke node tersebut (data ditemukan)",
      "Jika tidak sama: lanjut ke node berikutnya",
      "Jika sampai akhir list tidak ketemu: kembalikan NULL (data tidak ada)"
    ],
    code: `addressParent findElementParent(ListParent LP, string kodeMK) {
    addressParent P = LP.first;
    while (P != NULL) {
        if (P->info.kodeMK == kodeMK)
            return P;
        P = P->next;
    }
    return NULL;
}`,
    inputExample: "addressParent matkul = findElementParent(LP, \"D1\");\nif (matkul != NULL) { /* data ditemukan */ }",
    outputExample: "Mengembalikan pointer ke node mata kuliah D1, atau NULL jika tidak ditemukan",
    notes: "Kompleksitas waktu O(n) karena menggunakan linear search. Dalam worst case harus mengecek semua node di list parent."
  },

  {
    id: "findElementChild",
    name: "findElementChild",
    category: "Pencarian Data",
    shortTitle: "Cari Mahasiswa",
    description: "Fungsi ini mencari mahasiswa tertentu di dalam list child berdasarkan NIM. Fungsi mengembalikan pointer ke node jika ditemukan, atau NULL jika tidak ditemukan.",
    flow: [
      "Terima NIM mahasiswa yang akan dicari",
      "Mulai dari node pertama (first) di list child",
      "Looping setiap node di list child",
      "Cek apakah NIM dari node saat ini sama dengan NIM yang dicari",
      "Jika sama: kembalikan pointer ke node tersebut (data ditemukan)",
      "Jika tidak sama: lanjut ke node berikutnya",
      "Jika sampai akhir list tidak ketemu: kembalikan NULL (data tidak ada)"
    ],
    code: `addressChild findElementChild(ListChild LC, string NIM) {
    addressChild C = LC.first;
    while (C != NULL) {
        if (C->info.NIM == NIM)
            return C;
        C = C->next;
    }
    return NULL;
}`,
    inputExample: "addressChild mhs = findElementChild(LC, \"M01\");\nif (mhs != NULL) { /* data ditemukan */ }",
    outputExample: "Mengembalikan pointer ke node mahasiswa M01, atau NULL jika tidak ditemukan",
    notes: "Kompleksitas waktu O(n) karena menggunakan linear search. Dalam worst case harus mengecek semua node di list child."
  },

  /* ========================================
     PENGHAPUSAN DATA
  ======================================== */
  {
    id: "deleteElementRelation",
    name: "deleteElementRelation",
    category: "Penghapusan Data",
    shortTitle: "Hapus Relasi MK-Mahasiswa",
    description: "Fungsi ini menghapus relasi antara satu mata kuliah dengan satu mahasiswa. Relasi dihapus berdasarkan kodeMK dan NIM, kemudian memori node relasi di-dealokasi.",
    flow: [
      "Terima kodeMK dan NIM dari relasi yang akan dihapus",
      "Mulai dari node pertama di list relasi",
      "Looping setiap node relasi sambil menyimpan node sebelumnya (prev)",
      "Cek apakah kodeMK dan NIM dari node relasi cocok dengan yang dicari",
      "Jika cocok:",
      "  - Jika node ada di awal list: set first ke node berikutnya",
      "  - Jika node di tengah/akhir: hubungkan prev ke node berikutnya",
      "  - Hapus node relasi dari memori (delete)",
      "  - Selesai (return)",
      "Jika sampai akhir tidak ketemu: tidak ada yang dihapus"
    ],
    code: `void deleteElementRelation(ListRelasi &LR, string kodeMK, string NIM) {
    addressRelasi R = LR.first;
    addressRelasi prev = NULL;

    while (R != NULL) {
        if (R->parent->info.kodeMK == kodeMK &&
            R->child->info.NIM == NIM) {

            if (prev == NULL)
                LR.first = R->next;
            else
                prev->next = R->next;

            delete R;
            return;
        }
        prev = R;
        R = R->next;
    }
}`,
    inputExample: "deleteElementRelation(LR, \"D1\", \"M01\");\n// Hapus relasi: mahasiswa M01 keluar dari mata kuliah D1",
    outputExample: "Relasi antara D1 dan M01 berhasil dihapus, memori node relasi sudah dibebaskan",
    notes: "Hanya menghapus relasi pertama yang cocok. Jika tidak ditemukan relasi yang cocok, tidak ada yang terjadi (fungsi return tanpa error)."
  },

  {
    id: "deleteElementParent",
    name: "deleteElementParent",
    category: "Penghapusan Data",
    shortTitle: "Hapus Mata Kuliah",
    description: "Fungsi ini menghapus mata kuliah dari list parent BESERTA SEMUA relasi yang terkait dengan mata kuliah tersebut. Ini adalah cascade delete untuk menjaga integritas data.",
    flow: [
      "Terima kodeMK dari mata kuliah yang akan dihapus",
      "Cari node parent dengan kodeMK tersebut di list parent",
      "Jika ditemukan:",
      "  TAHAP 1 - Hapus semua relasi terkait:",
      "    - Loop seluruh list relasi",
      "    - Cek setiap relasi, jika menunjuk ke parent ini, hapus relasi tersebut",
      "    - Dealokasi memori setiap relasi yang dihapus",
      "  TAHAP 2 - Hapus node parent:",
      "    - Putuskan hubungan node parent dari list",
      "    - Dealokasi memori node parent",
      "Semua data mata kuliah dan relasinya berhasil dihapus"
    ],
    code: `void deleteElementParent(ListParent &LP, ListRelasi &LR, string kodeMK) {
    addressParent P = LP.first;
    addressParent prev = NULL;

    while (P != NULL) {
        if (P->info.kodeMK == kodeMK) {

            // Hapus semua relasi yg menunjuk parent ini
            addressRelasi R = LR.first;
            addressRelasi prevR = NULL;

            while (R != NULL) {
                if (R->parent->info.kodeMK == kodeMK) {
                    if (prevR == NULL)
                        LR.first = R->next;
                    else
                        prevR->next = R->next;

                    delete R;
                    R = (prevR == NULL) ? LR.first : prevR->next;
                } else {
                    prevR = R;
                    R = R->next;
                }
            }

            // Hapus parent dari list
            if (prev == NULL)
                LP.first = P->next;
            else
                prev->next = P->next;

            delete P;
            return;
        }
        prev = P;
        P = P->next;
    }
}`,
    inputExample: "deleteElementParent(LP, LR, \"D1\");\n// Hapus mata kuliah D1 dan semua mahasiswa yang terdaftar",
    outputExample: "Mata kuliah D1 dihapus dari list, semua relasi mahasiswa ke D1 juga dihapus",
    notes: "PENTING: Ini cascade delete - menghapus parent DAN semua relasinya. Mencegah dangling pointer (relasi yang menunjuk ke parent yang sudah tidak ada)."
  },

  {
    id: "deleteElementChild",
    name: "deleteElementChild",
    category: "Penghapusan Data",
    shortTitle: "Hapus Mahasiswa",
    description: "Fungsi ini menghapus mahasiswa dari list child BESERTA SEMUA relasi yang terkait dengan mahasiswa tersebut. Ini adalah cascade delete untuk menjaga integritas data.",
    flow: [
      "Terima NIM dari mahasiswa yang akan dihapus",
      "Cari node child dengan NIM tersebut di list child",
      "Jika ditemukan:",
      "  TAHAP 1 - Hapus semua relasi terkait:",
      "    - Loop seluruh list relasi",
      "    - Cek setiap relasi, jika menunjuk ke child ini, hapus relasi tersebut",
      "    - Dealokasi memori setiap relasi yang dihapus",
      "  TAHAP 2 - Hapus node child:",
      "    - Putuskan hubungan node child dari list",
      "    - Dealokasi memori node child",
      "Semua data mahasiswa dan relasinya berhasil dihapus"
    ],
    code: `void deleteElementChild(ListChild &LC, ListRelasi &LR, string NIM) {
    addressChild C = LC.first;
    addressChild prev = NULL;

    while (C != NULL) {
        if (C->info.NIM == NIM) {

            // hapus seluruh relasi yg menunjuk child ini
            addressRelasi R = LR.first;
            addressRelasi prevR = NULL;

            while (R != NULL) {
                if (R->child->info.NIM == NIM) {
                    if (prevR == NULL)
                        LR.first = R->next;
                    else
                        prevR->next = R->next;

                    delete R;
                    R = (prevR == NULL) ? LR.first : prevR->next;
                } else {
                    prevR = R;
                    R = R->next;
                }
            }

            // remove child dari list
            if (prev == NULL)
                LC.first = C->next;
            else
                prev->next = C->next;

            delete C;
            return;
        }
        prev = C;
        C = C->next;
    }
}`,
    inputExample: "deleteElementChild(LC, LR, \"M01\");\n// Hapus mahasiswa M01 dan semua mata kuliah yang diambilnya",
    outputExample: "Mahasiswa M01 dihapus dari list, semua relasi ke mata kuliah juga dihapus",
    notes: "PENTING: Ini cascade delete - menghapus child DAN semua relasinya. Mencegah dangling pointer (relasi yang menunjuk ke child yang sudah tidak ada)."
  },

  /* ========================================
     PENGECEKAN RELASI
  ======================================== */
  {
    id: "isRelated",
    name: "isRelated",
    category: "Pengecekan Relasi",
    shortTitle: "Cek Relasi Spesifik",
    description: "Fungsi ini mengecek apakah ada relasi antara satu mata kuliah dengan satu mahasiswa tertentu. Mengembalikan true jika relasi ada, false jika tidak.",
    flow: [
      "Terima kodeMK dan NIM yang akan dicek relasinya",
      "Loop seluruh list relasi dari awal sampai akhir",
      "Untuk setiap node relasi:",
      "  - Cek apakah kodeMK dan NIM cocok dengan relasi ini",
      "  - Jika cocok: kembalikan true (relasi ditemukan)",
      "Jika sampai akhir list tidak ketemu: kembalikan false (tidak ada relasi)"
    ],
    code: `bool isRelated(ListRelasi LR, string kodeMK, string NIM) {
    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->parent->info.kodeMK == kodeMK &&
            R->child->info.NIM == NIM)
            return true;
        R = R->next;
    }
    return false;
}`,
    inputExample: "if (isRelated(LR, \"D1\", \"M01\")) {\n  cout << \"M01 terdaftar di D1\";\n}",
    outputExample: "true jika mahasiswa M01 terdaftar di mata kuliah D1, false jika tidak",
    notes: "Berguna untuk validasi sebelum insert relasi (cek duplikat) atau sebelum operasi lainnya."
  },

  {
    id: "isChildConnected",
    name: "isChildConnected",
    category: "Pengecekan Relasi",
    shortTitle: "Cek Mahasiswa Punya Relasi",
    description: "Fungsi helper untuk mengecek apakah seorang mahasiswa memiliki relasi (mengambil mata kuliah). Mengembalikan true jika mahasiswa punya minimal 1 mata kuliah.",
    flow: [
      "Terima NIM mahasiswa yang akan dicek",
      "Loop seluruh list relasi",
      "Untuk setiap relasi, cek apakah menunjuk ke mahasiswa ini (NIM sama)",
      "Jika ada yang cocok: kembalikan true (mahasiswa punya mata kuliah)",
      "Jika tidak ada yang cocok: kembalikan false (mahasiswa tidak punya mata kuliah)"
    ],
    code: `bool isChildConnected(ListRelasi LR, string NIM) {
    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->child->info.NIM == NIM)
            return true;
        R = R->next;
    }
    return false;
}`,
    inputExample: "if (isChildConnected(LR, \"M01\")) {\n  cout << \"M01 mengambil mata kuliah\";\n}",
    outputExample: "true jika M01 punya minimal 1 mata kuliah, false jika tidak punya",
    notes: "Digunakan oleh listChildTanpaParent untuk filter mahasiswa tanpa mata kuliah."
  },

  {
    id: "isParentConnected",
    name: "isParentConnected",
    category: "Pengecekan Relasi",
    shortTitle: "Cek Mata Kuliah Punya Relasi",
    description: "Fungsi helper untuk mengecek apakah suatu mata kuliah memiliki relasi (ada mahasiswa yang mengambil). Mengembalikan true jika mata kuliah punya minimal 1 mahasiswa.",
    flow: [
      "Terima kodeMK mata kuliah yang akan dicek",
      "Loop seluruh list relasi",
      "Untuk setiap relasi, cek apakah menunjuk ke mata kuliah ini (kodeMK sama)",
      "Jika ada yang cocok: kembalikan true (mata kuliah punya mahasiswa)",
      "Jika tidak ada yang cocok: kembalikan false (mata kuliah kosong)"
    ],
    code: `bool isParentConnected(ListRelasi LR, string kodeMK) {
    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->parent->info.kodeMK == kodeMK)
            return true;
        R = R->next;
    }
    return false;
}`,
    inputExample: "if (isParentConnected(LR, \"D1\")) {\n  cout << \"D1 punya mahasiswa\";\n}",
    outputExample: "true jika D1 punya minimal 1 mahasiswa, false jika kosong",
    notes: "Digunakan oleh listParentTanpaChild untuk filter mata kuliah tanpa mahasiswa."
  },

  /* ========================================
     TAMPILAN DATA
  ======================================== */
  {
    id: "showAllDataParent",
    name: "showAllDataParent",
    category: "Tampilan Data",
    shortTitle: "Tampilkan Semua Mata Kuliah",
    description: "Fungsi ini menampilkan semua data mata kuliah yang ada di list parent dalam format tabel yang rapi. Menampilkan kodeMK, namaMK, SKS, kapasitas, dan nama dosen.",
    flow: [
      "Tampilkan header tabel 'DATA MATA KULIAH'",
      "Mulai dari node pertama di list parent",
      "Untuk setiap node parent:",
      "  - Tampilkan garis pembatas",
      "  - Tampilkan kode mata kuliah",
      "  - Tampilkan nama mata kuliah",
      "  - Tampilkan jumlah SKS",
      "  - Tampilkan kapasitas mahasiswa",
      "  - Tampilkan nama dosen pengampu",
      "  - Pindah ke node berikutnya",
      "Loop sampai semua mata kuliah ditampilkan",
      "Tampilkan garis penutup tabel"
    ],
    code: `void showAllDataParent(ListParent LP) {
    cout << "\\n==================== DATA MATA KULIAH ====================\\n";

    addressParent P = LP.first;
    while (P != NULL) {
        cout << "+--------------------------------------------------------+\\n";
        cout << "| Kode MK    : " << P->info.kodeMK << "\\n";
        cout << "| Nama MK    : " << P->info.namaMK << "\\n";
        cout << "| SKS        : " << P->info.SKS << "\\n";
        cout << "| Kapasitas  : " << P->info.kapasitas << "\\n";
        cout << "| Dosen      : " << P->info.dosen << "\\n";
        P = P->next;
    }
    cout << "+--------------------------------------------------------+\\n";
}`,
    inputExample: "showAllDataParent(LP);",
    outputExample: "Menampilkan daftar lengkap semua mata kuliah dalam format tabel dengan informasi: kode, nama, SKS, kapasitas, dan dosen.",
    notes: "Output ke console. Traversal sekali dari awal sampai akhir list parent. Kompleksitas waktu: O(n) dimana n adalah jumlah mata kuliah.",
    cliExampleOutput: `==================== DATA MATA KULIAH ====================
+--------------------------------------------------------+
| Kode MK    : D1
| Nama MK    : Struktur Data
| SKS        : 3
| Kapasitas  : 40
| Dosen      : Bu Rina
+--------------------------------------------------------+
| Kode MK    : D2
| Nama MK    : Basis Data
| SKS        : 3
| Kapasitas  : 35
| Dosen      : Pa Andi
+--------------------------------------------------------+
| Kode MK    : D3
| Nama MK    : Mobile Programming
| SKS        : 3
| Kapasitas  : 45
| Dosen      : Bu Nia
+--------------------------------------------------------+
| Kode MK    : D4
| Nama MK    : Algoritma
| SKS        : 3
| Kapasitas  : 50
| Dosen      : Pak Budi
+--------------------------------------------------------+`
  },

  {
    id: "showAllDataChild",
    name: "showAllDataChild",
    category: "Tampilan Data",
    shortTitle: "Tampilkan Semua Mahasiswa",
    description: "Fungsi ini menampilkan semua data mahasiswa yang ada di list child dalam format tabel yang rapi. Menampilkan NIM, nama, prodi, angkatan, dan status dari setiap mahasiswa.",
    flow: [
      "Tampilkan header tabel 'DATA MAHASISWA'",
      "Mulai dari node pertama di list child",
      "Untuk setiap node child:",
      "  - Tampilkan garis pembatas",
      "  - Tampilkan NIM mahasiswa",
      "  - Tampilkan nama mahasiswa",
      "  - Tampilkan program studi",
      "  - Tampilkan tahun angkatan",
      "  - Tampilkan status (Aktif/Tidak Aktif)",
      "  - Pindah ke node berikutnya",
      "Loop sampai semua mahasiswa ditampilkan",
      "Tampilkan garis penutup tabel"
    ],
    code: `void showAllDataChild(ListChild LC) {
    cout << "\\n==================== DATA MAHASISWA ====================\\n";

    addressChild C = LC.first;
    while (C != NULL) {
        cout << "+--------------------------------------------------------+\\n";
        cout << "| NIM        : " << C->info.NIM << "\\n";
        cout << "| Nama       : " << C->info.nama << "\\n";
        cout << "| Prodi      : " << C->info.prodi << "\\n";
        cout << "| Angkatan   : " << C->info.angkatan << "\\n";
        cout << "| Status     : " << C->info.status << "\\n";
        C = C->next;
    }
    cout << "+--------------------------------------------------------+\\n";
}`,
    inputExample: "showAllDataChild(LC);",
    outputExample: "Menampilkan daftar lengkap semua mahasiswa dalam format tabel dengan informasi: NIM, nama, prodi, angkatan, dan status.",
    notes: "Output ke console. Traversal sekali dari awal sampai akhir list child. Kompleksitas waktu: O(n) dimana n adalah jumlah mahasiswa.",
    cliExampleOutput: `==================== DATA MAHASISWA ====================
+--------------------------------------------------------+
| NIM        : M01
| Nama       : Arif
| Prodi      : IF
| Angkatan   : 2022
| Status     : Aktif
+--------------------------------------------------------+
| NIM        : M02
| Nama       : Lala
| Prodi      : IT
| Angkatan   : 2024
| Status     : Aktif
+--------------------------------------------------------+
| NIM        : M03
| Nama       : Neila
| Prodi      : IT
| Angkatan   : 2023
| Status     : Aktif
+--------------------------------------------------------+
| NIM        : M04
| Nama       : Tiara
| Prodi      : IT
| Angkatan   : 2022
| Status     : Aktif
+--------------------------------------------------------+`
  },

  {
    id: "showChildOfParent",
    name: "showChildOfParent",
    category: "Tampilan Data",
    shortTitle: "Tampilkan Mahasiswa per Mata Kuliah",
    description: "Fungsi ini menampilkan semua mahasiswa yang terdaftar di suatu mata kuliah tertentu. Diberikan kodeMK, fungsi akan menampilkan NIM dan nama dari setiap mahasiswa yang mengambil mata kuliah tersebut.",
    flow: [
      "Terima parameter kodeMK yang ingin ditampilkan mahasiswanya",
      "Tampilkan header dengan kode mata kuliah",
      "Mulai dari node pertama di list relasi",
      "Untuk setiap node relasi:",
      "  - Cek apakah kodeMK parent sama dengan kodeMK yang dicari",
      "  - Jika sama, tampilkan NIM dan nama child (mahasiswa)",
      "  - Tandai bahwa ada data ditemukan",
      "  - Lanjut ke node relasi berikutnya",
      "Jika tidak ada mahasiswa ditemukan, tampilkan pesan kosong",
      "Tampilkan garis penutup"
    ],
    code: `void showChildOfParent(ListRelasi LR, string kodeMK) {
    cout << "\\n=========== DAFTAR MAHASISWA UNTUK MK " << kodeMK << " ===========\\n";

    addressRelasi R = LR.first;
    bool found = false;

    while (R != NULL) {
        if (R->parent->info.kodeMK == kodeMK) {
            cout << "| " << R->child->info.NIM
                 << " - " << R->child->info.nama << "\\n";
            found = true;
        }
        R = R->next;
    }

    if (!found)
        cout << "(Tidak ada mahasiswa untuk MK ini)\\n";

    cout << "=============================================================\\n";
}`,
    inputExample: "showChildOfParent(LR, \"D1\"); // Tampilkan mahasiswa yang mengambil mata kuliah D1",
    outputExample: "Menampilkan daftar mahasiswa yang mengambil mata kuliah tersebut, atau pesan kosong jika tidak ada mahasiswa terdaftar.",
    notes: "Traversal seluruh list relasi untuk mencari semua pendaftaran yang cocok. Kompleksitas: O(n) dimana n adalah jumlah relasi."
  },

  {
    id: "showParentOfChild",
    name: "showParentOfChild",
    category: "Tampilan Data",
    shortTitle: "Tampilkan Mata Kuliah per Mahasiswa",
    description: "Fungsi ini menampilkan semua mata kuliah yang diambil oleh seorang mahasiswa tertentu. Diberikan NIM, fungsi akan menampilkan kode dan nama mata kuliah yang diambil mahasiswa tersebut.",
    flow: [
      "Terima parameter NIM yang ingin ditampilkan mata kuliahnya",
      "Tampilkan header dengan NIM mahasiswa",
      "Mulai dari node pertama di list relasi",
      "Untuk setiap node relasi:",
      "  - Cek apakah NIM child sama dengan NIM yang dicari",
      "  - Jika sama, tampilkan kodeMK dan namaMK parent (mata kuliah)",
      "  - Tandai bahwa ada data ditemukan",
      "  - Lanjut ke node relasi berikutnya",
      "Jika tidak ada mata kuliah ditemukan, tampilkan pesan kosong",
      "Tampilkan garis penutup"
    ],
    code: `void showParentOfChild(ListRelasi LR, string NIM) {
    cout << "\\n=========== DAFTAR MK YANG DIAMBIL OLEH " << NIM << " ===========\\n";

    addressRelasi R = LR.first;
    bool found = false;

    while (R != NULL) {
        if (R->child->info.NIM == NIM) {
            cout << "| " << R->parent->info.kodeMK
                 << " - " << R->parent->info.namaMK << "\\n";
            found = true;
        }
        R = R->next;
    }

    if (!found)
        cout << "(Mahasiswa ini belum mengambil mata kuliah)\\n";

    cout << "==============================================================\\n";
}`,
    inputExample: "showParentOfChild(LR, \"M01\"); // Tampilkan mata kuliah yang diambil mahasiswa M01",
    outputExample: "Menampilkan daftar mata kuliah yang diambil mahasiswa tersebut, atau pesan kosong jika mahasiswa belum mengambil mata kuliah apapun.",
    notes: "Traversal seluruh list relasi untuk mencari semua pendaftaran yang cocok. Kompleksitas: O(n) dimana n adalah jumlah relasi."
  },

  {
    id: "showParentWithChild",
    name: "showParentWithChild",
    category: "Tampilan Data",
    shortTitle: "Tampilkan MK beserta Mahasiswanya",
    description: "Fungsi ini menampilkan seluruh mata kuliah beserta daftar mahasiswa yang terdaftar di setiap mata kuliah tersebut. Untuk setiap mata kuliah, akan ditampilkan kode dan nama mata kuliah diikuti dengan list mahasiswa yang mengambilnya.",
    flow: [
      "Tampilkan header 'DATA MK BESERTA DAFTAR MAHASISWA'",
      "Mulai dari node pertama di list parent (mata kuliah)",
      "Untuk setiap mata kuliah:",
      "  - Tampilkan nama mata kuliah",
      "  - Loop seluruh list relasi untuk mencari mahasiswa yang mengambil MK ini",
      "  - Untuk setiap relasi:",
      "    * Jika kodeMK parent cocok dengan MK saat ini",
      "    * Tampilkan NIM dan nama mahasiswa dengan indentasi",
      "    * Tandai bahwa ada mahasiswa ditemukan",
      "  - Jika tidak ada mahasiswa, tampilkan pesan '(Tidak memiliki mahasiswa)'",
      "  - Tampilkan garis pembatas",
      "  - Pindah ke mata kuliah berikutnya",
      "Loop sampai semua mata kuliah selesai ditampilkan",
      "Tampilkan garis penutup"
    ],
    code: `void showParentWithChild(ListParent LP, ListRelasi LR) {
    cout << "\\n=========== DATA MK BESERTA DAFTAR MAHASISWA ===========\\n";

    addressParent P = LP.first;
    while (P != NULL) {

        cout << "\\n[ " << P->info.kodeMK << " - " << P->info.namaMK << " ]\\n";

        addressRelasi R = LR.first;
        bool found = false;

        while (R != NULL) {
            if (R->parent->info.kodeMK == P->info.kodeMK) {
                cout << "   -> " << R->child->info.NIM
                     << " - " << R->child->info.nama << "\\n";
                found = true;
            }
            R = R->next;
        }

        if (!found)
            cout << "   (Tidak memiliki mahasiswa)\\n";

        cout << "----------------------------------------------------------\\n";
        P = P->next;
    }

    cout << "===========================================================\\n";
}`,
    inputExample: "showParentWithChild(LP, LR);",
    outputExample: "Menampilkan tampilan hierarkis: setiap mata kuliah diikuti dengan daftar mahasiswa yang terdaftar di mata kuliah tersebut.",
    notes: "Traversal bersarang: O(n*m) dimana n adalah jumlah parent dan m adalah jumlah relasi. Menampilkan semua mata kuliah termasuk yang tidak memiliki mahasiswa.",
    cliExampleOutput: `=========== DATA MK BESERTA DAFTAR MAHASISWA ===========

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
===========================================================`
  },

  {
    id: "showChildWithParent",
    name: "showChildWithParent",
    category: "Tampilan Data",
    shortTitle: "Tampilkan Mahasiswa beserta MK-nya",
    description: "Fungsi ini menampilkan seluruh mahasiswa beserta daftar mata kuliah yang diambil oleh setiap mahasiswa tersebut. Untuk setiap mahasiswa, akan ditampilkan NIM dan nama diikuti dengan list mata kuliah yang diambilnya.",
    flow: [
      "Tampilkan header 'DATA MAHASISWA BESERTA MK'",
      "Mulai dari node pertama di list child (mahasiswa)",
      "Untuk setiap mahasiswa:",
      "  - Tampilkan NIM dan nama mahasiswa",
      "  - Loop seluruh list relasi untuk mencari mata kuliah yang diambil mahasiswa ini",
      "  - Untuk setiap relasi:",
      "    * Jika NIM child cocok dengan mahasiswa saat ini",
      "    * Tampilkan kodeMK dan namaMK dengan indentasi",
      "    * Tandai bahwa ada mata kuliah ditemukan",
      "  - Jika tidak ada mata kuliah, tampilkan pesan '(Tidak mengambil mata kuliah)'",
      "  - Tampilkan garis pembatas",
      "  - Pindah ke mahasiswa berikutnya",
      "Loop sampai semua mahasiswa selesai ditampilkan",
      "Tampilkan garis penutup"
    ],
    code: `void showChildWithParent(ListChild LC, ListRelasi LR) {
    cout << "\\n=========== DATA MAHASISWA BESERTA MK ===========\\n";

    addressChild C = LC.first;
    while (C != NULL) {

        cout << "\\n[ " << C->info.NIM << " - " << C->info.nama << " ]\\n";

        addressRelasi R = LR.first;
        bool found = false;

        while (R != NULL) {
            if (R->child->info.NIM == C->info.NIM) {
                cout << "   -> " << R->parent->info.kodeMK
                     << " - " << R->parent->info.namaMK << "\\n";
                found = true;
            }
            R = R->next;
        }

        if (!found)
            cout << "   (Tidak mengambil mata kuliah)\\n";

        cout << "--------------------------------------------------\\n";
        C = C->next;
    }

    cout << "=====================================================\\n";
}`,
    inputExample: "showChildWithParent(LC, LR);",
    outputExample: "Menampilkan tampilan hierarkis: setiap mahasiswa diikuti dengan daftar mata kuliah yang diambilnya.",
    notes: "Traversal bersarang: O(n*m) dimana n adalah jumlah child dan m adalah jumlah relasi. Menampilkan semua mahasiswa termasuk yang belum mengambil mata kuliah.",
    cliExampleOutput: `=========== DATA MAHASISWA BESERTA MK ===========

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
=====================================================`
  },

  {
    id: "listChildTanpaParent",
    name: "listChildTanpaParent",
    category: "Tampilan Data",
    shortTitle: "Daftar Mahasiswa Tanpa Mata Kuliah",
    description: "Fungsi ini menampilkan semua mahasiswa yang belum mengambil mata kuliah apapun (tidak memiliki relasi parent). Menampilkan informasi lengkap mahasiswa dan menghitung total mahasiswa yang tidak memiliki parent.",
    flow: [
      "Tampilkan header 'DAFTAR MAHASISWA TANPA MATA KULIAH'",
      "Inisialisasi counter total = 0",
      "Mulai dari node pertama di list child",
      "Untuk setiap mahasiswa:",
      "  - Panggil isChildConnected untuk cek apakah punya relasi",
      "  - Jika TIDAK punya relasi (return false):",
      "    * Tampilkan NIM dan nama mahasiswa",
      "    * Tampilkan prodi, angkatan, dan status",
      "    * Tampilkan garis pembatas",
      "    * Tambah counter total",
      "  - Pindah ke mahasiswa berikutnya",
      "Jika total = 0, tampilkan pesan '(Tidak ada mahasiswa tanpa mata kuliah)'",
      "Tampilkan total mahasiswa tanpa parent",
      "Tampilkan garis penutup"
    ],
    code: `void listChildTanpaParent(ListChild LC, ListRelasi LR) {
    cout << "\\n=========== DAFTAR MAHASISWA TANPA MATA KULIAH ===========\\n";

    addressChild C = LC.first;
    int total = 0;

    while (C != NULL) {

        if (!isChildConnected(LR, C->info.NIM)) {

            cout << "\\n[ " << C->info.NIM << " - " << C->info.nama << " ]\\n";
            cout << "   Prodi     : " << C->info.prodi << "\\n";
            cout << "   Angkatan  : " << C->info.angkatan << "\\n";
            cout << "   Status    : " << C->info.status << "\\n";
            cout << "----------------------------------------------------------\\n";

            total++;
        }

        C = C->next;
    }

    if (total == 0) {
        cout << "\\n(Tidak ada mahasiswa tanpa mata kuliah)\\n";
    }

    cout << "\\nTotal mahasiswa tanpa parent : " << total << "\\n";
    cout << "===========================================================\\n";
}`,
    inputExample: "listChildTanpaParent(LC, LR);",
    outputExample: "Menampilkan semua mahasiswa yang belum mendaftar mata kuliah apapun, beserta informasi lengkap mereka dan total jumlahnya.",
    notes: "Menggunakan fungsi helper isChildConnected. Berguna untuk mengidentifikasi mahasiswa yang perlu didorong untuk mengambil mata kuliah. Kompleksitas: O(n*m) karena setiap mahasiswa dicek di seluruh relasi.",
    cliExampleOutput: `=========== DAFTAR MAHASISWA TANPA MATA KULIAH ===========

(Tidak ada mahasiswa tanpa mata kuliah)

Total mahasiswa tanpa parent : 0
===========================================================`
  },

  {
    id: "listParentTanpaChild",
    name: "listParentTanpaChild",
    category: "Tampilan Data",
    shortTitle: "Daftar Mata Kuliah Tanpa Mahasiswa",
    description: "Fungsi ini menampilkan semua mata kuliah yang belum memiliki mahasiswa terdaftar (tidak memiliki relasi child). Menampilkan informasi lengkap mata kuliah dan menghitung total mata kuliah yang tidak memiliki child.",
    flow: [
      "Tampilkan header 'DAFTAR MATA KULIAH TANPA MAHASISWA'",
      "Inisialisasi counter total = 0",
      "Mulai dari node pertama di list parent",
      "Untuk setiap mata kuliah:",
      "  - Panggil isParentConnected untuk cek apakah punya relasi",
      "  - Jika TIDAK punya relasi (return false):",
      "    * Tampilkan kodeMK dan namaMK",
      "    * Tampilkan SKS, kapasitas, dan dosen",
      "    * Tampilkan garis pembatas",
      "    * Tambah counter total",
      "  - Pindah ke mata kuliah berikutnya",
      "Jika total = 0, tampilkan pesan '(Semua mata kuliah memiliki mahasiswa)'",
      "Tampilkan total parent tanpa child",
      "Tampilkan garis penutup"
    ],
    code: `void listParentTanpaChild(ListParent LP, ListRelasi LR) {
    cout << "\\n=========== DAFTAR MATA KULIAH TANPA MAHASISWA ===========\\n";

    addressParent P = LP.first;
    int total = 0;

    while (P != NULL) {

        if (!isParentConnected(LR, P->info.kodeMK)) {

            cout << "\\n[ " << P->info.kodeMK << " - " << P->info.namaMK << " ]\\n";
            cout << "   SKS        : " << P->info.SKS << "\\n";
            cout << "   Kapasitas  : " << P->info.kapasitas << "\\n";
            cout << "   Dosen      : " << P->info.dosen << "\\n";
            cout << "----------------------------------------------------------\\n";

            total++;
        }

        P = P->next;
    }

    if (total == 0) {
        cout << "\\n(Semua mata kuliah memiliki mahasiswa)\\n";
    }

    cout << "\\nTotal parent tanpa child : " << total << "\\n";
    cout << "===========================================================\\n";
}`,
    inputExample: "listParentTanpaChild(LP, LR);",
    outputExample: "Menampilkan semua mata kuliah yang belum memiliki mahasiswa terdaftar, beserta informasi lengkap mereka dan total jumlahnya.",
    notes: "Menggunakan fungsi helper isParentConnected. Berguna untuk mengidentifikasi mata kuliah yang sepi peminat atau tidak efektif. Kompleksitas: O(n*m) karena setiap mata kuliah dicek di seluruh relasi.",
    cliExampleOutput: `=========== DAFTAR MATA KULIAH TANPA MAHASISWA ===========

[ D4 - Algoritma ]
   SKS        : 3
   Kapasitas  : 50
   Dosen      : Pak Budi
----------------------------------------------------------

Total parent tanpa child : 1
===========================================================`
  },

  /* ========================================
     PENGHITUNGAN
  ======================================== */
  {
    id: "countChildOfParent",
    name: "countChildOfParent",
    category: "Penghitungan",
    shortTitle: "Hitung Mahasiswa per Mata Kuliah",
    description: "Fungsi ini menghitung dan mengembalikan jumlah mahasiswa yang terdaftar di suatu mata kuliah tertentu. Diberikan kodeMK, fungsi akan return integer berapa banyak mahasiswa yang mengambil mata kuliah tersebut.",
    flow: [
      "Terima parameter kodeMK yang ingin dihitung mahasiswanya",
      "Inisialisasi counter count = 0",
      "Mulai dari node pertama di list relasi",
      "Untuk setiap node relasi:",
      "  - Cek apakah kodeMK parent sama dengan kodeMK yang dicari",
      "  - Jika sama, tambah counter count",
      "  - Pindah ke node relasi berikutnya",
      "Loop sampai akhir list relasi",
      "Return nilai count (jumlah mahasiswa)"
    ],
    code: `int countChildOfParent(ListRelasi LR, string kodeMK) {
    int count = 0;
    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->parent->info.kodeMK == kodeMK)
            count++;
        R = R->next;
    }
    return count;
}`,
    inputExample: "int jumlahMhs = countChildOfParent(LR, \"D1\");",
    outputExample: "Mengembalikan jumlah mahasiswa yang terdaftar di mata kuliah D1. Return 0 jika tidak ada mahasiswa terdaftar.",
    notes: "Kompleksitas waktu: O(n) dimana n adalah jumlah relasi. Berguna untuk mengecek apakah kapasitas mata kuliah sudah penuh atau belum.",
    cliExampleOutput: `[ countChildOfParent ]

Masukkan Kode MK: D1
Jumlah mahasiswa di MK D1: 2

Masukkan Kode MK: D2
Jumlah mahasiswa di MK D2: 2

Masukkan Kode MK: D3
Jumlah mahasiswa di MK D3: 1

Masukkan Kode MK: D4
Jumlah mahasiswa di MK D4: 0`
  },

  {
    id: "countParentOfChild",
    name: "countParentOfChild",
    category: "Penghitungan",
    shortTitle: "Hitung Mata Kuliah per Mahasiswa",
    description: "Fungsi ini menghitung dan mengembalikan jumlah mata kuliah yang diambil oleh seorang mahasiswa tertentu. Diberikan NIM, fungsi akan return integer berapa banyak mata kuliah yang diambil mahasiswa tersebut.",
    flow: [
      "Terima parameter NIM yang ingin dihitung mata kuliahnya",
      "Inisialisasi counter count = 0",
      "Mulai dari node pertama di list relasi",
      "Untuk setiap node relasi:",
      "  - Cek apakah NIM child sama dengan NIM yang dicari",
      "  - Jika sama, tambah counter count",
      "  - Pindah ke node relasi berikutnya",
      "Loop sampai akhir list relasi",
      "Return nilai count (jumlah mata kuliah)"
    ],
    code: `int countParentOfChild(ListRelasi LR, string NIM) {
    int count = 0;
    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->child->info.NIM == NIM)
            count++;
        R = R->next;
    }
    return count;
}`,
    inputExample: "int jumlahMK = countParentOfChild(LR, \"M01\");",
    outputExample: "Mengembalikan jumlah mata kuliah yang diambil mahasiswa M01. Return 0 jika mahasiswa belum mengambil mata kuliah apapun.",
    notes: "Kompleksitas waktu: O(n) dimana n adalah jumlah relasi. Berguna untuk mengecek beban kuliah (workload) mahasiswa.",
    cliExampleOutput: `[ countParentOfChild ]

Masukkan NIM: M01
Jumlah MK yang diambil mahasiswa M01: 2

Masukkan NIM: M02
Jumlah MK yang diambil mahasiswa M02: 1

Masukkan NIM: M03
Jumlah MK yang diambil mahasiswa M03: 1

Masukkan NIM: M04
Jumlah MK yang diambil mahasiswa M04: 1`
  },

  /* ========================================
     UPDATE
  ======================================== */
  {
    id: "editRelasi",
    name: "editRelasi",
    category: "Update",
    shortTitle: "Edit Relasi",
    description: "Fungsi ini mengubah relasi yang sudah ada dengan mengganti kodeMK parent dan NIM child. Mencari relasi dengan nilai lama lalu mengubahnya menjadi nilai baru. CATATAN: Fungsi ini memodifikasi langsung node parent dan child yang direferensi.",
    flow: [
      "Terima parameter oldKodeMK, oldNIM, newKodeMK, newNIM",
      "Mulai dari node pertama di list relasi",
      "Untuk setiap node relasi:",
      "  - Cek apakah kodeMK parent = oldKodeMK DAN NIM child = oldNIM",
      "  - Jika cocok:",
      "    * Ubah kodeMK parent menjadi newKodeMK",
      "    * Ubah NIM child menjadi newNIM",
      "    * Keluar dari fungsi (return)",
      "  - Jika tidak cocok, lanjut ke node relasi berikutnya",
      "Loop sampai relasi ditemukan atau akhir list"
    ],
    code: `void editRelasi(ListRelasi &LR,
                string oldKodeMK, string oldNIM,
                string newKodeMK, string newNIM) {

    addressRelasi R = LR.first;
    while (R != NULL) {
        if (R->parent->info.kodeMK == oldKodeMK &&
            R->child->info.NIM == oldNIM) {

            R->parent->info.kodeMK = newKodeMK;
            R->child->info.NIM = newNIM;
            return;
        }
        R = R->next;
    }
}`,
    inputExample: "editRelasi(LR, \"D1\", \"M01\", \"D2\", \"M02\"); // Ubah relasi D1-M01 menjadi D2-M02",
    outputExample: "Relasi berhasil diubah dengan kodeMK dan NIM yang baru. Memodifikasi node parent dan child asli, bukan hanya relasinya.",
    notes: "PERINGATAN: Fungsi ini memodifikasi node parent dan child secara langsung, yang dapat mempengaruhi SEMUA relasi yang menunjuk ke node tersebut. Pertimbangkan untuk menghapus relasi lama dan membuat relasi baru sebagai alternatif yang lebih aman."
  }
];
