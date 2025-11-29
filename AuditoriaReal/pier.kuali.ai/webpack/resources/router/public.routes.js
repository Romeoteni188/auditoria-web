export default [
    {
        path: '/public/cert/:hash/:id',
        name: 'cert',
        component: () => import('@/pages/public/CertView.vue'),
        meta: {
            layout: 'simple'
        }
      },
  ]
  