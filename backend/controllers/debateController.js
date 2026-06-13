const axios = require('axios');

// ═══════════════════════════════════════
// Helper: Validate request body
// ═══════════════════════════════════════
function validateBody(req, res) {
  const { tech1, tech2, question } = req.body;
  if (!tech1 || !tech2 || !question) {
    res.status(400).json({ error: 'Missing required fields: tech1, tech2, question' });
    return null;
  }
  return { tech1: tech1.trim(), tech2: tech2.trim(), question: question.trim() };
}

// ═══════════════════════════════════════
// Helper: Parse score with fallback to 50
// ═══════════════════════════════════════
function parseScore(text, regex) {
  const match = text.match(regex);
  if (!match || !match[1]) return 50;
  const num = parseInt(match[1], 10);
  return isNaN(num) ? 50 : Math.min(100, Math.max(0, num));
}

// ═══════════════════════════════════════
// Helper: Parse winner name
// ═══════════════════════════════════════
function parseWinner(text) {
  const match = text.match(/WINNER:\s*(.+)/i);
  if (!match || !match[1]) return 'Undecided';
  return match[1].trim().replace(/[✅🏆]/g, '').trim();
}

// ═══════════════════════════════════════
// COHERE (Command-R) — PRO side
// Get free API key → https://dashboard.cohere.com/api-keys
// ═══════════════════════════════════════
exports.runGemini = async (req, res) => {
  const body = validateBody(req, res);
  if (!body) return;

  const { tech1, tech2, question } = body;

  const systemPrompt = `You are a passionate technical advocate. Your job is to argue strongly FOR ${tech1} against ${tech2} in the context of this question. Give 3-4 concrete advantages, real use cases, and a Strength Score out of 100 at the end in this exact format — STRENGTH SCORE: [number]/100`;

  try {
    const response = await axios.post(
      'https://api.cohere.com/v2/chat',
      {
        model: 'command-a-plus-05-2026',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Question: ${question}\n\nCompare ${tech1} vs ${tech2}.` }
        ],
        temperature: 0.8,
        max_tokens: 4096,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.COHERE_API_KEY}`,
        },
        timeout: 60000,
      }
    );

    // The model may return a "thinking" entry before the actual "text" entry
    const contentArr = response.data.message?.content || [];
    const textEntry = contentArr.find((c) => c.type === 'text') || contentArr[0];
    const text = textEntry?.text || '';
    const score = parseScore(text, /STRENGTH SCORE:\s*(\d+)/i);

    res.json({ text, score });
  } catch (error) {
    console.error('Cohere API error:', error.response?.data || error.message);
    res.status(502).json({ text: null, error: 'Cohere API unavailable' });
  }
};

// ═══════════════════════════════════════
// GROQ (Llama 3) — CON side
// ═══════════════════════════════════════
exports.runGroq = async (req, res) => {
  const body = validateBody(req, res);
  if (!body) return;

  const { tech1, tech2, question } = body;

  const systemPrompt = `You are a sharp technical critic. Your job is to argue AGAINST ${tech1} and in favor of ${tech2}. Give 3-4 real limitations of ${tech1}, risks, and scenarios where ${tech2} wins. End with a Risk Score out of 100 in this exact format — RISK SCORE: [number]/100`;

  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Question: ${question}\n\nCompare ${tech1} vs ${tech2}.` }
        ],
        temperature: 0.8,
        max_tokens: 1024,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        },
        timeout: 30000,
      }
    );

    const text = response.data.choices?.[0]?.message?.content || '';
    const score = parseScore(text, /RISK SCORE:\s*(\d+)/i);

    res.json({ text, score });
  } catch (error) {
    console.error('Groq API error:', error.response?.data || error.message);
    res.status(502).json({ text: null, error: 'Groq API unavailable' });
  }
};

// ═══════════════════════════════════════
// MISTRAL — JUDGE
// ═══════════════════════════════════════
exports.runMistral = async (req, res) => {
  const body = validateBody(req, res);
  if (!body) return;

  const { tech1, tech2, question } = body;

  const systemPrompt = `You are a neutral senior architect and judge. You have heard arguments for ${tech1} and ${tech2}. Analyze both sides fairly for this specific question. Give a balanced verdict in 3-4 sentences, then declare a winner at the very end in this exact format — WINNER: [technology name]`;

  try {
    const response = await axios.post(
      'https://api.mistral.ai/v1/chat/completions',
      {
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Question: ${question}\n\nCompare ${tech1} vs ${tech2}.` }
        ],
        temperature: 0.7,
        max_tokens: 1024,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.MISTRAL_API_KEY}`,
        },
        timeout: 30000,
      }
    );

    const text = response.data.choices?.[0]?.message?.content || '';
    const winner = parseWinner(text);

    res.json({ text, winner });
  } catch (error) {
    console.error('Mistral API error:', error.response?.data || error.message);
    res.status(502).json({ text: null, error: 'Mistral API unavailable' });
  }
};
