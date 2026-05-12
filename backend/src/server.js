const env = require('./config/env');
const { verifyDatabaseConnection } = require('./config/db');
const app = require('./app');

async function start() {
  try {
    await verifyDatabaseConnection();

    app.listen(env.port, () => {
      console.log(`LearnVerse backend running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start backend:', error.message);
    process.exit(1);
  }
}

start();
