// api/index.js
const serverless = require('serverless-http');
const app = require('../app');   // lowercase

module.exports = serverless(app);
