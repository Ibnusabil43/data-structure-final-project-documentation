<script setup>
// Komponen utama aplikasi - Dokumentasi Multi Linked List (MLL)
// Menggunakan Vue 3 Composition API dengan <script setup>
// Updated: Fixed mobile sidebar duplication issue
import { ref, onMounted, onUnmounted, computed } from 'vue'
import ProcedureList from './components/ProcedureList.vue'
import SampleInputSection from './components/SampleInputSection.vue'
import ProgramOutputSection from './components/ProgramOutputSection.vue'
import MainProgramSection from './components/MainProgramSection.vue'
import IllustrationSection from './components/IllustrationSection.vue'

// Back to top button visibility
const showBackToTop = ref(false)
const showMobileSidebar = ref(false)
const windowWidth = ref(window.innerWidth)

// Check if mobile
const isMobile = computed(() => windowWidth.value <= 968)

// Handle window resize
const handleResize = () => {
  windowWidth.value = window.innerWidth
  // Close sidebar when resizing to desktop
  if (!isMobile.value) {
    showMobileSidebar.value = false
    document.body.style.overflow = ''
  }
}

// Toggle mobile sidebar
const toggleMobileSidebar = () => {
  showMobileSidebar.value = !showMobileSidebar.value
  // Prevent body scroll when sidebar is open
  if (showMobileSidebar.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// Close mobile sidebar
const closeMobileSidebar = () => {
  showMobileSidebar.value = false
  document.body.style.overflow = ''
}

// Handle scroll event for back-to-top button
const handleScroll = () => {
  showBackToTop.value = window.scrollY > 300
}

// Scroll to top function
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Smooth scroll to section
const scrollToSection = (event, targetId) => {
  event.preventDefault()
  const element = document.querySelector(targetId)
  if (element) {
    const headerOffset = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.scrollY - headerOffset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })

    // Update active nav link
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active')
    })
    event.target.classList.add('active')
    
    // Close mobile sidebar after navigation
    closeMobileSidebar()
  }
}

// Lifecycle hooks
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div class="app-container">
    <!-- Header -->
    <header class="header">
      <div class="header-content">
        <div class="header-title">
          <h1>📋 Tubes Struktur Data</h1>
          <p class="subtitle">Multi Linked List (MLL)</p>
        </div>
      </div>
    </header>

    <!-- Main Layout -->
    <div class="main-layout">
      <!-- Mobile Menu Button -->
      <button 
        v-if="isMobile"
        @click="toggleMobileSidebar" 
        class="mobile-menu-btn"
        aria-label="Toggle menu"
      >
        <span class="menu-icon">☰</span>
      </button>

      <!-- Mobile Sidebar Overlay -->
      <transition name="fade">
        <div 
          v-if="showMobileSidebar && isMobile" 
          class="sidebar-overlay"
          @click="closeMobileSidebar"
        ></div>
      </transition>

      <!-- Sidebar (Desktop + Mobile Drawer) -->
      <aside 
        v-if="!isMobile || showMobileSidebar" 
        class="sidebar" 
        :class="{ 'sidebar-open': showMobileSidebar && isMobile, 'sidebar-mobile': isMobile }"
      >
        <nav class="sidebar-nav">
          <div class="sidebar-header">
            <h3 class="sidebar-title">Daftar Isi</h3>
            <button 
              v-if="isMobile"
              @click="closeMobileSidebar" 
              class="close-sidebar-btn"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <ul class="nav-list">
            <li><a href="#overview" class="nav-item active" @click="scrollToSection($event, '#overview')">Gambaran Umum</a></li>
            <li><a href="#illustrations" class="nav-item" @click="scrollToSection($event, '#illustrations')">Ilustrasi Struktur</a></li>
            <li><a href="#procedures" class="nav-item" @click="scrollToSection($event, '#procedures')">Prosedur-Prosedur</a></li>
            <li><a href="#sample-input" class="nav-item" @click="scrollToSection($event, '#sample-input')">Sample Input Data</a></li>
            <li><a href="#program-output" class="nav-item" @click="scrollToSection($event, '#program-output')">CLI Output</a></li>
            <li><a href="#main-program" class="nav-item" @click="scrollToSection($event, '#main-program')">Main Program</a></li>
          </ul>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <div class="content-wrapper">
          <!-- Overview Section -->
          <section id="overview" class="doc-section">
            <h2 class="section-title">Gambaran Umum</h2>
            <div class="card">
              <p class="intro-text">
                Multi Linked List (MLL) adalah struktur data yang terdiri dari beberapa linked list yang saling terhubung. 
                Dokumentasi ini menjelaskan implementasi, operasi, dan penggunaan MLL dalam pemrograman.
              </p>
            </div>
          </section>

          <!-- Illustration Section -->
          <section id="illustrations" class="doc-section">
            <IllustrationSection />
          </section>

          <!-- Procedures Section - Now using ProcedureList component -->
          <section id="procedures" class="doc-section">
            <h2 class="section-title">Prosedur-Prosedur</h2>
            <ProcedureList />
          </section>

          <!-- Sample Input Section -->
          <section id="sample-input" class="doc-section">
            <SampleInputSection />
          </section>

          <!-- Program Output Section -->
          <section id="program-output" class="doc-section">
            <ProgramOutputSection />
          </section>

          <!-- Main Program Section -->
          <section id="main-program" class="doc-section">
            <MainProgramSection />
          </section>
        </div>
      </main>
    </div>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2025 Dokumentasi Multi Linked List • Tugas Besar Struktur Data • Dibuat dengan Vue 3</p>
    </footer>

    <!-- Back to Top Button -->
    <transition name="fade">
      <button 
        v-if="showBackToTop" 
        @click="scrollToTop" 
        class="back-to-top"
        aria-label="Kembali ke atas"
      >
        <span class="arrow-icon">↑</span>
      </button>
    </transition>
  </div>
</template>

<style scoped>
/* Smooth Scroll */
html {
  scroll-behavior: smooth;
}

/* Layout Container */
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F8F1E7;
  width: 100%;
}

/* Header */
.header {
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
}

.header-title h1 {
  margin: 0;
  font-size: 1.75rem;
  color: #4A3B2F;
  font-weight: 700;
}

.subtitle {
  margin: 0.25rem 0 0 0;
  font-size: 1rem;
  color: #C49A6C;
  font-weight: 500;
}

/* Main Layout - Two Column */
.main-layout {
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  gap: 2rem;
  padding: 2rem;
  position: relative;
}

/* Sidebar */
.sidebar {
  width: 250px;
  flex-shrink: 0;
  height: fit-content;
  position: sticky;
  position: -webkit-sticky;
  top: 120px;
  align-self: flex-start;
  max-height: calc(100vh - 140px);
  z-index: 10;
  background-color: #fff;
}

.sidebar-nav {
  background-color: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  max-height: calc(100vh - 140px);
  overflow-y: auto;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.sidebar-title {
  margin: 0;
  font-size: 1.1rem;
  color: #4A3B2F;
  font-weight: 600;
}

/* Close Sidebar Button (Hidden on Desktop) */
.close-sidebar-btn {
  display: none;
  width: 32px;
  height: 32px;
  border: none;
  background: #F8F1E7;
  color: #4A3B2F;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  transition: all 0.2s ease;
}

.close-sidebar-btn:hover {
  background: #C49A6C;
  color: #fff;
}

/* Mobile Menu Button (Hidden on Desktop) */
.mobile-menu-btn {
  position: fixed;
  top: 13px;
  left: 1rem;
  z-index: 101;
  width: 44px;
  height: 44px;
  border: none;
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(196, 154, 108, 0.3);
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-menu-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(196, 154, 108, 0.4);
}

.mobile-menu-btn:active {
  transform: scale(0.98);
}

.menu-icon {
  font-size: 1.35rem;
  line-height: 1;
  display: block;
}

/* Sidebar Overlay (Mobile Only) */
.sidebar-overlay {
  display: none;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-list li {
  margin-bottom: 0.5rem;
}

.nav-item {
  display: block;
  padding: 0.6rem 0.8rem;
  color: #6B5B4D;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 0.95rem;
  cursor: pointer;
}

.nav-item:hover {
  background-color: #F8F1E7;
  color: #C49A6C;
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(196, 154, 108, 0.15);
}

.nav-item.active {
  background-color: #C49A6C;
  color: #fff;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(196, 154, 108, 0.3);
}

/* Main Content */
.main-content {
  flex: 1;
  min-width: 0;
  width: 100%;
}

.content-wrapper {
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
}

/* Documentation Sections */
.doc-section {
  margin-bottom: 4rem;
  scroll-margin-top: 100px;
}

.doc-section:last-child {
  margin-bottom: 2rem;
}

.section-title {
  color: #4A3B2F;
  font-size: 1.8rem;
  margin: 0 0 1.5rem 0;
  font-weight: 700;
}

/* Card */
.card {
  background-color: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: left;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(196, 154, 108, 0.2),
              0 0 20px rgba(196, 154, 108, 0.15);
}

.intro-text {
  color: #5A4A3D;
  font-size: 1.05rem;
  line-height: 1.7;
  margin: 0;
}

/* Footer */
.footer {
  background-color: #4A3B2F;
  color: #F8F1E7;
  text-align: center;
  padding: 2rem;
  margin-top: auto;
  width: 100%;
}

.footer p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
}

/* Back to Top Button */
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #C49A6C 0%, #A67C52 100%);
  color: #fff;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(196, 154, 108, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1000;
}

.back-to-top:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 8px 24px rgba(196, 154, 108, 0.5),
              0 0 20px rgba(196, 154, 108, 0.3);
  background: linear-gradient(135deg, #D4A87C 0%, #B68C62 100%);
}

.back-to-top:active {
  transform: translateY(-2px) scale(1.02);
}

.arrow-icon {
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
}

/* Fade Transition for Back to Top */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .main-layout {
    padding: 1.5rem;
    gap: 1.5rem;
  }
  
  .sidebar {
    width: 220px;
  }
}

@media (max-width: 968px) {
  /* Tablet/Mobile: Stack layout */
  .main-layout {
    flex-direction: column;
    padding: 1.25rem;
    gap: 1.25rem;
    padding-top: 1rem;
  }
  
  /* Hide Sidebar by Default, Show as Drawer */
  .sidebar-mobile {
    position: fixed !important;
    top: 0 !important;
    left: -300px !important;
    width: 280px !important;
    height: 100vh !important;
    z-index: 1002 !important;
    background: #fff !important;
    transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    overflow-y: auto !important;
    padding: 0 !important;
    box-shadow: none !important;
    max-height: 100vh !important;
    flex-shrink: 0 !important;
    display: block !important;
    visibility: visible !important;
    transform: translateX(0) !important;
  }
  
  .sidebar-mobile.sidebar-open {
    left: 0 !important;
    box-shadow: 2px 0 20px rgba(0, 0, 0, 0.15) !important;
  }
  
  .sidebar-nav {
    padding: 1.5rem;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
    max-height: calc(100vh - 80px);
    margin-top: 70px;
    background: #fff;
  }
  
  /* Show Close Button in Mobile */
  .close-sidebar-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
  }
  
  /* Show Overlay in Mobile */
  .sidebar-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1001;
  }
  
  .main-content {
    width: 100%;
    max-width: 100%;
    margin-left: 0 !important;
  }
  
  .content-wrapper {
    max-width: 100%;
    width: 100%;
  }
  
  .section-title {
    font-size: 1.6rem;
    text-align: center;
  }
  
  .card {
    text-align: center;
  }
  
  .intro-text {
    text-align: center;
  }
}

@media (max-width: 768px) {
  /* Mobile: Smaller padding */
  .main-layout {
    padding: 1rem;
    gap: 1rem;
    padding-top: 1rem;
  }
  
  .mobile-menu-btn {
    width: 42px;
    height: 42px;
    top: 14px;
    left: 1rem;
  }
  
  .menu-icon {
    font-size: 1.25rem;
  }
  
  .sidebar {
    width: 280px !important;
    left: -300px !important;
    position: fixed !important;
  }
  
  .sidebar-nav {
    padding: 1.25rem;
    margin-top: 50px;
  }
  
  .header-content {
    padding: 1rem 1.5rem;
    text-align: center;
  }
  
  .header-title h1 {
    font-size: 1.4rem;
    line-height: 1.3;
  }
  
  .subtitle {
    font-size: 0.9rem;
  }
  
  .main-content {
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
  }
  
  .content-wrapper {
    width: 100%;
    max-width: 100%;
  }
  
  .section-title {
    font-size: 1.4rem;
    margin-bottom: 1.25rem;
    line-height: 1.3;
    text-align: center;
  }
  
  .card {
    padding: 1.25rem;
    border-radius: 10px;
    text-align: center;
  }
  
  .intro-text {
    font-size: 0.95rem;
    line-height: 1.65;
    text-align: center;
  }
  
  .back-to-top {
    bottom: 1.5rem;
    right: 1.5rem;
    width: 48px;
    height: 48px;
  }
  
  .arrow-icon {
    font-size: 1.25rem;
  }
  
  .doc-section {
    margin-bottom: 3rem;
    scroll-margin-top: 80px;
  }
  
  .footer {
    padding: 1.5rem;
  }
  
  .footer p {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .main-layout {
    padding: 0.75rem;
    padding-top: 1rem;
  }
  
  .mobile-menu-btn {
    width: 38px;
    height: 38px;
    left: 0.75rem;
    top: 13px;
  }
  
  .menu-icon {
    font-size: 1.15rem;
  }
  
  .sidebar {
    width: 270px !important;
    left: -290px !important;
    position: fixed !important;
  }
  
  .sidebar-nav {
    padding: 1rem;
    margin-top: 60px;
  }
  
  .header-content {
    padding: 0.875rem 1rem;
    text-align: center;
  }
  
  .header-title h1 {
    font-size: 1.2rem;
    line-height: 1.25;
  }
  
  .subtitle {
    font-size: 0.8rem;
    line-height: 1.5;
  }
  
  .main-content {
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
  }
  
  .content-wrapper {
    width: 100%;
    max-width: 100%;
  }
  
  .section-title {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .card {
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
  }
  
  .intro-text {
    font-size: 0.9rem;
    line-height: 1.6;
    text-align: center;
  }
  
  .back-to-top {
    bottom: 1rem;
    right: 1rem;
    width: 44px;
    height: 44px;
  }
  
  .arrow-icon {
    font-size: 1.1rem;
  }
  
  .doc-section {
    margin-bottom: 2rem;
    scroll-margin-top: 70px;
  }
  
  .footer {
    padding: 1.25rem;
  }
  
  .footer p {
    font-size: 0.8rem;
  }
}
</style>
