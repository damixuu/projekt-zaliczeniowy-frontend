import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
      meta: { title: 'Start' },
    },
    {
      path: '/produkty',
      name: 'products',
      component: () => import('@/views/Products.vue'),
      meta: { title: 'Produkty' },
    },
    {
      path: '/produkty/:id',
      name: 'product-detail',
      component: () => import('@/views/ProductDetail.vue'),
      meta: { title: 'Szczegóły produktu' },
      props: true,
    },
    {
      path: '/produkty/:id/edycja',
      name: 'product-edit',
      component: () => import('@/views/ProductEdit.vue'),
      meta: { title: 'Edycja produktu' },
      props: true,
    },
    {
      path: '/o-firmie',
      name: 'about',
      component: () => import('@/views/About.vue'),
      meta: { title: 'O firmie' },
    },
    {
      path: '/o-aplikacji',
      redirect: { name: 'about' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'home' },
    },
  ],
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Start'
  document.title = `${title} | HEXON`
})

export default router
