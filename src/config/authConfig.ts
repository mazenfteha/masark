export default () => ({
  jwt: {
    secret: process.env.JWT_SECRET,
    expiredIn: process.env.JWT_EXPIRED_IN,
  },

  refreshJwt: {
    secret: process.env.JWT_REFRESH_SECRET,
    expiredIn: process.env.JWT_REFRESH_EXPIRED_IN,
  },

  confirmationJWT: {
    secret: process.env.JWT_CONFIRMATION_SECRET,
    expiredIn: process.env.JWT_CONFIRMATION_EXPIRED_IN,
  },

  passwordResetJWT: {
    secret: process.env.JWT_PASSWORD_RESET_SECRET,
    expiredIn: process.env.JWT_PASSWORD_RESET_EXPIRED_IN,
  },

  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  },

  linkedIn: {
    clientId: process.env.LINKEDIN_CLIENT_ID,
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
    callbackURL: process.env.LINKEDIN_CALLBACK_URL,
  },
});
