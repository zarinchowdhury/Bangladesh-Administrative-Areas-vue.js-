<template>
  <div ref="mapContainer" class="map-frame"></div>
</template>

<script>
import { onMounted, watch, ref } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default {
  props: {
    lat: [String, Number],
    lon: [String, Number],
    name: String
  },
  setup(props) {
    const mapContainer = ref(null);
    let mapInstance = null;
    let markerInstance = null;

    const initMap = () => {
      const latitude = parseFloat(props.lat) || 23.6850; 
      const longitude = parseFloat(props.lon) || 90.3563;

      if (!mapInstance && mapContainer.value) {
        mapInstance = L.map(mapContainer.value).setView([latitude, longitude], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(mapInstance);

        markerInstance = L.marker([latitude, longitude])
          .addTo(mapInstance)
          .bindPopup(props.name || 'Location')
          .openPopup();
      }
    };

    onMounted(() => {
      initMap();
    });

    watch(() => [props.lat, props.lon], () => {
      if (mapInstance && props.lat && props.lon) {
        const newCoords = [parseFloat(props.lat), parseFloat(props.lon)];
        mapInstance.setView(newCoords, 9);
        if (markerInstance) markerInstance.setLatLng(newCoords);
      }
    });

    return { mapContainer };
  }
};
</script>

<style scoped>
.map-frame {
  height: 320px;
  width: 100%;
  border-radius: 8px;
  border: 1px solid #dee2e6;
  background-color: #e9ecef;
}
</style>