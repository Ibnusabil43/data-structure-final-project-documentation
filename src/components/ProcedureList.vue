<script setup>
import { ref, computed } from 'vue'
import { procedures } from '../data/procedures.js'
import ProcedureCard from './ProcedureCard.vue'

// Reactive state
const searchQuery = ref('')
const selectedCategory = ref('all')

// Extract unique categories
const categories = computed(() => {
  const uniqueCategories = [...new Set(procedures.map(p => p.category))]
  return ['all', ...uniqueCategories.sort()]
})

// Filtered procedures
const filteredProcedures = computed(() => {
  return procedures.filter(procedure => {
    // Category filter
    const categoryMatch = selectedCategory.value === 'all' || 
                         procedure.category === selectedCategory.value

    // Search filter
    const searchLower = searchQuery.value.toLowerCase()
    const searchMatch = searchQuery.value === '' ||
                       procedure.name.toLowerCase().includes(searchLower) ||
                       procedure.shortTitle.toLowerCase().includes(searchLower) ||
                       procedure.description.toLowerCase().includes(searchLower) ||
                       procedure.category.toLowerCase().includes(searchLower)

    return categoryMatch && searchMatch
  })
})

// Statistics
const totalProcedures = computed(() => procedures.length)
const displayedCount = computed(() => filteredProcedures.value.length)

// Reset filters
const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'all'
}
</script>

<template>
  <div class="procedure-list-container">
    <!-- Filter Controls -->
    <div class="filter-controls">
      <div class="controls-header">
        <h2 class="controls-title">🔍 Cari Prosedur</h2>
        <p class="controls-subtitle">
          Menampilkan {{ displayedCount }} dari {{ totalProcedures }} prosedur
        </p>
      </div>

      <div class="filter-inputs">
        <!-- Search Input -->
        <div class="input-group">
          <label for="search" class="input-label">Pencarian</label>
          <input
            id="search"
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="Cari berdasarkan nama, deskripsi, atau kategori..."
          />
        </div>

        <!-- Category Filter -->
        <div class="input-group">
          <label for="category" class="input-label">Kategori</label>
          <select
            id="category"
            v-model="selectedCategory"
            class="category-select"
          >
            <option value="all">Semua Kategori</option>
            <option
              v-for="category in categories.filter(c => c !== 'all')"
              :key="category"
              :value="category"
            >
              {{ category }}
            </option>
          </select>
        </div>

        <!-- Reset Button -->
        <button
          v-if="searchQuery !== '' || selectedCategory !== 'all'"
          @click="resetFilters"
          class="reset-button"
        >
          ✕ Reset Filter
        </button>
      </div>
    </div>

    <!-- Procedures List -->
    <div class="procedures-container">
      <!-- Empty State -->
      <div v-if="filteredProcedures.length === 0" class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3 class="empty-title">Tidak Ada Hasil</h3>
        <p class="empty-description">
          Tidak ditemukan prosedur yang sesuai dengan filter Anda.
        </p>
        <button @click="resetFilters" class="empty-reset-button">
          Reset Filter
        </button>
      </div>

      <!-- Procedure Cards -->
      <div v-else class="procedures-grid">
        <ProcedureCard
          v-for="procedure in filteredProcedures"
          :key="procedure.id"
          :procedure="procedure"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Container */
.procedure-list-container {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}

/* Filter Controls */
.filter-controls {
  background-color: #fff;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.controls-header {
  margin-bottom: 1.5rem;
}

.controls-title {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: #4A3B2F;
}

.controls-subtitle {
  margin: 0;
  font-size: 0.95rem;
  color: #8B7764;
}

.filter-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 1rem;
  align-items: end;
}

/* Input Group */
.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #4A3B2F;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Search Input */
.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.95rem;
  color: #4A3B2F;
  background-color: #F8F1E7;
  border: 2px solid #E8DCC8;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-family: inherit;
}

.search-input:focus {
  outline: none;
  border-color: #C49A6C;
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(196, 154, 108, 0.1);
}

.search-input::placeholder {
  color: #8B7764;
}

/* Category Select */
.category-select {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.95rem;
  color: #4A3B2F;
  background-color: #F8F1E7;
  border: 2px solid #E8DCC8;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.category-select:focus {
  outline: none;
  border-color: #C49A6C;
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(196, 154, 108, 0.1);
}

.category-select:hover {
  border-color: #C49A6C;
}

/* Reset Button */
.reset-button {
  padding: 0.75rem 1.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fff;
  background-color: #8B7764;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.reset-button:hover {
  background-color: #6B5B4D;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.reset-button:active {
  transform: translateY(0);
}

/* Procedures Container */
.procedures-container {
  min-height: 400px;
}

.procedures-grid {
  display: flex;
  flex-direction: column;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-title {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #4A3B2F;
}

.empty-description {
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  color: #8B7764;
}

.empty-reset-button {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background-color: #C49A6C;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.empty-reset-button:hover {
  background-color: #A67C52;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(196, 154, 108, 0.3);
}

.empty-reset-button:active {
  transform: translateY(0);
}

/* Responsive Design */
@media (max-width: 968px) {
  .filter-inputs {
    grid-template-columns: 1fr;
  }

  .reset-button {
    width: 100%;
  }

  .filter-controls {
    padding: 1.5rem;
  }

  .controls-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 640px) {
  .filter-controls {
    padding: 1.25rem;
  }

  .controls-title {
    font-size: 1.25rem;
  }

  .controls-subtitle {
    font-size: 0.85rem;
  }

  .search-input,
  .category-select {
    font-size: 0.9rem;
    padding: 0.65rem 0.85rem;
  }

  .empty-state {
    padding: 3rem 1.5rem;
  }

  .empty-icon {
    font-size: 3rem;
  }

  .empty-title {
    font-size: 1.25rem;
  }

  .empty-description {
    font-size: 0.9rem;
  }
}
</style>
