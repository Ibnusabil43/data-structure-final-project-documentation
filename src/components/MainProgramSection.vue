<template>
  <div class="main-program-section">
    <div class="section-header">
      <h2 class="section-title">C++ Main Program and Menu Flow</h2>
      <p class="section-description">
        Bagian ini menjelaskan struktur program utama (main function) dan alur kerja menu interaktif 
        yang digunakan dalam program Multi Linked List. Pemahaman alur ini penting untuk memahami 
        bagaimana setiap prosedur dipanggil dan bagaimana data dikelola.
      </p>
    </div>

    <div class="content-layout">
      <!-- Code Panel -->
      <div class="code-panel">
        <div class="panel-header">
          <span class="header-icon">💻</span>
          <h3 class="panel-title">Main Function Code</h3>
        </div>
        <div class="code-container">
          <pre class="code-block">{{ mainProgramCode }}</pre>
        </div>
      </div>

      <!-- Explanation Panel -->
      <div class="explanation-panel">
        <div class="panel-header">
          <span class="header-icon">📖</span>
          <h3 class="panel-title">Program Flow Explanation</h3>
        </div>
        <div class="explanation-content">
          <div class="flow-section">
            <h4 class="flow-title">🔧 Initialization Phase</h4>
            <ul class="flow-list">
              <li><strong>List Creation:</strong> Program membuat tiga list kosong (ListParent, ListChild, ListRelasi) menggunakan fungsi createList.</li>
              <li><strong>Variable Declaration:</strong> Variabel untuk menyimpan input sementara seperti kodeMK, NIM, nama, dll.</li>
            </ul>
          </div>

          <div class="flow-section">
            <h4 class="flow-title">🔄 Main Loop</h4>
            <ul class="flow-list">
              <li><strong>Infinite While Loop:</strong> Program berjalan dalam loop yang hanya berhenti saat user memasukkan -999.</li>
              <li><strong>Menu Selection:</strong> User memasukkan angka integer sebagai pilihan menu.</li>
              <li><strong>Switch-Case Dispatch:</strong> Berdasarkan input, program memanggil fungsi yang sesuai.</li>
            </ul>
          </div>

          <div class="flow-section">
            <h4 class="flow-title">📋 Menu Operations</h4>
            <ul class="flow-list">
              <li><strong>Case 1:</strong> Insert Parent (Mata Kuliah) - Input: kodeMK, nama, SKS, kapasitas, dosen</li>
              <li><strong>Case 2:</strong> Insert Child (Mahasiswa) - Input: NIM, nama, prodi, angkatan, status</li>
              <li><strong>Case 3:</strong> Insert Relasi - Input: kodeMK, NIM</li>
              <li><strong>Case 4:</strong> Delete Parent - Input: kodeMK (cascade delete relasi)</li>
              <li><strong>Case 5:</strong> Delete Child - Input: NIM (cascade delete relasi)</li>
              <li><strong>Case 6:</strong> Delete Relasi - Input: kodeMK, NIM</li>
              <li><strong>Case 14:</strong> Show all Parent data</li>
              <li><strong>Case 15:</strong> Show all Child data</li>
              <li><strong>Case 18:</strong> Show Parent with Children</li>
              <li><strong>Case 19:</strong> Show Child with Parents</li>
              <li><strong>Case 0:</strong> Continue (no operation)</li>
              <li><strong>Case -999:</strong> Exit program</li>
            </ul>
          </div>

          <div class="flow-section">
            <h4 class="flow-title">🔗 Input-Output Relationship</h4>
            <ul class="flow-list">
              <li>Sample input memicu urutan menu: 1 (insert MK) → 2 (insert Mhs) → 3 (insert relasi) → 14, 15, 18, 19 (displays) → -999 (exit)</li>
              <li>Setiap case membaca input sesuai kebutuhan prosedur yang dipanggil</li>
              <li>Output ditampilkan langsung ke console menggunakan cout</li>
              <li>Relasi hanya bisa dibuat jika parent dan child sudah ada</li>
            </ul>
          </div>

          <div class="flow-section">
            <h4 class="flow-title">🚪 Exit Condition</h4>
            <ul class="flow-list">
              <li><strong>Sentinel Value:</strong> -999 digunakan sebagai exit sentinel</li>
              <li><strong>Loop Termination:</strong> while loop berhenti dan program selesai</li>
              <li><strong>Memory Management:</strong> Semua allocated nodes harus di-deallocate sebelum exit (optional cleanup)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// TODO: Replace with your actual main() function code
const mainProgramCode = `// PASTE YOUR ACTUAL main() FUNCTION HERE

int main() {
    ListParent LP;
    ListChild LC;
    ListRelasi LR;
    
    createListParent(LP);
    createListChild(LC);
    createListRelasi(LR);
    
    int pilihan;
    string kodeMK, NIM, nama, prodi, dosen, status;
    int SKS, kapasitas, angkatan;
    
    while (true) {
        cin >> pilihan;
        
        switch (pilihan) {
            case 1: // Insert Parent
                cin >> kodeMK >> nama >> SKS >> kapasitas >> dosen;
                insertElementParent(LP, {kodeMK, nama, SKS, kapasitas, dosen});
                break;
                
            case 2: // Insert Child
                cin >> NIM >> nama >> prodi >> angkatan >> status;
                insertElementChild(LC, {NIM, nama, prodi, angkatan, status});
                break;
                
            case 3: // Insert Relasi
                cin >> kodeMK >> NIM;
                insertElementRelasi(LR, LP, LC, kodeMK, NIM);
                break;
                
            // ... other cases ...
            
            case -999: // Exit
                return 0;
        }
    }
    
    return 0;
}

// This is a placeholder. Replace with your actual main() code.`
</script>

<style scoped>
/* Section Container */
.main-program-section {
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

/* Content Layout */
.content-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

/* Panel Common Styles */
.code-panel,
.explanation-panel {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.code-panel:hover,
.explanation-panel:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12),
              0 0 20px rgba(196, 154, 108, 0.15);
}

/* Panel Header */
.panel-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
}

.code-panel .panel-header {
  background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
  color: #fff;
}

.explanation-panel .panel-header {
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
  color: #fff;
}

.header-icon {
  font-size: 1.5rem;
}

.panel-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Code Container */
.code-container {
  max-height: 600px;
  overflow-y: auto;
  overflow-x: auto;
  background-color: #2d3748;
}

.code-block {
  margin: 0;
  padding: 1.5rem;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.85rem;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre;
}

/* Explanation Content */
.explanation-content {
  padding: 1.5rem;
  max-height: 600px;
  overflow-y: auto;
}

.flow-section {
  margin-bottom: 1.5rem;
}

.flow-section:last-child {
  margin-bottom: 0;
}

.flow-title {
  margin: 0 0 0.75rem 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: #4A3B2F;
}

.flow-list {
  margin: 0;
  padding-left: 1.5rem;
  list-style-type: none;
}

.flow-list li {
  margin-bottom: 0.75rem;
  padding-left: 1.5rem;
  position: relative;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #5A4A3D;
}

.flow-list li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: #C49A6C;
  font-weight: bold;
}

.flow-list li strong {
  color: #4A3B2F;
  font-weight: 600;
}

/* Scrollbar Styling */
.code-container::-webkit-scrollbar,
.explanation-content::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.code-container::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.explanation-content::-webkit-scrollbar-track {
  background: #F8F1E7;
}

.code-container::-webkit-scrollbar-thumb {
  background: rgba(196, 154, 108, 0.5);
  border-radius: 4px;
}

.explanation-content::-webkit-scrollbar-thumb {
  background: #C49A6C;
  border-radius: 4px;
}

.code-container::-webkit-scrollbar-thumb:hover,
.explanation-content::-webkit-scrollbar-thumb:hover {
  background: #A67C52;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .content-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 968px) {
  .section-title {
    font-size: 1.5rem;
  }

  .section-description {
    font-size: 0.95rem;
  }

  .code-container,
  .explanation-content {
    max-height: 500px;
  }

  .panel-header {
    padding: 1rem 1.25rem;
  }

  .code-block {
    padding: 1.25rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 768px) {
  .main-program-section {
    margin: 2.5rem 0;
  }

  .section-title {
    font-size: 1.35rem;
  }

  .code-container,
  .explanation-content {
    max-height: 450px;
  }
}

@media (max-width: 640px) {
  .main-program-section {
    margin: 2rem 0;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .section-description {
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .panel-header {
    padding: 1rem 1.25rem;
  }

  .panel-title {
    font-size: 1rem;
  }

  .code-block {
    padding: 1rem;
    font-size: 0.8rem;
  }

  .explanation-content {
    padding: 1.25rem;
  }

  .flow-title {
    font-size: 1rem;
  }

  .flow-list li {
    font-size: 0.9rem;
  }

  .code-container,
  .explanation-content {
    max-height: 400px;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.15rem;
  }

  .section-description {
    font-size: 0.875rem;
  }

  .panel-header {
    padding: 0.875rem 1rem;
  }

  .panel-title {
    font-size: 0.95rem;
  }

  .code-block {
    padding: 0.875rem;
    font-size: 0.75rem;
  }

  .explanation-content {
    padding: 1rem;
  }

  .flow-title {
    font-size: 0.95rem;
  }

  .flow-list li {
    font-size: 0.85rem;
  }

  .code-container,
  .explanation-content {
    max-height: 350px;
  }
}
</style>
