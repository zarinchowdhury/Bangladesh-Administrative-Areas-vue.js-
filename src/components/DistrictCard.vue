<template>
  <div class="col-lg-4 col-md-6 mb-4">

    <div class="card h-100 shadow-sm">

      <div class="card-header d-flex justify-content-between align-items-center">

        <strong>{{ district.name }}</strong>

        <span class="badge bg-success">
          {{ upazilaCount }}
        </span>

      </div>

      <div class="card-body">

        <p>
          Bengali:
          {{ district.bn_name }}
        </p>

        <p>
          Website:

          <a
            :href="district.url"
            target="_blank"
          >
            {{ district.url }}
          </a>

        </p>

        <p>

         Coordinates:

          {{ district.lat }},
          {{ district.lon }}

        </p>

      </div>

      <div class="card-footer bg-white">

        <div class="d-flex justify-content-between">

          <button
            class="btn btn-success"
            @click="gotoDetail"
          >

            View Details

          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useGeoStore } from "../stores/geoStore";

const props = defineProps({
  district: Object,
});

const router = useRouter();
const store = useGeoStore();

const upazilaCount = computed(() => {
  return store.upazilasOfDistrict(props.district.id).length;
});

function gotoDetail() {
  router.push("/district/" + props.district.id);
}
</script>