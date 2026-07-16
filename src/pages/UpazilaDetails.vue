<template>
  <div class="page-layout">
    
    <!-- HEADER BAR: Dynamically switches the title if showing details -->
    <div class="custom-header">
      <template v-if="$route.query.showModal === 'true'">
        <h1>Details of {{ upazila?.name }}</h1>
        <p class="subtitle">Bengali Name: {{ upazila?.bn_name }}</p>
      </template>
      <template v-else>
        <h1>Bangladesh Administrative Areas</h1>
        <p class="subtitle">Explore divisions, districts, upazilas, and unions of Bangladesh</p>
      </template>
    </div>

    <!-- BREADCRUMB BAR: Matches Chattagram > Comilla > Debidwar format -->
    <div class="breadcrumb-container">
      <router-link :to="'/division/' + division?.id" class="crumb-link">{{ division?.name }}</router-link>
      <span class="separator"> &gt; </span>
      <router-link :to="'/district/' + district?.id" class="crumb-link">{{ district?.name }}</router-link>
      <span class="separator"> &gt; </span>
      <span class="active-crumb">{{ upazila?.name }}</span>
    </div>

    <!-- 1. DETAILS VIEW STATE (Matches the screenshot exactly) -->
    <div v-if="$route.query.showModal === 'true'" class="details-card-container">
      <div class="details-card-body">
        
        <div class="info-block">
          <p><strong>Bengali Name:</strong> {{ upazila?.bn_name }}</p>
          <p>
            <strong>Website:</strong> 
            <a :href="'https://' + upazila?.url" target="_blank" class="detail-link">{{ upazila?.url }}</a>
          </p>
        </div>
        
        <button class="btn-dark-back" @click="$router.back()">← Back</button>
      </div>
    </div>

    <!-- 2. DEFAULT UNIONS LIST VIEW STATE -->
    <div v-else>
      <button class="btn-back" @click="$router.back()">← Back</button>
      <h2 class="section-title">Unions of {{ upazila?.name }} Upazila</h2>
      <hr class="divider" />
      
      <div class="grid-layout">
        <div v-for="item in unions" :key="item.id" class="geo-card">
          <div class="card-title"><h3>{{ item.name }}</h3></div>
          
          <div class="card-body" style="font-size: 16px !important; font-weight: 400 !important; font-style: normal !important; line-height: normal !important; color: #000000 !important;">
            <p style="margin: 6px 0; padding-left: 12px; font-size: 16px !important; font-weight: 400 !important;">
              Bengali: {{ item.bn_name }}
            </p>
            <p class="truncate" style="margin: 6px 0; padding-left: 12px; font-size: 16px !important; font-weight: 400 !important;">
              Website: <a :href="'https://' + item.url" target="_blank" style="color: #0000ee !important; text-decoration: underline !important; font-size: 16px !important; font-weight: 400 !important;">{{ item.url }}</a>
            </p>
          </div>
          
         <!--  CORRECT: Pass "item.id" (the union's ID) instead of "upazila.id" -->
<div class="card-actions">
  <button class="btn-proceed" @click="$router.push({ name: 'UnionDetails', params: { id: item.id } })">Proceed</button>
  <button class="btn-details" @click="$router.push({ name: 'UnionDetails', params: { id: item.id }, query: { showModal: 'true' } })">View Details</button>
</div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useGeoStore } from '../stores/geoStore';

export default {
  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useGeoStore();

    const upazilaId = computed(() => route.params.id);
    
    const upazila = computed(() => 
      store.upazilas.find(u => String(u.id) === String(upazilaId.value))
    );

    const district = computed(() => 
      store.districts.find(d => String(d.id) === String(upazila.value?.district_id))
    );

    const division = computed(() => 
      store.divisions.find(d => String(d.id) === String(district.value?.division_id))
    );

    const unions = computed(() => 
      store.getUnionsByUpazila ? store.getUnionsByUpazila(upazilaId.value) : []
    );

    return {
      upazila,
      district,
      division,
      unions,
    };
  }
};
</script>

<style scoped>
/* Layout Styles */
.page-layout {
  max-width: 1140px;
  margin: 0 auto;
  padding: 20px;
}

/* Deep Green Header Banner Box */
.custom-header {
  background-color: #3f6e52;
  color: #ffffff;
  padding: 30px 20px;
  text-align: center;
  border-radius: 8px;
  margin-bottom: 20px;
}

.custom-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: bold;
}

.custom-header .subtitle {
  margin: 10px 0 0 0;
  font-size: 1.05rem;
  opacity: 0.9;
}

/* Gray Centered Breadcrumb */
.breadcrumb-container {
  background-color: #eaedf1;
  padding: 10px;
  border-radius: 4px;
  font-size: 0.95rem;
  color: #718096;
  text-align: center;
  margin-bottom: 24px;
}

.crumb-link {
  color: #2563eb;
  text-decoration: none;
}

.crumb-link:hover {
  text-decoration: underline;
}

.separator {
  margin: 0 8px;
  color: #a0aec0;
}

/* Info Detail Block */
.details-card-container {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 30px;
  margin-top: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.details-card-body {
  font-size: 16px;
  color: #000000;
}

.info-block p {
  margin: 10px 0;
  font-size: 16px;
  font-weight: 400;
}

.info-block strong {
  font-weight: 700;
}

.detail-link {
  color: #0000ee;
  text-decoration: underline;
}

/* Bottom Dark Gray Back Button */
.btn-dark-back {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 20px;
  transition: background-color 0.2s;
}

.btn-dark-back:hover {
  background-color: #5a6268;
}

/* List State back button style */
.btn-back {
  background-color: #e2e8f0;
  color: #334155;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 20px;
}

.section-title {
  font-size: 1.5rem;
  color: #2c5234;
  margin-bottom: 10px;
}

.divider {
  border: 0;
  height: 1px;
  background: #cbd5e1;
  margin-bottom: 24px;
}
</style>