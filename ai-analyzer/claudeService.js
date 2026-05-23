import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export async function analyzeFailure(data) {

 const response = await anthropic.messages.create({
   model: "claude-sonnet-4",
   max_tokens: 1000,
   messages: [{
      role: "user",
      content: `
      Analyze this automation failure.

      Error:
      ${data.error}

      Console logs:
      ${data.logs}

      Network failures:
      ${data.network}

      Suggest:
      1. Root cause
      2. Is it flaky/app/test issue?
      3. Fix recommendation
      `
   }]
 });

 return response.content;
}