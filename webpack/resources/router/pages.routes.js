const isAutheticated = async () => {
  try {
    await API.users.authenticated()
    return true
  } catch (error) {
    return false
  }
}

export default [
  {
    path: '/login',
    name: 'auth-signin',
    component: () =>
      import(
        /* webpackChunkName: "auth-signin" */ '@/pages/auth/SigninPage.vue'
      ),
    meta: {
      layout: 'auth',
    },
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()

      if (!access) {
        next() // back to safety route //
      } else {
        next({
          name: 'dashboard',
        })
      }
    },
  },
  {
    path: '/register',
    name: 'auth-signup',
    component: () =>
      import(
        /* webpackChunkName: "auth-signup" */ '@/pages/auth/SignupPage.vue'
      ),
    meta: {
      layout: 'auth',
    },
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()

      if (!access) {
        next() // back to safety route //
      } else {
        next({
          // name: "dashboard"
          name: 'courses',
        })
      }
    },
    /*beforeEnter(to, from, next) {
    location.replace('https://kuali.ai/register')
  }*/
  },
  {
    path: '/auth/reset-password/:code',
    name: 'auth-reset',
    component: () =>
      import(/* webpackChunkName: "auth-reset" */ '@/pages/auth/ResetPage.vue'),
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/auth/autologin/:hash',
    name: 'auth-autologin',
    component: () =>
      import(
        /* webpackChunkName: "auth-reset" */ '@/pages/auth/AutologinPage.vue'
      ),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/auth/makeuser/:submit',
    name: 'auth-makeuser',
    component: () =>
      import(
        /* webpackChunkName: "auth-reset" */ '@/pages/auth/MakeUserPage.vue'
      ),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/auth/activateuser/:hash',
    name: 'auth-activateuser',
    component: () =>
      import(
        /* webpackChunkName: "auth-reset" */ '@/pages/auth/ActivateUserPage.vue'
      ),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/auth/verify-email/:hash',
    name: 'auth-verify-email',
    component: () =>
      import(
        /* webpackChunkName: "auth-verify-email" */ '@/pages/auth/VerifyEmailPage.vue'
      ),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/auth/forgot-password',
    name: 'auth-forgot',
    component: () =>
      import(
        /* webpackChunkName: "auth-forgot" */ '@/pages/auth/ForgotPage.vue'
      ),
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/error/not-found',
    name: 'error-not-found',
    component: () =>
      import(
        /* webpackChunkName: "error-not-found" */ '@/pages/error/NotFoundPage.vue'
      ),
    meta: {
      layout: 'error',
    },
  },
  {
    path: '/error/unexpected',
    name: 'error-unexpected',
    component: () =>
      import(
        /* webpackChunkName: "error-unexpected" */ '@/pages/error/UnexpectedPage.vue'
      ),
    meta: {
      layout: 'error',
    },
  },
  {
    path: '/utility/maintenance',
    name: 'utility-maintenance',
    component: () =>
      import(
        /* webpackChunkName: "utility-maintenance" */ '@/pages/utility/MaintenancePage.vue'
      ),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/utility/coming-soon',
    name: 'utility-soon',
    component: () =>
      import(
        /* webpackChunkName: "utility-soon" */ '@/pages/utility/SoonPage.vue'
      ),
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/utility/help',
    name: 'utility-help',
    component: () =>
      import(
        /* webpackChunkName: "utility-help" */ '@/pages/utility/HelpPage.vue'
      ),
  },
]
