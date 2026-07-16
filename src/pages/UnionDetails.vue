<template>
  <div class="page-layout">
    
    <!-- HEADER BAR: Solid deep green banner containing the Union details info -->
    <div class="custom-header">
      <h1>Details of {{ union?.name }}</h1>
      <p class="subtitle">Bengali Name: {{ union?.bn_name }}</p>
    </div>

    <!-- BREADCRUMB BAR: Matches Chattagram > Comilla > Debidwar > Subil format exactly -->
    <div class="breadcrumb-container">
      <router-link :to="'/division/' + division?.id" class="crumb-link">{{ division?.name }}</router-link>
      <span class="separator"> &gt; </span>
      <router-link :to="'/district/' + district?.id" class="crumb-link">{{ district?.name }}</router-link>
      <span class="separator"> &gt; </span>
      <router-link :to="'/upazila/' + upazila?.id" class="crumb-link">{{ upazila?.name }}</router-link>
      <span class="separator"> &gt; </span>
      <span class="active-crumb">{{ union?.name }}</span>
    </div>

    <!-- DETAILS VIEW STATE CARD CONTAINER -->
    <div class="details-card-container">
      <div class="details-card-body">
        
        <!-- Text details matching layout parameters -->
        <div class="info-block">
          <p><strong>Bengali Name:</strong> {{ union?.bn_name }}</p>
          <p>
            <strong>Website:</strong> 
            <a :href="'https://' + union?.url" target="_blank" class="detail-link">{{ union?.url }}</a>
          </p>
        </div>
        
        <!-- Gray back action button positioned at bottom-left inside card -->
        <button class="btn-dark-back" @click="$router.back()">← Back</button>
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

    const unionId = computed(() => route.params.id);
    
    // Retrieve hierarchical parent parameters dynamically to build accurate breadcrumb paths
    const union = computed(() => 
      store.unions.find(u => String(u.id) === String(unionId.value))
    );

    const upazila = computed(() => {
      const upId = union.value?.upazila_id || union.value?.upazilla_id;
      return store.upazilas.find(u => String(u.id) === String(upId));
    });

    const district = computed(() => 
      store.districts.find(d => String(d.id) === String(upazila.value?.district_id))
    );

    const division = computed(() => 
      store.divisions.find(d => String(d.id) === String(district.value?.division_id))
    );

    return {
      union,
      upazila,
      district,
      division,
    };
  }
};
</script>

<style scoped>
/* Layout Styles matching other detail pages */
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

/* Gray Centered Breadcrumbs ribbon wrapper */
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

.active-crumb {
  color: #718096;
}

/* Info Detail Block Container */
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

/* Bottom Left Dark Gray Back Action Button */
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
</style>