// app.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend (keeps working locally; Vercel serves /public automatically)
app.use(express.static(path.join(__dirname, 'public')));

// Example SMS route - uses Twilio credentials from environment variables
app.post('/api/send-sms', async (req, res) => {
  const { to, body } = req.body || {};
  if (!to || !body) {
    return res.status(400).json({ success: false, error: 'Missing "to" or "body" in request' });
  }

  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM;

    if (!accountSid || !authToken || !from) {
      return res.status(500).json({ success: false, error: 'Twilio credentials not configured' });
    }

    const Twilio = require('twilio');
    const client = Twilio(accountSid, authToken);

    const message = await client.messages.create({ body, from, to });
    res.json({ success: true, sid: message.sid });
  } catch (err) {
    console.error('Send SMS error:', err);
    res.status(500).json({ success: false, error: err.message || err });
  }
});

// Health route
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
