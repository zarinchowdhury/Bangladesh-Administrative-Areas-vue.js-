import { createRouter, createWebHistory } from 'vue-router';
import Divisions from '../pages/Divisions.vue';
import DivisionDetails from '../pages/DivisionDetails.vue';
import DistrictDetails from '../pages/DistrictDetails.vue';
import UpazilaDetails from '../pages/UpazilaDetails.vue';
import UnionDetails from '../pages/UnionDetails.vue';

const routes = [
  { path: '/', redirect: '/divisions' },
  { path: '/divisions', name: 'Divisions', component: Divisions },
  { path: '/division/:id', name: 'DivisionDetails', component: DivisionDetails, props: true },
  { path: '/district/:id', name: 'DistrictDetails', component: DistrictDetails, props: true },
  { path: '/upazila/:id', name: 'UpazilaDetails', component: UpazilaDetails, props: true },
  { path: '/union/:id', name: 'UnionDetails', component: UnionDetails, props: true }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});