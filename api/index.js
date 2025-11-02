// api/index.js
const serverless = require('serverless-http');
const app = require('../App'); // relative path to app.js

module.exports = serverless(app);
