// import MyError from './utils/MyError'
import callAPI from './connector'

import countries from './static/countries'

const API = {
  test: {
    index() {
      return callAPI('get', 'api/test')
    },
  },
  activities: {
    show(id) {
      return callAPI('get', 'api/activities/' + id)
    },
  },
  footprints: {
    store() {
      return callAPI('post', 'api/footprints')
    },
    refresh(data) {
      return callAPI('post', 'api/footprints/refresh', { data })
    },
  },

  attempts: {
    store(data) {
      return callAPI('post', 'api/attempts', { data: data })
    },
    get(data) {
      return callAPI('post', 'api/attempts/get', { data: data })
    },
    setMeta(data) {
      return callAPI('post', 'api/attempts/set-meta', { data: data })
    },
  },

  sessions: {
    refresh(data) {
      //user_id
      return callAPI('post', 'api/sessions', { data: data })
    },
  },
  tickets: {
    store(data) {
      return callAPI('post', 'api/tickets', { data: data })
    },
    next() {
      //user_id
      return callAPI('get', 'api/tickets/next')
    },
  },
  ticketTypes: {
    list(data) {
      return callAPI('post', 'api/ticket-types/list', { data })
    },
  },

  settings: {
    maintenance() {
      return callAPI('get', 'api/maintenance')
    },
  },
  courses: {
    list() {
      return callAPI('get', 'api/courses')
    },
    show(id) {
      return callAPI('get', 'api/courses/' + id)
    },
    find(name) {
      return callAPI('get', 'api/courses/find/' + name)
    },
    attach(data) {
      return callAPI('post', 'api/courses/attach', { data: data })
    },
    workshops(id) {
      return callAPI('get', 'api/courses/workshops/' + id)
    },
  },

  alerts: {
    get() {
      return callAPI('get', 'api/alerts/get')
    },
  },

  paths: {
    list() {
      return callAPI('get', 'api/paths')
    },
    show(id) {
      return callAPI('get', 'api/paths/' + id)
    },
    nextNode(data) {
      return callAPI('post', 'api/paths/next-node', { data })
    },
    groupByJobs() {
      return callAPI('post', 'api/paths/group-by-jobs')
    },
  },
  publicPath: {
    fromHid(hid) {
      return callAPI('post', 'api/path/from-hid', { data: { hid } })
    },
    enroll(data) {
      return callAPI('post', 'api/path/enroll', { data })
    },
  },
  quizzes: {
    show(id) {
      return callAPI('get', 'api/quiz/' + id)
    },
    questions(data) {
      return callAPI('post', 'api/quiz/questions', { data: data })
    },
    solve(data) {
      return callAPI('post', 'api/quiz/solve', { data: data })
    },
  },
  questions: {
    show(id) {
      return callAPI('get', 'api/questions/' + id)
    },
    check(data) {
      return callAPI('post', 'api/questions/check', { data: data })
    },
  },

  countries: {
    list() {
      return countries.all
    },
  },
  cert: {
    get(hash) {
      return callAPI('get', 'api/cert/get/' + hash)
    },
    download(hash) {
      return callAPI('get', 'api/cert/' + hash)
    },
  },

  users: {
    login(credentials) {
      return callAPI('post', '/signin', { data: credentials })
    },
    authenticated() {
      return callAPI('get', 'api/is_authenticated')
    },
    get_hashed_email(hash) {
      return callAPI('post', 'api/get_hashed_email', { data: hash })
    },
    auth() {
      return callAPI('post', 'api/user')
    },
    logout(data) {
      return callAPI('post', 'api/me/logout', { data })
    },

    register(form) {
      return callAPI('post', 'api/create-user', {
        data: form,
        csrf_cookie: true,
      }) //'/register', { data: form, csrf_cookie: true });
    },

    update(id, data) {
      return callAPI('put', 'api/users/' + id, { data: data })
    },

    forgot(data) {
      return callAPI('post', 'api/forgot-password', { data: data })
    },
    verify_recovery(data) {
      return callAPI('post', 'api/verify-recovery', { data: data })
    },
    reset_password(data) {
      return callAPI('post', 'api/reset-password', { data: data })
    },

    send_verification_email() {
      return callAPI('post', 'api/send-verification-email', {})
    },
    reset_user(data) {
      return callAPI('post', 'api/reset-user', { data: data })
    },
    verify_email(data) {
      return callAPI('post', 'api/verify-email', { data: data })
    },
    get_auth_link(data) {
      return callAPI('post', 'api/auth-link', { data: data })
    },

    autologin(data) {
      return callAPI('post', 'autologin', { data: data })
    },
    change_password(data) {
      return callAPI('post', 'api/change-password', { data: data })
    },
    setup_password(data) {
      return callAPI('post', 'api/setup-password', { data: data })
    },
    make_user(data) {
      return callAPI('post', 'api/make-user', { data: data })
    },
    make_user_secure(data) {
      return callAPI('post', 'api/make-user-secure', { data: data })
    },
    get_invoices() {
      return callAPI('post', 'api/get-invoices')
    },

    remove() {
      return callAPI('delete', 'api/user-remove')
    },
    workshops() {
      return callAPI('get', 'api/user/workshops/schedule')
    },
    gradebooks(id) {
      return callAPI('get', 'api/user/gradebooks/' + id)
    },
    attendance(data) {
      return callAPI('post', 'api/attendance', { data: data })
    },
    me() {
      return callAPI('post', 'api/me')
    },
    progress() {
      return callAPI('post', 'api/me/progress')
    },
    dashboardStats() {
      return callAPI('post', 'api/me/dashboard-stats')
    },

    // Notifications
    getNotifications() {
      return callAPI('get', 'api/me/notifications')
    },
    markNotificationAsRead(notificationId) {
      return callAPI('post', `api/me/notifications/${notificationId}/read`)
    },
    markAllNotificationsAsRead() {
      return callAPI('post', 'api/me/notifications/read-all')
    },
    deleteNotification(notificationId) {
      return callAPI('delete', `api/me/notifications/${notificationId}`)
    },
    updateProfile(data) {
      return callAPI('post', 'api/me/profile', { data })
    },
    updateCv(data) {
      return callAPI('post', 'api/me/profile/cv', {
        data,
        options: { isMultipart: true },
      })
    },

    getProfile() {
      return callAPI('get', 'api/me/profile')
    },

    getProfileFormOptions() {
      return callAPI('get', 'api/me/profile/form-options')
    },
  },

  exams: {
    show(id) {
      return callAPI('get', 'api/exam/' + id)
    },
    questions(data) {
      return callAPI('post', 'api/exam/questions', { data: data })
    },
    solve(data) {
      return callAPI('post', 'api/exam/solve', { data: data })
    },
    psychometric(data) {
      return callAPI('post', 'api/exam/psychometric', { data: data })
    },

    getByNode(id) {
      return callAPI('get', 'api/get-by-node/' + id)
    },
    save(data) {
      return callAPI('post', 'api/exam/save', { data })
    },
    review(data) {
      return callAPI('post', 'api/exam/review', { data })
    },
    questionsByHash(data) {
      return callAPI('post', 'api/exam/questions-by-hash', { data: data })
    },
    finishDisc(data) {
      return callAPI('post', 'api/exam/disc-finish', { data: data })
    },
  },

  tipeoExams: {
    getByNode(nodeId) {
      return callAPI('get', 'api/tipeo/get-by-node/' + nodeId)
    },
    start(data) {
      return callAPI('post', 'api/tipeo/start', { data })
    },
    saveProgress(data) {
      return callAPI('post', 'api/tipeo/save-progress', { data })
    },
    finish(data) {
      return callAPI('post', 'api/tipeo/finish', { data })
    },
    getProgress(examId) {
      return callAPI('get', 'api/tipeo/progress/' + examId)
    },
  },

  psychometricV2Exams: {
    getByNode(nodeId) {
      return callAPI('get', 'api/psychometricv2/get-by-node/' + nodeId)
    },
    start(data) {
      return callAPI('post', 'api/psychometricv2/start', { data })
    },
    saveAnswer(data) {
      return callAPI('post', 'api/psychometricv2/save-answer', { data })
    },
    finish(data) {
      return callAPI('post', 'api/psychometricv2/finish', { data })
    },
    getProgress(examId) {
      return callAPI('get', 'api/psychometricv2/progress/' + examId)
    },
  },
  questionsV2: {
    show(id) {
      return callAPI('get', 'api/questionsv2/' + id)
    },
    check(data) {
      return callAPI('post', 'api/questionsv2/check', { data: data })
    },
  },

  events: {
    index(params) {
      //return callAPI('get', 'api/events/');
      return callAPI('get', 'api/user/event/schedule?' + params)
    },
    current() {
      return callAPI('get', 'api/current-event')
    },
    attendance(data) {
      return callAPI('post', 'api/register-attendance', { data: data })
    },
  },

  eventDates: {
    list(data) {
      return callAPI('get', 'api/user/event/schedule', { data })
    },
  },

  attendances: {
    list(data) {
      return callAPI('get', 'api/attendances', { data })
    },
  },

  submits: {
    verified(data) {
      return callAPI('post', 'api/submits/verified', { data })
    },
    otp(data) {
      return callAPI('post', 'api/submits/otp', { data })
    },
  },

  responses: {
    list(data) {
      return callAPI('get', 'api/responses', { data })
    },
    downloadCert(examId, data) {
      return callAPI('post', `api/exam/${examId}/download-cert`, {
        options: { responseType: 'blob' },
        data,
      })
    },
  },

  applications: {
    list(data) {
      return callAPI('get', 'api/applications', { data })
    },
    listPending(data) {
      return callAPI('post', 'api/applications/pending', { data })
    },
    update(id, data) {
      // FIXME: Se puso request post por temas de que el backend no esta leyendo el multipart cuando es PATCH
      return callAPI('post', `api/applications/${id}/update`, {
        data,
        options: { isMultipart: true },
      })
    },
    otp(data) {
      return callAPI('post', 'api/applications/otp', { data })
    },
    checkOtp(data) {
      return callAPI('post', 'api/applications/otp/check', { data })
    },
  },

  comment: {
    store(data) {
      return callAPI('post', 'api/comment', { data: data })
    },
  },

  publicJobs: {
    fetchById(jobId) {
      return callAPI('get', `api/public-jobs/${jobId}`, {})
    },
    list(data) {
      return callAPI('post', `api/public-jobs/list`, { data })
    },
    apply(data) {
      return callAPI('post', `api/public-jobs/apply`, {
        data,
        options: { isMultipart: true },
      })
    },
    resend(data) {
      return callAPI('post', `api/public-jobs/resend`, { data })
    },
    verified(data) {
      return callAPI('post', `api/public-jobs/verified`, { data })
    },
    type_documents(data) {
      return callAPI('post', `api/public-jobs/type-documents`, { data })
    },
    createLog(data) {
      let uuid = localStorage.getItem('user_uuid')
      if (!uuid) {
        localStorage.setItem('user_uuid', crypto.randomUUID())
        uuid = localStorage.getItem('user_uuid')
      }
      data.user_uuid = uuid

      return callAPI('post', 'api/public-jobs/log', { data })
    },
  },
  publicGlobalQuestions: {
    list(data) {
      return callAPI('post', `api/public-global-questions/list`, { data })
    },
  },
  publicGlobalQuestionTypes: {
    list(data) {
      return callAPI('post', `api/public-global-question-types/list`, { data })
    },
  },
  pierApplications: {
    list(data) {
      return callAPI('post', 'api/pier-applications/list', { data })
    },
    pendings(data) {
      return callAPI('post', 'api/pier-applications/pending', { data })
    },
    endOptions() {
      return callAPI('get', 'api/pier-chat/end_options')
    },
    sendOption(data) {
      return callAPI('post', 'api/pier-chat/send-end', { data })
    },
    computeScoreFromData(data) {
      return callAPI('post', 'api/pier-applications/compute-score', { data })
    },
  },
  publicMediaTests: {
    list(data) {
      return callAPI('post', 'api/public-media-tests/list', { data })
    },
  },
  mediaApplications: {
    pending(data) {
      return callAPI('post', 'api/media-applications/pending', { data })
    },
  },
  publicMediaResponses: {
    submit(data) {
      return callAPI('post', 'api/public-media-responses/submit', { data })
    },
  },
  attemptFiles: {
    submit(data) {
      return callAPI('post', 'api/attempt-files', { data })
    },
  },
  appSettings: {
    listPublic(data) {
      return callAPI('post', 'api/app-settings/list-public', { data })
    },
  },
  auth: {
    lookup(data) {
      return callAPI('post', 'api/login/lookup', { data })
    },
    login(data) {
      return callAPI('post', 'api/login', { data })
    },
    otp(data) {
      return callAPI('post', 'api/login/otp', { data })
    },
    checkOtp(data) {
      return callAPI('post', 'api/login/otp/check', { data })
    },
  },
  disc: {
    getQuestions(data) {
      return callAPI('post', 'api/disc/questions', { data })
    },
  },
  fileScore: {
    list(data) {
      return callAPI('post', 'api/file-scores/list', { data })
    },
  },
  companies: {
    whatsapp(companyId) {
      return callAPI('get', `api/companies/${companyId}/whatsapp`)
    },
    /**
     *
     * @param {number} companyId
     * @returns {Promise<{data: {data: {has_whatsapp: boolean, whatsapp_number: string, iso_language: string, country_code: string}}}>}
     */
    publicInfo(companyId, jobId) {
      return callAPI(
        'get',
        `api/companies/${companyId}/public-info?job_id=${jobId}`,
      )
    },
    settings() {
      return callAPI('get', `api/companies/settings`)
    },
  },

  roleplayApplications: {
    chat(data) {
      return callAPI('post', 'api/roleplay-applications/chat', { data })
    },
    /**
     * @typedef {Object} PendingRoleplayApplicationNode
     * @property {number} id
     * @property {string} roleplay__context_html
     */
    /**
     * @param {number} application_id
     * @returns {Promise<{data: PendingRoleplayApplicationNode[]}>}
     */
    pending(application_id) {
      return callAPI('post', `api/roleplay-applications/pendings`, {
        data: { application_id },
      })
    },
    /**
     * @param {number} id Roleplay application id
     * @returns {Promise<{data: import('@/models/roleplayApplicationModel').RoleplayApplicationNode}>}
     */
    get(id) {
      return callAPI('get', `api/roleplay-applications/${id}`, {})
    },
  },
  roleplayMessages: {
    list(data) {
      return callAPI('post', 'api/roleplay-messages/list', { data })
    },
  },
}

export default API
