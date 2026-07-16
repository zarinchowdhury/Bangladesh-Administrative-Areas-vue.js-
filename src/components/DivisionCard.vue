<template>
  <div class="div-geo-card">
    <div class="div-card-title">
      <h3>{{ item.name }}</h3>
    </div>
    
    <div class="div-card-body">
      <p>Bengali: {{ item.bn_name }}</p>
      <p class="div-truncate">
        Website: <a :href="'https://' + item.url" target="_blank">{{ item.url }}</a>
      </p>
    </div>

    <div class="div-card-actions">
      <button class="div-btn-proceed" @click="$emit('proceed', item)">Proceed to see Districts</button>
      <button class="div-btn-details" @click="$emit('details', item)">View Details</button>
    </div>
  </div>
</template>

<script>
export default { 
  props: { 
    item: Object 
  } 
};
</script>

<style scoped>
/* All classes are prefixed with div- so they can never affect Districts, Upazilas, or Unions */
.div-geo-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  height: 100%; 
}

.div-card-title {
  padding: 14px 16px;
  border-bottom: 1px solid #f1f5f9;
  background: #f8fafc;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.div-card-title h3 {
  margin: 0;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  color: #0f172a;
}

.div-card-body {
  padding: 16px;
  flex-grow: 1;
  font-style: normal;
  font-weight: 400;
  font-size: 15px; 
  line-height: 1.5;
  color: #000000;
}

.div-card-body p {
  margin: 6px 0;
  padding-left: 4px; 
}

.div-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.div-truncate a {
  color: #0000ee;
  text-decoration: underline;
}

.div-card-actions {
  background: #f8fafc;
  padding: 12px 12px;
  display: flex;
  gap: 8px; 
  justify-content: space-between;
  align-items: center;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  border-top: 1px solid #e2e8f0;
  flex-wrap: wrap; 
}

.div-btn-proceed {
  background-color: #488f5d;
  color: white;
  border: none;
  padding: 8px 10px;
  font-size: 12px; 
  font-weight: 500;
  border-radius: 4px;
  cursor: pointer;
  flex: 1 1 auto; 
  text-align: center;
  white-space: nowrap;
}

.div-btn-proceed:hover {
  background-color: #3b744b;
}

.div-btn-details {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 8px 10px;
  font-size: 12px; 
  font-weight: 500;
  border-radius: 4px;
  cursor: pointer;
  flex: 0 0 auto;
  text-align: center;
  white-space: nowrap;
}

.div-btn-details:hover {
  background-color: #2563eb;
}
</style>