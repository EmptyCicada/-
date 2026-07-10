import Vue from 'vue'
import VueRouter from 'vue-router'
import MainView from '../views/MainView.vue'
import HomeView from '../views/HomeView.vue'
import ArticleView from '../views/ArticleView.vue'
import HeroView from '../views/HeroView.vue'


Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    // name: 'main',
    component: MainView,
    children: [
      {
        path: '/',
        name: 'home',
        component: HomeView
      },
      {
        path: 'articles/:id',
        name: 'articles',
        component: ArticleView,
        props: true
      }
    ]
  },
  {
    path: '/heroes/:id',
    name: 'hero',
    component: HeroView,
    props: true
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = new VueRouter({
  routes
})

export default router
