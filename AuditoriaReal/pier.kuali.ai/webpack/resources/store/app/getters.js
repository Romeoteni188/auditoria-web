export default {
  user(state) {
    return state.user;
  },
  examQuestions(state) {
    return state.exam.questions;
  },
  examAnswers(state) {
    return state.exam.answers;
  },
  examStep(state) {
    return state.exam.step;
  },
  examHeaders(state) {
    return state.exam.headers;
  },
  examId(state) {
    return state.exam.id;
  },
  examDate(state) {
    return state.exam.date;
  },
  reminderEmail(state) {
    return state.reminder.email;
  },
  reminderPassword(state) {
    return state.reminder.password;
  },
  userToken(state) {
    return state.user.token;
  },
  toolbarTheme(state) {
    // if (state.menuTheme == 'global') {
    //   return state.globalTheme;
    // }
    // return state.menuTheme;
    return 'light'
  },
};
