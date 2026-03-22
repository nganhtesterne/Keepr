import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';
import Insights from '../views/Insights.vue';
import TransactionConfirm from '../views/TransactionConfirm.vue';
import History from '../views/History.vue';
import Memory from '../views/Memory.vue';
import Profile from '../views/Profile.vue';
import Settings from '../views/Settings.vue';

const routes = [
  { path: '/', component: Dashboard },
  { path: '/insights', component: Insights },
  { path: '/confirm', component: TransactionConfirm },
  { path: '/history', component: History },
  { path: '/memory', component: Memory },
  { path: '/profile', component: Profile },
  { path: '/settings', component: Settings },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
