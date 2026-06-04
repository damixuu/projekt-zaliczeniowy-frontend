import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: 'Start' },
    },
    {
      path: '/produkty',
      name: 'products',
      component: () => import('@/views/ProductsView.vue'),
      meta: { title: 'Produkty' },
    },
    {
      path: '/produkty/:id',
      name: 'product-detail',
      component: () => import('@/views/ProductDetailView.vue'),
      meta: { title: 'Szczegóły produktu' },
      props: true,
    },
    {
      path: '/produkty/:id/edycja',
      name: 'product-edit',
      component: () => import('@/views/ProductEditView.vue'),
      meta: { title: 'Edycja produktu' },
      props: true,
    },
    {
      path: '/o-aplikacji',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { title: 'O aplikacji' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'home' },
    },
  ],
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Hurtownia IT'
  document.title = `${title} | Hurtownia Sprzętu Komputerowego`
})

export default router
