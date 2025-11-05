import Vue from "vue";
import VueRouter, { RouteConfig } from "vue-router";

import store from "@/store";
import AuthenticationView from "@/views/AuthenticationView.vue";

Vue.use(VueRouter);

const routes: Array<RouteConfig> = [
  {
    path: "/",
    redirect: "/dashboard",
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: () => import("@/views/DashboardView.vue"),
    meta: {
      authRequired: true,
    },
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/ProfileView.vue"),
    meta: {
      authRequired: true,
    },
  },
  {
    path: "/workers",
    name: "workers",
    component: () => import("@/views/WorkersView.vue"),
    meta: {
      authRequired: true,
    },
  },
  {
    path: "/analytics",
    name: "analytics",
    component: () => import("@/views/AnalyticsView.vue"),
    meta: {
      authRequired: true,
    },
  },
  {
    path: "/authentication",
    name: "authentication",
    component: AuthenticationView,
  },
  {
    path: "/otp",
    name: "otp",
    component: () => import("@/views/OTPView.vue"),
    meta: {
      loginRequired: true,
    },
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach(function (to, _, next) {
  if (
    (to?.meta?.authRequired && store.getters.getIsAuthed === false) ||
    (to?.meta?.loginRequired && store.getters.getIsLoggedIn === false)
  ) {
    next("/authentication");
  } else {
    next();
  }
});

export default router;
