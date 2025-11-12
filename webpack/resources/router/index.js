import Vue from 'vue'
import Router from 'vue-router'
import API from '../api'

// Routes
import PagesRoutes from './pages.routes'
import UsersRoutes from './users.routes'
import PublicRoutes from './public.routes'
import ExamRoutes from './exams.routes'
import mixpanel from '@/vendor/mixpanel'

Vue.use(Router)

const isAutheticated = async () => {
  try {
    await API.users.authenticated()
    return true
  } catch (error) {
    return false
  }
}

export const routes = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/public-invitation/job/:hid',
    name: 'publicJobPage',
    component: () => import('@/pages/job/publicPage.vue'),
    meta: {
      layout: 'simple',
      hideChatwoot: true,
    },
  },
  //Pagina de carrer para ivisa
  {
    path: '/careers',
    name: 'careers',
    component: () => import('@/pages/careers/CarrerPage.vue'),
    meta: {
      layout: 'simple',
      hideChatwoot: true,
    },
  },
  {
    path: '/careers/:company/blog/:slug',
    name: 'blogPost',
    component: () => import('@/pages/careers/BlogPost.vue'),
    meta: {
      layout: 'simple',
      hideChatwoot: true,
    },
  },
  {
    path: '/public-invitation/:hid',
    name: 'publicInvitation',
    component: () => import('@/pages/invitation/invitationPage.vue'),
    meta: {
      layout: 'simple',
    },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () =>
      import(
        /* webpackChunkName: "dashboard" */ '@/pages/dashboard/DashboardPage.vue'
      ),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  ...PublicRoutes,
  ...PagesRoutes,
  ...UsersRoutes,
  ...ExamRoutes,
  {
    path: '/blank',
    name: 'blank',
    component: () =>
      import(/* webpackChunkName: "blank" */ '@/pages/BlankPage.vue'),
  },

  {
    path: '/courses',
    name: 'courses',
    component: () =>
      import(/* webpackChunkName: "blank" */ '@/pages/courses/CoursesPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },

  {
    path: '/course/:id',
    name: 'course',
    component: () =>
      import(/* webpackChunkName: "blank" */ '@/pages/courses/CoursePage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },

  {
    path: '/quiz/:id',
    name: 'quiz',
    component: () => import('@/pages/quiz/QuizPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/exam/node/:nodeId/:id',
    name: 'examByNode',
    component: () => import('@/pages/exam/ExamPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/mindfulness',
    name: 'mindfulness',
    component: () => import('@/pages/mindfulness/MindfulnessPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/myaccount',
    name: 'myaccount',
    component: () => import('@/pages/account/AccountPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/activity/node/:nodeId/:id',
    name: 'activityByNode',
    component: () =>
      import(
        /* webpackChunkName: "blank" */ '@/pages/activity/ActivityPage.vue'
      ),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/gradebook/:id',
    name: 'gradebook',
    component: () =>
      import(
        /* webpackChunkName: "blank" */ '@/pages/activity/GradebooksPage.vue'
      ),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/course/node/:nodeId/:id',
    name: 'courseByNode',
    component: () =>
      import(/* webpackChunkName: "blank" */ '@/pages/courses/CoursePage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/events',
    name: 'events',
    component: () => import('@/pages/events/CalendarPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/attendances',
    name: 'attendances',
    component: () => import('@/pages/attendances/AttendancePage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },
  {
    path: '/scores',
    name: 'scores',
    component: () => import('@/pages/score/ScorePage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },

  {
    path: '/interviews',
    name: 'interviews',
    component: () => import('@/pages/interviews/InterviewsPage.vue'),
    async beforeEnter(to, from, next) {
      let access = await isAutheticated()
      if (access) {
        next()
      } else {
        next({
          name: 'auth-signin', // back to safety route //,
          query: { redirect: to.fullPath },
        })
      }
    },
  },

  {
    path: '*',
    name: 'error',
    component: () =>
      import(/* webpackChunkName: "error" */ '@/pages/error/NotFoundPage.vue'),
    meta: {
      layout: 'error',
    },
  },
]

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL || '/',
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    return { x: 0, y: 0 }
  },
  routes,
})

function showChatwoot(isShow) {
  try {
    if (isShow) {
      window.$chatwoot.toggleBubbleVisibility('show')
      const $wrapper = document.getElementById('sb-chatwoot-wrapper')
      if ($wrapper) {
        $wrapper.style.display = 'block'
      }
    } else {
      window.$chatwoot.toggleBubbleVisibility('hide')
      const $wrapper = document.getElementById('sb-chatwoot-wrapper')
      if ($wrapper) {
        $wrapper.style.display = 'none'
      }
    }
  } catch (error) {}
}

/**
 * Before each route update
 */
router.beforeEach((to, from, next) => {
  mixpanel.track(`view: ${to.name}`, {
    _toView: to.name,
    _fromView: from.name,
  })

  // validate chatwoot
  if (to.meta.hideChatwoot) {
    if (window.$chatwoot) {
      showChatwoot(false)
    } else {
      window.addEventListener('chatwoot:ready', function() {
        showChatwoot(false)
      })
    }
  } else {
    if (window.$chatwoot) {
      showChatwoot(true)
    } else {
      window.addEventListener('chatwoot:ready', function() {
        showChatwoot(true)
      })
    }
  }

  return next()
})

/**
 * After each route update
 */
router.afterEach((to, from) => {})

export default router
