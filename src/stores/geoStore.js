import { defineStore } from 'pinia';

export const useGeoStore = defineStore('geo', {
  state: () => ({
    divisions: [],
    districts: [],
    upazilas: [],
    unions: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchGeoData() {
      if (this.divisions.length > 0) return;

      this.loading = true;
      try {
        const [resDiv, resDist, resUp, resUnion] = await Promise.all([
          fetch('/data/divisions.json'),
          fetch('/data/districts.json'),
          fetch('/data/upazilas.json'),
          fetch('/data/unions.json')
        ]);

        const rawDiv = await resDiv.json();
        const rawDist = await resDist.json();
        const rawUp = await resUp.json();
        const rawUnion = await resUnion.json();

        // phpMyAdmin Array Extractor: Finds the index block matching type === 'table' and extracts '.data'
        const extractPhpMyAdminTable = (rawJsonArray) => {
          if (!Array.isArray(rawJsonArray)) return [];
          
          // Locate the specific array object element that contains the actual data payload
          const tableNode = rawJsonArray.find(item => item && item.type === 'table' && Array.isArray(item.data));
          
          return tableNode ? tableNode.data : [];
        };

        this.divisions = extractPhpMyAdminTable(rawDiv);
        this.districts = extractPhpMyAdminTable(rawDist);
        this.upazilas = extractPhpMyAdminTable(rawUp);
        this.unions = extractPhpMyAdminTable(rawUnion);

        console.log("Successfully loaded records:", {
          divisions: this.divisions.length,
          districts: this.districts.length,
          upazilas: this.upazilas.length,
          unions: this.unions.length
        });

      } catch (err) {
        this.error = "Failed to parse simulated API tables.";
        console.error("Extraction error:", err);
      } finally {
        this.loading = false;
      }
    }
  },

  getters: {
    getDistrictsByDivision: (state) => (divisionId) => {
      return state.districts.filter(d => String(d.division_id) === String(divisionId));
    },
    getUpazilasByDistrict: (state) => (districtId) => {
      return state.upazilas.filter(u => String(u.district_id) === String(districtId));
    },
    getUnionsByUpazila: (state) => (upazilaId) => {
      return state.unions.filter(u => {
        const uId = u.upazila_id || u.upazilla_id;
        return String(uId) === String(upazilaId);
      });
    }
  }
});