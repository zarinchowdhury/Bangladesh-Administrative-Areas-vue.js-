<template>
  <div class="page-layout">
    <Header />
    <Breadcrumb />
    <h2 class="section-title">Divisions of Bangladesh</h2>
    <hr class="divider" />
    
    <!-- GRID WRAPPER FOR THE 3-COLUMN DISPLAY CARD CARDS -->
    <div class="grid-layout">
      <DivisionCard 
        v-for="item in store.divisions" 
        :key="item.id" 
        :item="item" 
        @proceed="goToDistricts(item.id)"
        @details="viewDetails(item.id)"
      />
    </div>
  </div>
</template>

<script>
import { useGeoStore } from '../stores/geoStore';
import { useRouter } from 'vue-router';
import Header from '../components/Header.vue';
import Breadcrumb from '../components/Breadcrumb.vue';
import DivisionCard from '../components/DivisionCard.vue';

export default {
  components: { Header, Breadcrumb, DivisionCard },
  setup() {
    const store = useGeoStore();
    const router = useRouter();

    const goToDistricts = (id) => router.push({ name: 'DivisionDetails', params: { id } });
    const viewDetails = (id) => router.push({ name: 'DivisionDetails', params: { id }, query: { showModal: 'true' } });

    return { store, goToDistricts, viewDetails };
  }
};
</script>

<style scoped>
/* Main alignment container matching targets spacing layout */
.page-layout {
  max-width: 1140px;
  margin: 0 auto;
  padding: 20px;
  background-color: #ffffff;
}

/* Green Page Header Title */
.section-title {
  font-size: 1.75rem;
  color: #2c5234;
  font-weight: 700;
  margin-top: 24px;
  margin-bottom: 8px;
  text-align: left;
}

/* Bottom gray margin border break rule */
.divider {
  border: 0;
  height: 1px;
  background-color: #cbd5e1;
  margin-bottom: 24px;
}

/* Updated grid-layout to hold 4 cards in one row */
.grid-layout {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)); /* Changed from 3 to 4 */
  gap: 16px; /* Slightly reduced gap so 4 cards fit comfortably */
  row-gap: 20px;
  align-items: start;
}

/* Clean, step-down responsive breakpoints for tablets and mobile screens */
@media (max-width: 1024px) {
  .grid-layout {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 768px) {
  .grid-layout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .grid-layout {
    grid-template-columns: 1fr;
  }
}
</style>