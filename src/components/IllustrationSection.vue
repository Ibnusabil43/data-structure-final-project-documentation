<script setup>
import { ref } from 'vue'

const isZoomed = ref(false)
const imageScale = ref(1)
const imageTranslateX = ref(0)
const imageTranslateY = ref(0)

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value
  if (!isZoomed.value) {
    // Reset position when zoom out
    imageScale.value = 1
    imageTranslateX.value = 0
    imageTranslateY.value = 0
  }
}

const resetZoom = () => {
  isZoomed.value = false
  imageScale.value = 1
  imageTranslateX.value = 0
  imageTranslateY.value = 0
}
</script>

<template>
  <div class="illustration-section">
    <div class="section-header">
      <h2 class="section-title">Multi Linked List Illustration</h2>
      <p class="section-description">
        Visualisasi struktur Multi Linked List menunjukkan bagaimana parent (mata kuliah), 
        child (mahasiswa), dan relasi saling terhubung. Diagram berikut membantu 
        memahami arsitektur dan hubungan antar elemen dalam struktur data MLL.
      </p>
    </div>

    <div class="illustration-container">
      <div class="illustration-card">
        <div class="card-header">
          <span class="card-icon">🔗</span>
          <h3 class="card-title">Multi Linked List Structure</h3>
        </div>
        <div class="image-container">
          <div class="zoom-hint">👆 Tap gambar untuk zoom</div>
          <img 
            src="/MLLIllust.png" 
            alt="Multi Linked List Structure Illustration" 
            class="illustration-image"
            :class="{ 'zoomed': isZoomed }"
            @click="toggleZoom"
            :style="{
              transform: `scale(${imageScale}) translate(${imageTranslateX}px, ${imageTranslateY}px)`,
              cursor: isZoomed ? 'zoom-out' : 'zoom-in'
            }"
          />
          <!-- Zoom Overlay -->
          <div v-if="isZoomed" class="zoom-overlay" @click="resetZoom">
            <div class="zoom-image-container" @click.stop>
              <img 
                src="/MLLIllust.png" 
                alt="Multi Linked List Structure Illustration" 
                class="zoomed-image"
                :style="{
                  transform: `scale(${imageScale})`
                }"
              />
            </div>
            <div class="zoom-controls">
              <button class="zoom-control-btn" @click.stop="imageScale = Math.min(imageScale + 0.5, 4)">🔍+</button>
              <button class="zoom-control-btn" @click.stop="imageScale = Math.max(imageScale - 0.5, 1)">🔍−</button>
              <button class="zoom-control-btn" @click.stop="resetZoom">✕</button>
            </div>
          </div>
        </div>
        <div class="image-caption">
          <p>Diagram menunjukkan struktur lengkap Multi Linked List dengan Parent (Mata Kuliah), Child (Mahasiswa), dan Relasi yang menghubungkan keduanya.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.illustration-section {
  width: 100%;
}

.section-header {
  margin-bottom: 2.5rem;
  text-align: center;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #4A3B2F;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-description {
  font-size: 1.1rem;
  color: #6B5D52;
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto;
}

.illustration-container {
  max-width: 1200px;
  margin: 0 auto;
}

.illustration-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.illustration-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.card-header {
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
  padding: 1.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.card-icon {
  font-size: 2rem;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
  margin: 0;
}

.image-container {
  width: 100%;
  padding: 2rem;
  background: #F8F1E7;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  min-height: 400px;
}

.zoom-hint {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(196, 154, 108, 0.9);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 1;
}

@media (max-width: 768px) {
  .zoom-hint {
    opacity: 1;
  }
}

.illustration-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: zoom-in;
  touch-action: pan-x pan-y pinch-zoom;
}

.illustration-image:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.illustration-image.zoomed {
  cursor: zoom-out;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(2);
  z-index: 1000;
  max-width: 90vw;
  max-height: 90vh;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  display: none; /* Hide the original image when zoomed */
}

/* Zoom Overlay */
.zoom-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 999;
  overflow: hidden;
}

/* Zoom Image Container - Scrollable */
.zoom-image-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow-x: auto;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 2rem 2rem 6rem 2rem;
}

.zoomed-image {
  display: block;
  width: auto;
  max-width: 95%;
  height: auto;
  margin: 0 auto;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease;
  cursor: grab;
  transform-origin: center top;
}

.zoomed-image:active {
  cursor: grabbing;
}

/* Zoom Controls */
.zoom-controls {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1001;
}

.zoom-control-btn {
  width: 48px;
  height: 48px;
  border: none;
  background: #C49A6C;
  color: white;
  border-radius: 50%;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.zoom-control-btn:hover {
  background: #A67C52;
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.zoom-control-btn:active {
  transform: scale(0.95);
}

.image-caption {
  padding: 1.5rem 2rem;
  background: white;
  border-top: 1px solid #E8DFD4;
}

.image-caption p {
  margin: 0;
  color: #6B5D52;
  font-size: 1rem;
  line-height: 1.6;
  text-align: center;
}

/* Responsive Design */
@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .section-description {
    font-size: 1rem;
    padding: 0 1rem;
  }

  .card-header {
    padding: 1.25rem 1.5rem;
  }

  .card-title {
    font-size: 1.25rem;
  }

  .image-container {
    padding: 1.5rem;
    min-height: 300px;
  }

  .illustration-image.zoomed {
    max-width: 95vw;
    max-height: 85vh;
  }

  .zoom-image-container {
    padding: 1rem 1rem 5rem 1rem;
  }

  .zoomed-image {
    max-width: 100%;
  }

  .zoom-controls {
    bottom: 1.5rem;
  }

  .zoom-controls {
    gap: 0.75rem;
    padding: 0.75rem;
  }

  .zoom-control-btn {
    width: 44px;
    height: 44px;
    font-size: 1.1rem;
  }

  .image-caption {
    padding: 1.25rem 1.5rem;
  }

  .image-caption p {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 1.5rem;
  }

  .section-description {
    font-size: 0.9rem;
    padding: 0 0.5rem;
  }

  .card-header {
    padding: 1rem;
    flex-direction: column;
    text-align: center;
  }

  .card-icon {
    font-size: 1.75rem;
  }

  .card-title {
    font-size: 1.1rem;
  }

  .image-container {
    padding: 1rem;
    min-height: 250px;
  }

  .zoom-hint {
    font-size: 0.75rem;
    padding: 0.4rem 0.8rem;
    top: 0.5rem;
    right: 0.5rem;
  }

  .illustration-image.zoomed {
    max-width: 98vw;
    max-height: 80vh;
  }

  .zoom-image-container {
    padding: 0.5rem 0.5rem 4.5rem 0.5rem;
  }

  .zoomed-image {
    max-width: 100%;
  }

  .zoom-controls {
    bottom: 1rem;
    padding: 0.5rem;
    gap: 0.5rem;
  }

  .zoom-controls {
    gap: 0.5rem;
    padding: 0.5rem;
  }

  .zoom-control-btn {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }

  .image-caption {
    padding: 1rem;
  }

  .image-caption p {
    font-size: 0.85rem;
  }
}
</style>
