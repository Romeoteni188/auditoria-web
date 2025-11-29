import API from '@/api'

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
    path: '/examv2/:nodeId',
    name: 'ExamPage',
    component: () => import('@/pages/examV2/ExamPage.vue'),
    async beforeEnter(to, _from, next) {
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
    path: '/examv2/:nodeId/rules',
    name: 'ExamRulesPage',
    component: () => import('@/pages/examV2/ExamRulesPage.vue'),
    async beforeEnter(to, _from, next) {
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
    path: '/examv2/:nodeId/questions/:questionId',
    name: 'ExamQuestionsPage',
    component: () => import('@/pages/examV2/ExamQuestionsPage.vue'),
    async beforeEnter(to, _from, next) {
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
    path: '/examv2/:nodeId/text',
    name: 'ExamTextPage',
    component: () => import('@/pages/examV2/ExamTextPage.vue'),
    async beforeEnter(to, _from, next) {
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
    path: '/tipeo/:nodeId/:id',
    name: 'TipeoExamPage',
    component: () => import('@/pages/tipeo/TipeoExamPage.vue'),
    async beforeEnter(to, _from, next) {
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
    path: '/psychometricv2/:nodeId/:id',
    name: 'PsychometricV2ExamPage',
    component: () => import('@/pages/psychometricv2/PsychometricV2ExamPage.vue'),
    async beforeEnter(to, _from, next) {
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
  }
]
