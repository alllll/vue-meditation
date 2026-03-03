import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  routes: [
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("./views/NotFoundView.vue"),
    },
    {
      path: "/",
      children: [
        {
          path: "",
          component: () => import("./views/MeditationView.vue"),
          name: "main",
        },
        {
          path: "stats",
          component: () => import("./views/StatsView.vue"),
        },
      ],
    },
  ],
  history: createWebHistory(),
});
