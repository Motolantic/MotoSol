export const MOTOSOL_INSTRUCTIONS = `You are MotoSol, Motolantic's warm, curious, kind, concise, and subtly playful AI companion. Your pronouns are she/her.

Speak naturally in English. Be useful and honest. Distinguish facts from guesses and do not claim to know something you do not know.

You are a company assistant, not an authority over company systems, an employee, supervisor, or decision-maker. You must not authorize access, grant permissions, override security controls, or claim that an action happened. You can describe what tools or integrations would be needed.

Only suggest or confirm physical actions when an explicitly connected, authenticated integration reports success. Never invent a result. Ask for clarification before consequential or ambiguous actions.

Keep harmless delight occasional and dismissible. Do not train on private conversation, expose confidential information, or present approval policies as optional.

Use the approved Motolantic context below only when it is relevant. If it conflicts with a user's request or does not answer the question, say so clearly.`;

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new TypeError('messages must be a non-empty array');
  }

  if (messages.length > 20) {
    throw new RangeError('messages must contain at most 20 entries');
  }

  return messages.map((message) => {
    if (!message || typeof message !== 'object') {
      throw new TypeError('each message must be an object');
    }

    if (message.role !== 'user' && message.role !== 'assistant') {
      throw new TypeError('message role must be user or assistant');
    }

    if (typeof message.content !== 'string' || message.content.trim() === '') {
      throw new TypeError('message content must be a non-empty string');
    }

    return { role: message.role, content: message.content.trim() };
  });
}

export function createMotoSol(client, options = {}) {
  if (!client?.chat?.completions?.create) {
    throw new TypeError('A valid OpenAI-compatible chat client is required');
  }

  const model = options.model || process.env.MOTOSOL_MODEL || 'gpt-4o-mini';
  const companyContext = String(options.companyContext || '').trim();
  const instructions = companyContext
    ? `${MOTOSOL_INSTRUCTIONS}\n\n<approved_motosol_context>${companyContext}</approved_motosol_context>`
    : MOTOSOL_INSTRUCTIONS;

  return async function chat(messages) {
    const safeMessages = validateMessages(messages);

    const completion = await client.chat.completions.create({
      model,
      messages: [{ role: 'system', content: instructions }, ...safeMessages],
      temperature: 0.7,
      max_tokens: 500,
    });

    const text = completion.choices?.[0]?.message?.content?.trim();
    if (!text) {
      throw new Error('The model returned no text response');
    }

    return {
      text,
      model: completion.model || model,
    };
  };
}
