const session = require('express-session');
const MySQLStoreFactory = require('express-mysql-session');
const env = require('./env');
const { pool } = require('./db');

const MySQLStore = MySQLStoreFactory(session);

const sessionStore = new MySQLStore(
  {
    schema: {
      tableName: 'sessions',
      columnNames: {
        session_id: 'session_id',
        expires: 'expires',
        data: 'data'
      }
    },
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000,
    expiration: 24 * 60 * 60 * 1000
  },
  pool
);

function createSessionMiddleware() {
  const isProduction = env.nodeEnv === 'production';

  return session({
    key: env.session.cookieName,
    secret: env.session.secret,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 24 * 60 * 60 * 1000
    }
  });
}

module.exports = {
  createSessionMiddleware,
  sessionStore
};
