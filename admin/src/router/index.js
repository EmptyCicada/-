import Vue from 'vue'
import VueRouter from 'vue-router'
import MainView from '../views/MainView.vue'
import LoginView from '../views/Login.vue'
import CategoryEditView from '../views/CategoryEdit.vue'
import CategoryListView from '../views/CategoryList.vue'
import ItemEditView from '../views/ItemEdit.vue'
import ItemListView from '../views/ItemList.vue'
import HeroListView from '../views/HeroesList.vue'
import HeroEditView from '../views/HeroesEdit.vue'
import ArticleEditView from '../views/ArticleEdit.vue'
import ArticleListView from '../views/ArticleList.vue'
import AdEditView from '../views/AdEdit.vue'
import AdListView from '../views/AdList.vue'
import AdminUserEditView from '../views/AdminUserEdit.vue'
import AdminUserListView from '../views/AdminUserList.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'login-page',
    component: LoginView,
    meta: { isPublic: true }
  },
  {
    path: '/',
    name: 'main',
    component: MainView,
    children: [
      {
        path: '/category/create',
        name: 'category-create',
        component: CategoryEditView
      },
      {
        path: '/category/edit/:id',
        name: 'category-edit',
        component: CategoryEditView,
        props: true
      },
      {
        path: '/category/list',
        name: 'category-list',
        component: CategoryListView
      },
      {
        path: '/items/create',
        name: 'items-create',
        component: ItemEditView
      },
      {
        path: '/items/edit/:id',
        name: 'items-edit',
        component: ItemEditView,
        props: true
      },
      {
        path: '/items/list',
        name: 'items-list',
        component: ItemListView
      },
      {
        path: '/heroes/create',
        name: 'heroes-create',
        component: HeroEditView
      },
      {
        path: '/heroes/edit/:id',
        name: 'heroes-edit',
        component: HeroEditView,
        props: true
      },
      {
        path: '/heroes/list',
        name: 'heroes-list',
        component: HeroListView
      },
      {
        path: '/articles/create',
        name: 'articles-create',
        component: ArticleEditView
      },
      {
        path: '/articles/edit/:id',
        name: 'articles-edit',
        component: ArticleEditView,
        props: true
      },
      {
        path: '/articles/list',
        name: 'articles-list',
        component: ArticleListView
      },
      {
        path: '/ads/create',
        name: 'ads-create',
        component: AdEditView
      },
      {
        path: '/ads/edit/:id',
        name: 'ads-edit',
        component: AdEditView,
        props: true
      },
      {
        path: '/ads/list',
        name: 'ads-list',
        component: AdListView
      },
      {
        path: '/admin_users/create',
        name: 'admin_users-create',
        component: AdminUserEditView
      },
      {
        path: '/admin_users/edit/:id',
        name: 'admin_users-edit',
        component: AdminUserEditView,
        props: true
      },
      {
        path: '/admin_users/list',
        name: 'admin_users-list',
        component: AdminUserListView
      }
    ]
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

router.beforeEach((to, from, next) => {
  if (!to.meta.isPublic && !localStorage.getItem('token')) {
    return next({ name: 'login-page' })
  }
  next()
})

export default router
