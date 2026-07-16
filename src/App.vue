<template>
  <div id="app">
    <!-- Keep the loader independent without affecting layout nodes -->
    <div v-if="store.loading" class="api-loader-overlay">
      <div class="spinner"></div>
      <p>Loading Bangladesh Administrative Areas...</p>
    </div>
    
    <router-view v-else></router-view>
  </div>
</template>

<script>
import { onMounted } from 'vue';
import { useGeoStore } from './stores/geoStore';

export default {
  setup() {
    const store = useGeoStore();
    onMounted(() => { store.fetchGeoData(); });
    return { store };
  }
};
</script>

<style>
/* Absolute layout override so it never alerts or damages child grid components */
.api-loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  font-family: sans-serif;
}
.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3f6e52;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin-bottom: 12px;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Global style recovery for District, Upazila, and Union Cards */
.geo-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  margin-bottom: 20px; /* Restores the separation between cards in your lists */
  width: 100%;
}

.card-title {
  padding: 14px 16px;
  border-bottom: 1px solid #f1f5f9;
  background: #f8fafc;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.card-title h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.card-body {
  padding: 16px;
  flex-grow: 1;
  font-size: 15px;
  line-height: 1.5;
  color: #334155;
}

.card-body p {
  margin: 6px 0;
}

.card-body a {
  color: #2563eb;
  text-decoration: underline;
}

.card-actions {
  background: #f8fafc;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  border-top: 1px solid #e2e8f0;
}

/* Button recovery */
.btn-proceed, .btn-details {
  border: none;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
}

.btn-proceed {
  background-color: #488f5d;
  color: white;
}

.btn-proceed:hover {
  background-color: #3b744b;
}

.btn-details {
  background-color: #3b82f6;
  color: white;
}

.btn-details:hover {
  background-color: #2563eb;
}
</style>