import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { title: "Accueil - Marie-Conceptia ANIAMBOSSOU" },
  },
  {
    path: "/project/:slug",
    name: "ProjectDetail",
    component: () => import("../views/ProjectDetail.vue"),
    meta: { title: "Projet - Marie-Conceptia ANIAMBOSSOU" },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { el: to.hash, behavior: "smooth" }
    } else {
      return { top: 0 }
    }
  },
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Marie-Conceptia ANIAMBOSSOU - Portfolio"
  next()
})

export default router
