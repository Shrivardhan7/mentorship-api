const axios = require('axios');

const MAX_TEXT_LENGTH = 8000;

const LLMService = {
  async summarize(text) {
    if (!text || typeof text !== 'string') {
      const err = new Error('Field "text" is required.');
      err.status = 400;
      throw err;
    }

    const trimmed = text.trim();

    if (trimmed.length < 50) {
      const err = new Error('Text must be at least 50 characters long.');
      err.status = 400;
      throw err;
    }

    if (trimmed.length > MAX_TEXT_LENGTH) {
      const err = new Error(`Text exceeds maximum allowed size of ${MAX_TEXT_LENGTH} characters.`);
      err.status = 413;
      throw err;
    }

    const model = process.env.LLM_MODEL || 'llama3-8b-8192';

    const systemPrompt = `You are a concise summarization assistant.
Summarize the provided text into exactly 3 to 6 bullet points.
The total summary must not exceed 120 words.
Respond ONLY with bullet points, each starting with "•".
Do not include a title, preamble, or closing statement.`;

    try {
      const response = await axios.post(
        process.env.LLM_API_URL,
        {
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: trimmed },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.LLM_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 15000,
        }
      );

      const rawContent = response.data?.choices?.[0]?.message?.content;

      if (!rawContent) {
        const err = new Error('LLM returned an empty response.');
        err.status = 502;
        throw err;
      }

      const bullets = rawContent
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.startsWith('•') || line.startsWith('-') || line.startsWith('*'))
        .map((line) => line.replace(/^[-*•]\s*/, '').trim());

      return { model, summary: bullets };
    } catch (err) {
      if (err.status) throw err;

      // Axios / network / upstream error
      const upstreamErr = new Error(
        `LLM API request failed: ${JSON.stringify(err.response?.data) || err.message}`
      );
      upstreamErr.status = 502;
      throw upstreamErr;
    }
  },
};

module.exports = LLMService;
