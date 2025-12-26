<template>
  <div class="sample-input-section">
    <div class="section-header">
      <h2 class="section-title">Sample Input Data (Ready to Copy)</h2>
      <p class="section-description">
        Ini adalah contoh data input yang dapat digunakan untuk menjalankan program Multi Linked List melalui CLI (Command Line Interface).
        Data ini merupakan input batch yang dapat di-copy dan di-paste langsung ke dalam program saat dijalankan.
        Input ini mencakup penambahan mata kuliah (parent), mahasiswa (child), dan relasi antara keduanya.
      </p>
    </div>

    <div class="input-container">
      <div class="input-header">
        <span class="header-icon">📋</span>
        <span class="header-text">Stdin Batch Input</span>
        <button @click="copyToClipboard" class="copy-button">
          <span class="copy-icon">{{ copied ? '✓' : '📄' }}</span>
          {{ copied ? 'Copied!' : 'Copy All' }}
        </button>
      </div>
      <textarea
        ref="inputTextarea"
        class="input-textarea"
        readonly
        :value="sampleInput"
      ></textarea>
      <div class="input-footer">
        <span class="footer-hint">💡 Tip: Click "Copy All" lalu paste ke program CLI</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const inputTextarea = ref(null)
const copied = ref(false)

const sampleInput = `1
D1
Struktur Data
3
40
Bu Rina
1
D2
Basis Data
3
35
Pa Andi
1
D3
Mobile Programming
3
45
Bu Nia
1
D4
Algoritma
3
50
Pak Budi
2
M01
Arif
IF
2022
Aktif
2
M02
Lala
IT
2024
Aktif
2
M03
Neila
IT
2023
Aktif
2
M04
Tiara
IT
2022
Aktif
3
D1
M01
3
D1
M02
3
D2
M01
3
D2
M03
3
D3
M04
14
15
18
19
0
-999`

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(sampleInput)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    // Fallback for older browsers
    inputTextarea.value.select()
    document.execCommand('copy')
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<style scoped>
/* Section Container */
.sample-input-section {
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

/* Input Container */
.input-container {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.input-container:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12),
              0 0 20px rgba(196, 154, 108, 0.15);
}

/* Input Header */
.input-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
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
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.copy-button:hover {
  background-color: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.copy-button:active {
  transform: translateY(0);
}

.copy-icon {
  font-size: 1rem;
}

/* Input Textarea */
.input-textarea {
  width: 100%;
  min-height: 500px;
  max-height: 700px;
  padding: 1.5rem;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #2d3748;
  background-color: #F8F1E7;
  border: none;
  resize: vertical;
  outline: none;
  overflow-y: auto;
}

.input-textarea::selection {
  background-color: #C49A6C;
  color: #fff;
}

/* Input Footer */
.input-footer {
  padding: 1rem 1.5rem;
  background-color: #FBF7F2;
  border-top: 1px solid #E8DCC8;
}

.footer-hint {
  font-size: 0.9rem;
  color: #8B7764;
  font-style: italic;
}

/* Scrollbar Styling */
.input-textarea::-webkit-scrollbar {
  width: 10px;
}

.input-textarea::-webkit-scrollbar-track {
  background: #E8DCC8;
}

.input-textarea::-webkit-scrollbar-thumb {
  background: #C49A6C;
  border-radius: 5px;
}

.input-textarea::-webkit-scrollbar-thumb:hover {
  background: #A67C52;
}

/* Responsive Design */
@media (max-width: 968px) {
  .section-title {
    font-size: 1.5rem;
  }

  .section-description {
    font-size: 0.95rem;
  }

  .input-textarea {
    min-height: 400px;
    max-height: 600px;
    font-size: 0.9rem;
    padding: 1.25rem;
  }

  .input-header {
    padding: 1rem 1.25rem;
  }
}

@media (max-width: 768px) {
  .sample-input-section {
    margin: 2.5rem 0;
  }

  .section-header {
    margin-bottom: 1.5rem;
  }

  .section-title {
    font-size: 1.35rem;
  }

  .input-textarea {
    min-height: 350px;
    max-height: 500px;
  }
}

@media (max-width: 640px) {
  .sample-input-section {
    margin: 2rem 0;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .section-description {
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .input-header {
    padding: 1rem 1.25rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .header-text {
    flex-basis: 100%;
    margin-bottom: 0.5rem;
  }

  .input-textarea {
    min-height: 300px;
    max-height: 450px;
    padding: 1rem;
    font-size: 0.85rem;
  }

  .copy-button {
    font-size: 0.85rem;
    padding: 0.4rem 0.8rem;
  }

  .input-footer {
    padding: 0.875rem 1rem;
  }

  .footer-hint {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.15rem;
  }

  .section-description {
    font-size: 0.875rem;
  }

  .input-textarea {
    min-height: 280px;
    max-height: 400px;
    padding: 0.875rem;
    font-size: 0.8rem;
  }

  .copy-button {
    font-size: 0.8rem;
    padding: 0.35rem 0.7rem;
  }
}
</style>
