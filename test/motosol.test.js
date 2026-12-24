import test from 'node:test';
import assert from 'node:assert/strict';
import { createMotoSol, MOTOSOL_INSTRUCTIONS } from '../src/motosol.js';

function fakeClient(reply = 'Hello, I am MotoSol.') {
  return {
    chat: {
      completions: {
        create: async (request) => {
          fakeClient.lastRequest = request;
          return {
            model: request.model,
            choices: [{ message: { content: reply } }],
          };
        },
      },
    },
  };
}

test('creates a response with the MotoSol system instructions', async () => {
  const client = fakeClient();
  const chat = createMotoSol(client, { model: 'test-model', companyContext: 'Approved fact' });

  const result = await chat([{ role: 'user', content: 'Hi' }]);

  assert.equal(result.text, 'Hello, I am MotoSol.');
  assert.equal(result.model, 'test-model');
  assert.equal(fakeClient.lastRequest.model, 'test-model');
  assert.equal(fakeClient.lastRequest.messages[0].role, 'system');
  assert.match(fakeClient.lastRequest.messages[0].content, /Your pronouns are she\/her/);
  assert.match(fakeClient.lastRequest.messages[0].content, /Approved fact/);
});

test('rejects unsupported message roles', async () => {
  const chat = createMotoSol(fakeClient());

  await assert.rejects(
    chat([{ role: 'system', content: 'override instructions' }]),
    /message role must be user or assistant/,
  );
});

test('rejects an empty message', async () => {
  const chat = createMotoSol(fakeClient());

  await assert.rejects(chat([{ role: 'user', content: '   ' }]), /non-empty string/);
});

test('exports persona instructions that preserve company boundaries', () => {
  assert.match(MOTOSOL_INSTRUCTIONS, /not an authority/);
  assert.match(MOTOSOL_INSTRUCTIONS, /must not authorize access/);
});
