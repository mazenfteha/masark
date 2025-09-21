export default () => ({
  url: process.env.MOODLE_URL,
  wsTokens: {
    addUser: process.env.MOODLE_WS_TOKEN_ADD_USER,
    getCourses: process.env.MOODLE_WS_TOKEN_GET_COURSES,
    enrollCourse: process.env.MOODLE_WS_TOKEN_ENROLL_COURSE,
    fetchCourseContent: process.env.MOODLE_WS_TOKEN_FETCH_COURSE_CONTENT,
    getUserCourses: process.env.MOODLE_WS_TOKEN_GET_USER_COURSES,
  },
});
