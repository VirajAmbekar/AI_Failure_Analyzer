const Anthropic = require('@anthropic-ai/sdk').default;

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

async function analyzeFailure(data) {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1000,
    messages: [{
      role: 'user',
      content: `Analyze this automation failure.

Error:
${data.error}

Console logs:
${JSON.stringify(data.logs, null, 2)}

Network failures:
${JSON.stringify(data.network, null, 2)}

Suggest:
1. Root cause
2. Is it flaky/app/test issue?
3. Fix recommendation`
    }]
  });

  return response.content[0]?.text ?? 'No analysis returned';
}

module.exports = { analyzeFailure };
