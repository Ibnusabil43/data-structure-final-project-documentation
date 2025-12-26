<script setup>
// Component for displaying program input/output examples
</script>

<template>
  <div class="example-io-section">
    <div class="section-header">
      <h2 class="section-title">Program Input & Output Examples</h2>
      <p class="section-description">
        Berikut adalah contoh input dan output dari program Multi Linked List. 
        Contoh-contoh ini menunjukkan bagaimana program berinteraksi dengan pengguna 
        dan hasil yang dihasilkan dari berbagai operasi.
      </p>
    </div>

    <div class="io-cards-container">
      <!-- Input Card -->
      <div class="io-card input-card">
        <div class="card-header">
          <span class="card-icon">📥</span>
          <h3 class="card-title">Example Input</h3>
        </div>
        <div class="card-content">
          <pre class="code-block">This is where example input will be placed later.

You can paste your program's input here, including:
- Menu selections
- Data entries
- User commands
- Function calls</pre>
        </div>
      </div>

      <!-- Output Card -->
      <div class="io-card output-card">
        <div class="card-header">
          <span class="card-icon">📤</span>
          <h3 class="card-title">Example Output</h3>
        </div>
        <div class="card-content">
          <pre class="code-block">This is where example output will be placed later.

You can paste your program's output here, including:
- Display results
- Confirmation messages
- Data listings
- Error messages</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Section Container */
.example-io-section {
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
  max-width: 800px;
}

/* IO Cards Container */
.io-cards-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

/* IO Card */
.io-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}

.io-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12),
              0 0 20px rgba(196, 154, 108, 0.15);
}

/* Card Header */
.card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  background: linear-gradient(135deg, #F8F1E7 0%, #FBF7F2 100%);
  border-bottom: 2px solid #E8DCC8;
}

.card-icon {
  font-size: 1.5rem;
}

.card-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #4A3B2F;
}

/* Input Card Accent */
.input-card .card-header {
  border-bottom-color: #5A9FD4;
}

.input-card .card-icon {
  filter: hue-rotate(200deg);
}

/* Output Card Accent */
.output-card .card-header {
  border-bottom-color: #6BBE66;
}

.output-card .card-icon {
  filter: hue-rotate(90deg);
}

/* Card Content */
.card-content {
  padding: 1.5rem;
  background-color: #2d3748;
  min-height: 300px;
}

.code-block {
  margin: 0;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre-wrap;
  word-wrap: break-word;
}

/* Responsive Design */
@media (max-width: 968px) {
  .io-cards-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .section-description {
    font-size: 0.95rem;
  }

  .card-content {
    min-height: 250px;
  }
}

@media (max-width: 640px) {
  .example-io-section {
    margin: 2rem 0;
  }

  .section-header {
    margin-bottom: 1.5rem;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .section-description {
    font-size: 0.9rem;
  }

  .card-header {
    padding: 1rem 1.25rem;
  }

  .card-title {
    font-size: 1.1rem;
  }

  .card-content {
    padding: 1.25rem;
    min-height: 200px;
  }

  .code-block {
    font-size: 0.85rem;
  }
}
</style>
