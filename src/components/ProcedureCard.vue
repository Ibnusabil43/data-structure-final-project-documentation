<script setup>
const props = defineProps({
  procedure: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="procedure-card">
    <!-- Left Panel: Code -->
    <div class="code-panel">
      <div class="code-header">
        <span class="code-label">C++ Implementation</span>
      </div>
      <div class="code-content">
        <pre><code>{{ procedure.code }}</code></pre>
      </div>
    </div>

    <!-- Right Panel: Explanation -->
    <div class="info-panel">
      <div class="info-header">
        <span class="category-badge">{{ procedure.category }}</span>
        <h3 class="procedure-name">{{ procedure.name }}</h3>
        <p class="short-title">{{ procedure.shortTitle }}</p>
      </div>

      <div class="info-content">
        <div class="info-section">
          <h4 class="section-label">📖 Penjelasan</h4>
          <p class="description-text">{{ procedure.description }}</p>
        </div>

        <div v-if="procedure.flow" class="info-section">
          <h4 class="section-label">🔄 Alur Kerja</h4>
          <div class="flow-box">
            <ol class="flow-list">
              <li v-for="(step, index) in procedure.flow" :key="index">{{ step }}</li>
            </ol>
          </div>
        </div>

        <div class="info-section">
          <h4 class="section-label">📥 Contoh Penggunaan</h4>
          <div class="example-box input-example">
            <code>{{ procedure.inputExample }}</code>
          </div>
        </div>

        <div class="info-section">
          <h4 class="section-label">📤 Hasil Output</h4>
          <div class="example-box output-example">
            <code>{{ procedure.outputExample }}</code>
          </div>
        </div>

        <div v-if="procedure.notes" class="info-section">
          <h4 class="section-label">💡 Catatan Penting</h4>
          <div class="notes-box">
            <p>{{ procedure.notes }}</p>
          </div>
        </div>

        <div v-if="procedure.cliExampleOutput" class="info-section">
          <h4 class="section-label">🖥️ Contoh Output CLI</h4>
          <div class="cli-output-box">
            <pre><code>{{ procedure.cliExampleOutput }}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Main Card Container */
.procedure-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  margin-bottom: 2rem;
  cursor: pointer;
  position: relative;
  min-height: 600px;
  height: auto;
  max-width: 100%;
}

.procedure-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2),
              0 0 40px rgba(196, 154, 108, 0.3),
              0 0 80px rgba(196, 154, 108, 0.15);
}

/* Glow ring effect */
.procedure-card::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, #C49A6C, #A67C52, #C49A6C);
  border-radius: 12px;
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: -1;
  filter: blur(8px);
}

.procedure-card:hover::after {
  opacity: 0.6;
}

/* Left Panel - Code */
.code-panel {
  background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* Hover Sheen Effect */
.code-panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  transition: left 0.6s ease;
  z-index: 1;
}

.procedure-card:hover .code-panel::before {
  left: 150%;
}

.code-header {
  padding: 1rem 1.5rem;
  background-color: rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.code-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #C49A6C;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.code-content {
  padding: 1.5rem;
  overflow-x: auto;
  overflow-y: auto;
  flex: 1;
  max-height: calc(100vh - 200px);
}

.code-content pre {
  margin: 0;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #e2e8f0;
}

.code-content code {
  background: transparent;
  padding: 0;
  color: inherit;
}

/* Scrollbar for Code */
.code-content::-webkit-scrollbar {
  height: 8px;
}

.code-content::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.code-content::-webkit-scrollbar-thumb {
  background: rgba(196, 154, 108, 0.5);
  border-radius: 4px;
}

.code-content::-webkit-scrollbar-thumb:hover {
  background: rgba(196, 154, 108, 0.7);
}

/* Right Panel - Information */
.info-panel {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 100%;
  max-width: 100%;
}

.info-header {
  margin-bottom: 1.5rem;
}

.category-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  background-color: #C49A6C;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
}

.procedure-name {
  margin: 0.5rem 0 0.25rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #4A3B2F;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
}

.short-title {
  margin: 0;
  font-size: 1rem;
  color: #6B5B4D;
  font-weight: 500;
}

/* Info Content */
.info-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 100%;
  overflow-x: hidden;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 100%;
  overflow-x: hidden;
}

.section-label {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #4A3B2F;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.description-text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #5A4A3D;
}

/* Example Boxes */
.example-box {
  background-color: #F8F1E7;
  border-left: 4px solid #C49A6C;
  border-radius: 6px;
  padding: 1rem;
  font-size: 0.9rem;
  line-height: 1.6;
  max-width: 100%;
  overflow-x: auto;
  box-sizing: border-box;
}

.example-box code {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  color: #4A3B2F;
  background: transparent;
  white-space: pre-wrap;
  word-break: break-word;
}

.input-example {
  border-left-color: #5A9FD4;
}

.output-example {
  border-left-color: #6BBE66;
}

/* Flow Box */
.flow-box {
  background-color: #FFF9F0;
  border-left: 4px solid #E8A05D;
  border-radius: 6px;
  padding: 1rem;
  max-width: 100%;
  overflow-x: auto;
  box-sizing: border-box;
}

.flow-list {
  margin: 0;
  padding-left: 1.5rem;
  list-style-type: decimal;
}

.flow-list li {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #5A4A3D;
  margin-bottom: 0.5rem;
}

.flow-list li:last-child {
  margin-bottom: 0;
}

/* Notes Box */
.notes-box {
  background-color: #FFF9E6;
  border: 1px solid #F4D03F;
  border-radius: 6px;
  padding: 1rem;
  max-width: 100%;
  overflow-x: auto;
  box-sizing: border-box;
}

.notes-box p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #5A4A3D;
}

/* CLI Output Box */
.cli-output-box {
  background-color: #2d3748;
  border: 1px solid #4a5568;
  border-radius: 6px;
  padding: 1rem;
  max-height: 400px;
  overflow-y: auto;
  overflow-x: auto;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.cli-output-box pre {
  margin: 0;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.85rem;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre;
  overflow-x: auto;
  min-width: max-content;
}

.cli-output-box code {
  background: transparent;
  color: inherit;
}

.cli-output-box::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.cli-output-box::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.cli-output-box::-webkit-scrollbar-thumb {
  background: rgba(196, 154, 108, 0.5);
  border-radius: 4px;
}

.cli-output-box::-webkit-scrollbar-thumb:hover {
  background: rgba(196, 154, 108, 0.7);
}

/* Responsive Design - Mobile */
@media (max-width: 968px) {
  .procedure-card {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .code-panel {
    max-height: 400px;
    min-height: 300px;
  }

  .code-content {
    max-height: 350px;
  }

  .info-panel {
    padding: 1.5rem;
    max-height: none;
    overflow-y: visible;
  }

  .procedure-name {
    font-size: 1.25rem;
  }

  .procedure-card:hover {
    transform: translateY(-4px) scale(1.005);
  }
}

@media (max-width: 640px) {
  .procedure-card {
    margin-bottom: 1.5rem;
  }

  .code-panel {
    max-height: 350px;
    min-height: 250px;
  }

  .info-panel {
    padding: 1.25rem;
  }

  .code-content {
    padding: 1rem;
    max-height: 300px;
  }

  .code-content pre {
    font-size: 0.8rem;
  }

  .procedure-name {
    font-size: 1.1rem;
  }

  .short-title {
    font-size: 0.9rem;
  }

  .description-text,
  .example-box,
  .notes-box p {
    font-size: 0.85rem;
  }

  .cli-output-box {
    max-height: 250px;
    padding: 0.75rem;
    border-radius: 4px;
  }

  .cli-output-box pre {
    font-size: 0.7rem;
    line-height: 1.5;
  }

  .flow-list li {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .procedure-card {
    margin-bottom: 1.25rem;
  }

  .info-panel {
    padding: 1rem;
  }

  .procedure-name {
    font-size: 1rem;
  }

  .short-title {
    font-size: 0.85rem;
  }

  .category-badge {
    font-size: 0.7rem;
    padding: 0.3rem 0.6rem;
  }

  .section-label {
    font-size: 0.85rem;
  }

  .description-text,
  .example-box,
  .notes-box p {
    font-size: 0.8rem;
  }

  .cli-output-box {
    max-height: 200px;
    padding: 0.65rem;
  }

  .cli-output-box pre {
    font-size: 0.65rem;
    line-height: 1.4;
  }

  .flow-list li {
    font-size: 0.8rem;
  }

  .example-box {
    padding: 0.875rem;
  }

  .flow-box,
  .notes-box {
    padding: 0.875rem;
  }
}
</style>
