const express = require('express');
const fs = require('fs');
const path = require('path');
const { analyzeFailure } = require('./claudeService');

const app = express();
app.use(express.json());

const LOGS_DIR = path.join(__dirname, 'logs');

function writeLog(content) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filePath = path.join(LOGS_DIR, `failure-${timestamp}.log`);
  fs.writeFileSync(filePath, content, 'utf8');
  return filePath;
}

app.post('/analyze', async (req, res) => {
  try {
    const analysis = await analyzeFailure(req.body);

    const logContent = [
      '='.repeat(60),
      `FAILURE ANALYSIS — ${new Date().toISOString()}`,
      '='.repeat(60),
      '',
      '--- ERROR ---',
      req.body.error || 'No error message provided',
      '',
      '--- CONSOLE LOGS ---',
      (req.body.logs?.length ? req.body.logs.join('\n') : 'None'),
      '',
      '--- NETWORK FAILURES ---',
      (req.body.network?.length ? req.body.network.join('\n') : 'None'),
      '',
      '--- AI ANALYSIS & FIX ---',
      analysis,
      '',
      '='.repeat(60),
    ].join('\n');

    const logFile = writeLog(logContent);

    console.log('\n' + logContent);
    console.log(`\nLog saved to: ${logFile}\n`);

    res.json({ analysis, logFile });
  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`AI Analyzer server running on port ${PORT}`);
});
